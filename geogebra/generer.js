// Genere avec le moteur GeoGebra (applet officiel, deployggb.js) :
//  - figures/geogebra/<nom>.png : capture du graphique
//  - geogebra/<nom>.ggb          : fichier ouvrable dans GeoGebra Classique
// Usage : node generer.js <dossier node_modules contenant puppeteer-core> [figures.js] [dossier PNG] [sous-dossier .ggb]
//   rapport  : node generer.js <nm>                       (figures_ggb.js -> ../figures/geogebra, .ggb ici)
//   revision : node generer.js <nm> figures_revision.js ../revision/figures revision
const path = require('path');
const fs = require('fs');
const modules = process.argv[2] || 'node_modules';
const puppeteer = require(path.join(path.resolve(modules), 'puppeteer-core'));
const ICI = __dirname;
const FIGS = require(path.join(ICI, process.argv[3] || 'figures_ggb.js'));
const DOSSIER_PNG = process.argv[4] ? path.resolve(ICI, process.argv[4]) : path.join(ICI, '..', 'figures', 'geogebra');
const DOSSIER_GGB = path.join(ICI, process.argv[5] || '.');
fs.mkdirSync(DOSSIER_PNG, { recursive: true });
fs.mkdirSync(DOSSIER_GGB, { recursive: true });

const HTML = `<!doctype html><html><head><meta charset="utf-8">
<script src="https://www.geogebra.org/apps/deployggb.js"></script></head>
<body style="margin:0"><div id="ggb"></div><script>
const p = { appName: 'classic', width: 1000, height: 700, perspective: 'G',
  showToolBar: false, showAlgebraInput: false, showMenuBar: false,
  showResetIcon: false, enableShiftDragZoom: false, language: 'fr',
  id: 'ggbApplet', appletOnLoad: () => { window.ggbReady = true; } };
new GGBApplet(p, true).inject('ggb');
</script></body></html>`;

async function main() {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--window-size=1100,800'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1100, height: 800 });
  await page.setContent(HTML, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForFunction('window.ggbReady === true', { timeout: 120000 });

  for (const fig of FIGS) {
    const res = await page.evaluate((fig) => {
      const g = window.ggbApplet;
      g.newConstruction();
      g.setGridVisible(true);
      g.setAxesVisible(true, true);
      g.setAxisLabels(1, fig.axes[0], fig.axes[1]);
      const erreurs = [];
      for (const o of fig.objs) {
        if (o.pre) { g.evalCommand(o.pre); g.setVisible(o.pre.split('=')[0], false); }
        const ok = g.evalCommand(o.cmd);
        if (!ok) { erreurs.push(o.cmd); continue; }
        const nom = o.cmd.split(/[:=(]/)[0].trim();
        if (o.col) g.setColor(nom, ...o.col);
        if (o.w !== undefined) g.setLineThickness(nom, o.w === 0 ? 1 : o.w);
        if (o.dash) g.setLineStyle(nom, 1);
        if (o.fill !== undefined) g.setFilling(nom, o.fill);
        if (o.pt) g.setPointSize(nom, 6);
        if (o.cap && o.at) {
          g.setLabelVisible(nom, false);
          const t = 'txt_' + nom;
          g.evalCommand(`${t}=Text("${o.cap}",(${o.at[0]},${o.at[1]}))`);
          if (o.col) g.setColor(t, ...o.col);
          g.setFixed(t, true);
        } else if (o.cap) {
          g.setCaption(nom, o.cap);
          g.setLabelStyle(nom, 3);
          g.setLabelVisible(nom, true);
        } else {
          g.setLabelVisible(nom, false);
        }
        g.setFixed(nom, true);
      }
      const [x0, y0, x1, y1] = fig.zoom;
      g.evalCommand(`ZoomIn(${x0},${y0},${x1},${y1})`);
      return { erreurs, png: g.getPNGBase64(1.5, false, 150), ggb: g.getBase64() };
    }, fig);
    // getBase64 est asynchrone selon les versions : on gere les deux cas
    let ggb = res.ggb;
    if (!ggb) {
      ggb = await page.evaluate(() => new Promise((r) => window.ggbApplet.getBase64(r)));
    }
    fs.writeFileSync(path.join(DOSSIER_PNG, `${fig.name}.png`), Buffer.from(res.png, 'base64'));
    fs.writeFileSync(path.join(DOSSIER_GGB, `${fig.name}.ggb`), Buffer.from(ggb, 'base64'));
    console.log(fig.name, res.erreurs.length ? 'ERREURS: ' + res.erreurs.join(' | ') : 'ok');
  }
  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
