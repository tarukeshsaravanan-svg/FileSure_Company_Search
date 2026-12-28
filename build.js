// Packs the page, code and data into one index.html, so nothing can fail to load.
import fs from 'fs';
const read = f => fs.readFileSync(f, 'utf8');
const code = (read('src/search.js') + read('src/app.js'))
  .replace(/^import .*$/m, '').replace(/^export /gm, '');
const data = read('companies.csv');
const block = `<script type="text/csv" id="data">\n${data}</script>\n<script>\n${code}</script>`;
fs.writeFileSync('index.html', read('src/template.html').replace('<!--APP-->', () => block));
