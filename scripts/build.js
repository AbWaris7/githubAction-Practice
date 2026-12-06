const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.join(__dirname, '..');
const sourceFile = path.join(projectRoot, 'src', 'index.js');
const outputDirectory = path.join(projectRoot, 'dist');
const outputFile = path.join(outputDirectory, 'index.js');

if (!fs.existsSync(sourceFile)) {
    console.error(`Build failed: source file not found: ${sourceFile}`);
    process.exit(1);
}

fs.mkdirSync(outputDirectory, { recursive: true });
fs.copyFileSync(sourceFile, outputFile);

console.log('Build completed successfully.');
console.log(`Output: ${path.relative(projectRoot, outputFile)}`);
