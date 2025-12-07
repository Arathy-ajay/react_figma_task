/**
 * Script to update design tokens from Figma specifications
 * 
 * Usage:
 * 1. Update design-tokens.json with values from Figma
 * 2. Run: node update-design-tokens.js
 * 
 * This will update all CSS files with the exact values from Figma
 */

const fs = require('fs');
const path = require('path');

// Read design tokens
const tokensPath = path.join(__dirname, 'design-tokens.json');
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

// Function to update CSS variables in a file
function updateCSSFile(filePath, tokens) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Update color variables
  content = content.replace(/--color-primary:\s*#[0-9A-Fa-f]{6};/g, `--color-primary: ${tokens.colors.primary};`);
  content = content.replace(/--color-dark:\s*#[0-9A-Fa-f]{6};/g, `--color-dark: ${tokens.colors.dark};`);
  content = content.replace(/--color-light:\s*#[0-9A-Fa-f]{6};/g, `--color-light: ${tokens.colors.light};`);
  content = content.replace(/--color-white:\s*#[0-9A-Fa-f]{6};/g, `--color-white: ${tokens.colors.white};`);
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated: ${filePath}`);
}

// Update index.css (root variables)
const indexCSSPath = path.join(__dirname, 'src', 'index.css');
updateCSSFile(indexCSSPath, tokens);

console.log('\n✅ Design tokens updated!');
console.log('\nNext steps:');
console.log('1. Review the updated CSS files');
console.log('2. Check spacing, typography, and other values in App.css and component CSS files');
console.log('3. Update any hardcoded values to match Figma exactly');

