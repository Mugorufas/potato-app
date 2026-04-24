const fs = require('fs');
const path = require('path');

const directoryToSearch = __dirname;
const directoriesToIgnore = ['node_modules', '.git', 'assets'];
const extensionsToIgnore = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico'];

function replaceInFile(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (extensionsToIgnore.includes(ext)) return;

    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let newContent = content
            .replace(/potato/g, "potato")
            .replace(/Potato/g, "Potato")
            .replace(/POTATO/g, "POTATO");
            
        if (content !== newContent) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Updated: ${filePath}`);
        }
    } catch (err) {
        console.error(`Error reading ${filePath}:`, err);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
        if (directoriesToIgnore.includes(file)) continue;
        if (file === 'replace.js') continue;
        if (file === 'package-lock.json') continue;
        
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            walkDir(fullPath);
        } else {
            replaceInFile(fullPath);
        }
    }
}

walkDir(directoryToSearch);
console.log("Replacement complete.");
