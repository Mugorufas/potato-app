const fs = require('fs');
const path = require('path');

const directoryToSearch = path.join(__dirname, 'src');

function replaceInFile(filePath) {
    if (!filePath.endsWith('.js') && !filePath.endsWith('.jsx')) return;
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        
        // Revert users collection isolation
        content = content.replace(/'potato_users'/g, "'users'");
        content = content.replace(/"potato_users"/g, '"users"');

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Fixed users in: ${filePath}`);
        }
    } catch (err) {
        console.error(`Error reading ${filePath}:`, err);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath);
        } else {
            replaceInFile(fullPath);
        }
    }
}

walkDir(directoryToSearch);
console.log("Reverted users collection isolation complete.");
