const fs = require('fs');
const path = require('path');

const directoryToSearch = path.join(__dirname, 'src');

function replaceInFile(filePath) {
    if (!filePath.endsWith('.js') && !filePath.endsWith('.jsx')) return;
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        
        // Isolate collections
        content = content.replace(/'guides'/g, "'potato_guides'");
        content = content.replace(/"guides"/g, '"potato_guides"');
        
        content = content.replace(/'marketPrices'/g, "'potato_marketPrices'");
        content = content.replace(/"marketPrices"/g, '"potato_marketPrices"');
        
        content = content.replace(/'posts'/g, "'potato_posts'");
        content = content.replace(/"posts"/g, '"potato_posts"');
        
        content = content.replace(/'users'/g, "'potato_users'");
        content = content.replace(/"users"/g, '"potato_users"');
        
        content = content.replace(/'appConfig'/g, "'potato_appConfig'");
        content = content.replace(/"appConfig"/g, '"potato_appConfig"');
        
        content = content.replace(/'scanHistory'/g, "'potato_scanHistory'");
        content = content.replace(/"scanHistory"/g, '"potato_scanHistory"');

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated collections in: ${filePath}`);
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
console.log("Collection isolation complete.");
