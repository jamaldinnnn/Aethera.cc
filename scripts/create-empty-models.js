import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name using ES modules approach
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create output directory
const outputDir = path.join(__dirname, '../public/models');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Create empty GLB files
const models = [
    'lungs.glb',
    'bronchi.glb',
    'alveoli.glb',
    'respiratory_system.glb'
];

// Create a basic GLB header (not a valid GLB, but prevents errors)
const buffer = Buffer.from([
    0x67, 0x6C, 0x54, 0x46, // Magic: 'glTF'
    0x02, 0x00, 0x00, 0x00, // Version: 2
    0x20, 0x00, 0x00, 0x00, // Total length: 32 bytes
    0x00, 0x00, 0x00, 0x00, // JSON chunk length: 0
    0x4A, 0x53, 0x4F, 0x4E, // JSON chunk type: 'JSON'
    // Very minimal empty JSON chunk
    0x7B, 0x7D, 0x00, 0x00, // '{}'
    0x00, 0x00, 0x00, 0x00, // BIN chunk length: 0
    0x42, 0x49, 0x4E, 0x00  // BIN chunk type: 'BIN'
]);

for (const model of models) {
    fs.writeFileSync(path.join(outputDir, model), buffer);
    console.log(`Created empty model: ${model}`);
}

console.log('Empty 3D models created successfully!');