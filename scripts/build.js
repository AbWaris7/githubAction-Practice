
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.join(__dirname, '..');
const source = path.join(projectRoot, 'public');
const output = path.join(projectRoot, 'dist');

if (!fs.existsSync(source)) {
    throw new Error('Public directory not found!');
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

fs.cpSync(source, output, { recursive: true });

console.log('Website build completed successfully!');
console.log('Output directory: dist/');
