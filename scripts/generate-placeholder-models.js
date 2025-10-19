// This script generates placeholder 3D models for testing
// Run with: node scripts/generate-placeholder-models.js

const THREE = require('three');
const { GLTFExporter } = require('three/examples/jsm/exporters/GLTFExporter');
const fs = require('fs');
const path = require('path');

// Create output directory
const outputDir = path.join(__dirname, '../public/models');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Function to save a scene as GLB file
function saveGLB(scene, fileName) {
    const exporter = new GLTFExporter();
    exporter.parse(scene, function (glb) {
        const buffer = Buffer.from(glb);
        fs.writeFileSync(path.join(outputDir, fileName), buffer);
        console.log(`Saved ${fileName}`);
    }, { binary: true });
}

// Generate lungs model
function generateLungsModel() {
    const scene = new THREE.Scene();
    
    // Left lung
    const leftLungGeometry = new THREE.SphereGeometry(1, 16, 16);
    leftLungGeometry.scale(0.8, 1.2, 0.6);
    const leftLungMaterial = new THREE.MeshStandardMaterial({ color: 0xffaa88 });
    const leftLung = new THREE.Mesh(leftLungGeometry, leftLungMaterial);
    leftLung.position.set(-0.9, 0, 0);
    leftLung.name = 'left_lung';
    
    // Right lung
    const rightLungGeometry = new THREE.SphereGeometry(1, 16, 16);
    rightLungGeometry.scale(0.8, 1.2, 0.6);
    const rightLungMaterial = new THREE.MeshStandardMaterial({ color: 0xffaa88 });
    const rightLung = new THREE.Mesh(rightLungGeometry, rightLungMaterial);
    rightLung.position.set(0.9, 0, 0);
    rightLung.name = 'right_lung';
    
    // Add parts for interactivity
    const upperLeftLobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xff8866, transparent: true, opacity: 0.8 })
    );
    upperLeftLobe.position.set(-0.9, 0.7, 0);
    upperLeftLobe.name = 'upper_left_lobe';
    
    const lowerLeftLobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xff8866, transparent: true, opacity: 0.8 })
    );
    lowerLeftLobe.position.set(-0.9, -0.7, 0);
    lowerLeftLobe.name = 'lower_left_lobe';
    
    const upperRightLobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xff8866, transparent: true, opacity: 0.8 })
    );
    upperRightLobe.position.set(0.9, 0.8, 0);
    upperRightLobe.name = 'upper_right_lobe';
    
    const middleRightLobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xff8866, transparent: true, opacity: 0.8 })
    );
    middleRightLobe.position.set(0.9, 0, 0);
    middleRightLobe.name = 'middle_right_lobe';
    
    const lowerRightLobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xff8866, transparent: true, opacity: 0.8 })
    );
    lowerRightLobe.position.set(0.9, -0.8, 0);
    lowerRightLobe.name = 'lower_right_lobe';
    
    // Trachea
    const tracheaGeometry = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 16);
    const tracheaMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd });
    const trachea = new THREE.Mesh(tracheaGeometry, tracheaMaterial);
    trachea.position.set(0, 1.5, 0);
    trachea.name = 'trachea';
    
    // Add all to scene
    scene.add(leftLung);
    scene.add(rightLung);
    scene.add(upperLeftLobe);
    scene.add(lowerLeftLobe);
    scene.add(upperRightLobe);
    scene.add(middleRightLobe);
    scene.add(lowerRightLobe);
    scene.add(trachea);
    
    // Add lights
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(1, 1, 1);
    scene.add(light);
    
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    
    saveGLB(scene, 'lungs.glb');
}

// Generate bronchi model
function generateBronchiModel() {
    const scene = new THREE.Scene();
    
    // Trachea
    const tracheaGeometry = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 16);
    const tracheaMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd });
    const trachea = new THREE.Mesh(tracheaGeometry, tracheaMaterial);
    trachea.position.set(0, 1, 0);
    trachea.name = 'trachea';
    
    // Main bronchi - left and right
    const mainBronchi = new THREE.Group();
    mainBronchi.name = 'main_bronchi';
    
    const leftBronchusGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 16);
    const leftBronchus = new THREE.Mesh(leftBronchusGeometry, tracheaMaterial);
    leftBronchus.position.set(-0.4, 0.3, 0);
    leftBronchus.rotation.z = Math.PI / 4;
    
    const rightBronchusGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 16);
    const rightBronchus = new THREE.Mesh(rightBronchusGeometry, tracheaMaterial);
    rightBronchus.position.set(0.4, 0.3, 0);
    rightBronchus.rotation.z = -Math.PI / 4;
    
    mainBronchi.add(leftBronchus);
    mainBronchi.add(rightBronchus);
    
    // Secondary bronchi
    const secondaryBronchi = new THREE.Group();
    secondaryBronchi.name = 'secondary_bronchi';
    
    // Left secondary bronchi
    for (let i = 0; i < 3; i++) {
        const bronchus = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.08, 0.5, 8),
            new THREE.MeshStandardMaterial({ color: 0xccccdd })
        );
        bronchus.position.set(-0.7 - 0.3 * Math.cos(i * Math.PI / 2), 0 - 0.3 * Math.sin(i * Math.PI / 2), 0);
        bronchus.rotation.z = Math.PI / 2 + i * Math.PI / 3;
        secondaryBronchi.add(bronchus);
    }
    
    // Right secondary bronchi
    for (let i = 0; i < 3; i++) {
        const bronchus = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.08, 0.5, 8),
            new THREE.MeshStandardMaterial({ color: 0xccccdd })
        );
        bronchus.position.set(0.7 + 0.3 * Math.cos(i * Math.PI / 2), 0 - 0.3 * Math.sin(i * Math.PI / 2), 0);
        bronchus.rotation.z = -Math.PI / 2 - i * Math.PI / 3;
        secondaryBronchi.add(bronchus);
    }
    
    // Bronchioles
    const bronchioles = new THREE.Group();
    bronchioles.name = 'bronchioles';
    
    // Create smaller branches on both sides
    for (let side = -1; side <= 1; side += 2) {
        for (let i = 0; i < 5; i++) {
            const x = side * (1 + 0.5 * Math.random());
            const y = -0.8 - 0.5 * Math.random();
            const z = 0.5 * Math.random() - 0.25;
            
            const bronchiole = new THREE.Mesh(
                new THREE.CylinderGeometry(0.03, 0.03, 0.3 + 0.2 * Math.random(), 8),
                new THREE.MeshStandardMaterial({ color: 0xbbbbcc })
            );
            
            bronchiole.position.set(x, y, z);
            bronchiole.rotation.z = side * (Math.PI / 2 + Math.PI / 6 * Math.random());
            bronchiole.rotation.y = Math.PI / 8 * Math.random();
            
            bronchioles.add(bronchiole);
        }
    }
    
    // Add all to scene
    scene.add(trachea);
    scene.add(mainBronchi);
    scene.add(secondaryBronchi);
    scene.add(bronchioles);
    
    // Add lights
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(1, 1, 1);
    scene.add(light);
    
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    
    saveGLB(scene, 'bronchi.glb');
}

// Generate alveoli model
function generateAlveoliModel() {
    const scene = new THREE.Scene();
    
    // Alveolar sac
    const alveolarSac = new THREE.Group();
    alveolarSac.name = 'alveolar_sac';
    
    const sacGeometry = new THREE.SphereGeometry(1, 16, 16);
    const sacMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffcccc, 
        transparent: true, 
        opacity: 0.7 
    });
    const sac = new THREE.Mesh(sacGeometry, sacMaterial);
    alveolarSac.add(sac);
    
    // Individual alveoli
    const alveoli = new THREE.Group();
    alveoli.name = 'alveoli';
    
    for (let i = 0; i < 20; i++) {
        const phi = Math.acos(-1 + (2 * i) / 20);
        const theta = Math.sqrt(20 * Math.PI) * phi;
        
        const alveolus = new THREE.Mesh(
            new THREE.SphereGeometry(0.2, 8, 8),
            new THREE.MeshStandardMaterial({ color: 0xff9999 })
        );
        
        alveolus.position.set(
            Math.cos(theta) * Math.sin(phi) * 0.9,
            Math.sin(theta) * Math.sin(phi) * 0.9,
            Math.cos(phi) * 0.9
        );
        
        alveoli.add(alveolus);
    }
    
    // Capillaries
    const capillaries = new THREE.Group();
    capillaries.name = 'capillaries';
    
    for (let i = 0; i < 30; i++) {
        const phi = Math.acos(-1 + (2 * i) / 30);
        const theta = Math.sqrt(30 * Math.PI) * phi;
        
        const capillary = new THREE.Mesh(
            new THREE.TorusGeometry(0.15, 0.02, 8, 16),
            new THREE.MeshStandardMaterial({ color: 0x9999ff })
        );
        
        capillary.position.set(
            Math.cos(theta) * Math.sin(phi) * 1.1,
            Math.sin(theta) * Math.sin(phi) * 1.1,
            Math.cos(phi) * 1.1
        );
        
        capillary.rotation.x = Math.random() * Math.PI;
        capillary.rotation.y = Math.random() * Math.PI;
        capillary.rotation.z = Math.random() * Math.PI;
        
        capillary.scale.set(0.5, 0.5, 0.5);
        
        capillaries.add(capillary);
    }
    
    // Terminal bronchiole
    const bronchioleGeometry = new THREE.CylinderGeometry(0.2, 0.15, 1.5, 16);
    const bronchioleMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd });
    const bronchiole = new THREE.Mesh(bronchioleGeometry, bronchioleMaterial);
    bronchiole.position.set(0, -1.2, 0);
    bronchiole.rotation.x = Math.PI / 2;
    
    // Add all to scene
    scene.add(alveolarSac);
    scene.add(alveoli);
    scene.add(capillaries);
    scene.add(bronchiole);
    
    // Add lights
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(1, 1, 1);
    scene.add(light);
    
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    
    saveGLB(scene, 'alveoli.glb');
}

// Generate respiratory system model
function generateRespiratorySystemModel() {
    const scene = new THREE.Scene();
    
    // Head contour (simplified)
    const headGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    headGeometry.scale(1, 1.2, 0.8);
    const headMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xdddddd, 
        transparent: true, 
        opacity: 0.3 
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.set(0, 2.2, 0);
    
    // Nasal passages
    const nasalPassage = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8),
        new THREE.MeshStandardMaterial({ color: 0xffaaaa })
    );
    nasalPassage.position.set(0, 2.4, 0.3);
    nasalPassage.rotation.x = Math.PI / 2;
    
    // Trachea
    const tracheaGeometry = new THREE.CylinderGeometry(0.15, 0.15, 1.5, 16);
    const tracheaMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd });
    const trachea = new THREE.Mesh(tracheaGeometry, tracheaMaterial);
    trachea.position.set(0, 1, 0);
    
    // Lungs (simplified)
    const leftLungGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    leftLungGeometry.scale(0.7, 1, 0.5);
    const lungMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffcccc,
        transparent: true,
        opacity: 0.7
    });
    const leftLung = new THREE.Mesh(leftLungGeometry, lungMaterial);
    leftLung.position.set(-0.9, 0, 0);
    
    const rightLungGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    rightLungGeometry.scale(0.7, 1, 0.5);
    const rightLung = new THREE.Mesh(rightLungGeometry, lungMaterial);
    rightLung.position.set(0.9, 0, 0);
    
    // Bronchi
    const leftBronchusGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 16);
    const leftBronchus = new THREE.Mesh(leftBronchusGeometry, tracheaMaterial);
    leftBronchus.position.set(-0.3, 0.3, 0);
    leftBronchus.rotation.z = Math.PI / 4;
    
    const rightBronchusGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 16);
    const rightBronchus = new THREE.Mesh(rightBronchusGeometry, tracheaMaterial);
    rightBronchus.position.set(0.3, 0.3, 0);
    rightBronchus.rotation.z = -Math.PI / 4;
    
    // Diaphragm
    const diaphragmGeometry = new THREE.SphereGeometry(1.5, 16, 16);
    diaphragmGeometry.scale(1, 0.2, 1);
    const diaphragmMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xaaddff, 
        transparent: true, 
        opacity: 0.6 
    });
    const diaphragm = new THREE.Mesh(diaphragmGeometry, diaphragmMaterial);
    diaphragm.position.set(0, -1.5, 0);
    
    // Add all to scene
    scene.add(head);
    scene.add(nasalPassage);
    scene.add(trachea);
    scene.add(leftLung);
    scene.add(rightLung);
    scene.add(leftBronchus);
    scene.add(rightBronchus);
    scene.add(diaphragm);
    
    // Add lights
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(1, 1, 1);
    scene.add(light);
    
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    
    saveGLB(scene, 'respiratory_system.glb');
}

// Generate all models
console.log('Generating placeholder 3D models...');
generateLungsModel();
generateBronchiModel();
generateAlveoliModel();
generateRespiratorySystemModel();
console.log('Done generating models!');