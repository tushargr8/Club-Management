const fs = require('fs');
let c = fs.readFileSync('prisma/seed.ts', 'utf8');
c = c.replace(/Position\.([A-Z]+)/g, "'$1'");
c = c.replace(/Result\.([A-Z]+)/g, "'$1'");
c = c.replace(/FixtureStatus\.([A-Z]+)/g, "'$1'");
fs.writeFileSync('prisma/seed.ts', c);
console.log('Seed fixed');
