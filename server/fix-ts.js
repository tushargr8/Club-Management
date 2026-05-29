const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'controllers');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/parseInt\(req\.params\.([a-zA-Z0-9_]+)(?:,\s*10)?\)/g, "parseInt(req.params.$1 as string, 10)");
  fs.writeFileSync(filePath, content);
}
console.log('Fixed controllers again');
