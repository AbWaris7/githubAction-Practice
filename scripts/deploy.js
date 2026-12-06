// This project does not have a hosting target configured yet.
// This script verifies that the build output exists before deployment is configured.

const fs = require('node:fs');
const path = require('node:path');

const buildArtifact = path.join(__dirname, '..', 'dist', 'index.js');

if (!fs.existsSync(buildArtifact)) {
    console.error('Deployment preparation failed: run npm run build first.');
    process.exit(1);
}

console.log('Deployment preparation successful.');
console.log('No remote deployment was performed because no hosting target is configured.');
