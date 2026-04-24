const fs = require('fs');

const pContact = 'c:/Users/HP/Desktop/potato-app/src/components/ContactPage.css';
let contactCss = fs.readFileSync(pContact, 'utf8');
contactCss = contactCss.replace(/potato_field_1775060203983\.png/g, 'potato_contact_bg_1776403210365.png');
fs.writeFileSync(pContact, contactCss, 'utf8');

const pGuide = 'c:/Users/HP/Desktop/potato-app/src/data/guideInitialData.js';
let guideData = fs.readFileSync(pGuide, 'utf8');
guideData = guideData.replace('Tasseling and silking are the peak water-demand period', 'Tuber initiation and bulking are the peak water-demand period');
guideData = guideData.replace('turgor pressure for silk elongation and successful pollination', 'turgor pressure for tuber enlargement and nutrient flow');
guideData = guideData.replace('Avoid overhead sprinklers during tasseling', 'Avoid overhead sprinklers during late blight risk periods');
guideData = guideData.replace('Fall Armyworm & Stem Borers Strategy', 'Late Blight & Colorado Potato Beetle Strategy');
guideData = guideData.replace('Fall Armyworm can strip a plant\\'s entire leaf area within days', 'Colorado Potato Beetles can defoliate entire plants within a few days');
guideData = guideData.replace('Northern Leaf Blight & Rot Management', 'Early Blight & Common Scab Management');
guideData = guideData.replace('Identifying Northern Leaf Blight', 'Identifying Early Blight');
guideData = guideData.replace('canoe-shaped lesions', 'bullseye-patterned concentric rings');
guideData = guideData.replace('cob formation', 'tuber formation');
guideData = guideData.replace('pull cobs firmly downward and snap from the stalk', 'use a lifting fork to carefully loosen potatoes from the soil');
guideData = guideData.replace('Harvest silage at 30–35% moisture', 'Harvest new potatoes for immediate fresh consumption');
guideData = guideData.replace('Black Layer Formation', 'Vine Senescence');
guideData = guideData.replace('the black layer at the kernel base', 'the vines naturally dying back and yellowing');
guideData = guideData.replace('Striga weed alone can steal up to 80%', 'Weed competition during early canopy growth can steal up to 60%');
guideData = guideData.replace('Aflatoxin Health Risk', 'Green Tuber (Solanine) Risk');
guideData = guideData.replace('Aspergillus fungi thrive in damp grain and produce aflatoxins', 'Exposure to sunlight causes greening and toxic solanine accumulation');
fs.writeFileSync(pGuide, guideData, 'utf8');

console.log('Fixed ContactPage.css and guideInitialData.js');
