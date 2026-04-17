import { copyFileSync, mkdirSync, existsSync } from 'fs';

const BRAIN = 'C:/Users/keiler/.gemini/antigravity/brain/474e3261-4d80-4b5e-a31d-e552ef193258';
const DEST = 'public/menu';

mkdirSync(DEST, { recursive: true });

const copies = [
  // Brisket close-up (cutting board)
  ['media__1775452808672.jpg', 'brisket.jpg'],
  // Big combo box — ribs, brisket slices, mac, slaw
  ['media__1775453204453.jpg', 'ribs-combo.jpg'],
  // Blue check box — ribs, pulled pork, mac, beans, cornbread
  ['media__1775453208003.jpg', 'combo-box.jpg'],
  // Cornbread loaf in tray
  ['media__1775453401046.jpg', 'cornbread.jpg'],
  // Full ribs in aluminum tray
  ['media__1775453577940.jpg', 'ribs.jpg'],
  // Loaded fries on red checkered paper
  ['media__1775453788514.jpg', 'loaded-fries.jpg'],
  // Original brisket pan shot
  ['media__1775449086690.jpg', 'brisket-pan.jpg'],
  // Original full spread (ribs, mac, pulled pork, sandwich)
  ['media__1775449103339.jpg', 'full-spread.jpg'],
];

let success = 0;
for (const [src, dest] of copies) {
  const srcPath = `${BRAIN}/${src}`;
  const destPath = `${DEST}/${dest}`;
  if (existsSync(srcPath)) {
    copyFileSync(srcPath, destPath);
    console.log(`✓ ${dest}`);
    success++;
  } else {
    console.log(`✗ NOT FOUND: ${src}`);
  }
}

console.log(`\nDone! ${success}/${copies.length} photos copied to ${DEST}/`);
