// Package only public web assets. Rust sources, tests and dependencies stay outside the app.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'desktop', 'dist');
function prepareDesktop(destination = output) {
  if (path.resolve(destination) !== output) throw new Error('Unexpected desktop destination');
  if (!output.startsWith(root + path.sep)) throw new Error('Desktop assets outside project');
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });
  for (const directory of ['assets', 'pages']) fs.cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
  for (const file of ['index.html', 'manifest.json']) fs.copyFileSync(path.join(root, file), path.join(output, file));
  // The executable already owns asset updates. Service workers must not cache an older app.
  for (const file of ['index.html', ...fs.readdirSync(path.join(output, 'pages')).filter(f => f.endsWith('.html')).map(f => 'pages/' + f)]) {
    const target = path.join(output, file);
    const html = fs.readFileSync(target, 'utf8').replace(/if \('serviceWorker' in navigator/g, "if (false && 'serviceWorker' in navigator");
    fs.writeFileSync(target, html);
  }
  console.log('Interface Windows préparée dans desktop/dist.');
}
if (require.main === module) prepareDesktop();
module.exports = { prepareDesktop };
