import fs from 'fs';

// 1. Actualizam culorile My Blocks (define) la nuanta oficiala SPIKE (#FF6680 / #E64D66)
let css = fs.readFileSync('scratch3/style.css.js', 'utf8');
css = css.replace(
  /customPrimary: "#ff6680",\s*customSecondary: "#ff4d6a",\s*customTertiary: "#ff3355",/,
  'customPrimary: "#FF6680",\n  customSecondary: "#E64D66",\n  customTertiary: "#CC334D",'
);
fs.writeFileSync('scratch3/style.css.js', css);
console.log('✅ Culorile My Blocks (define) au fost actualizate!');

// 2. Stergem fisierele temporare create in timpul dezvoltarii
const tempFiles = [
  'setup_spike.js',
  'fix_rotations.js',
  'fix_rotations2.js',
  'add_everything_spike.js',
  'fix_remaining_blocks.js',
  'spike_blocks.json',
  'install_lego.js',
  'parse_spike.js',
  'generate_full_spike.js',
  'build_all_spike.js'
];

for (const file of tempFiles) {
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
    console.log('🧹 Sters fisier temporar:', file);
  }
}

// 3. Actualizam README.md cu documentatia pentru LEGO Education SPIKE
const tick3 = '\x60\x60\x60';
const readmeContent = `# legoeducationblocks

Generate **LEGO Education SPIKE (Word Blocks)** SVG and PNG images from plain text.
Forked from [scratchblocks](https://github.com/scratchblocks/scratchblocks) and adapted with official LEGO Education SPIKE colors, custom SVG icons, and full block syntax support.

## Supported Categories & Extensions
- **Events** (When program starts, color/force/distance/tilt/button triggers)
- **Motors & More Motors** (Run for rotations/degrees/seconds, go to position, speed, power, acceleration)
- **Movement & More Movement** (Tank drive, steering, speed, stop modes, calibration)
- **Light** (5x5 LED Matrix patterns, text scrolling, individual pixels, Power Button light, Distance Sensor lights)
- **Sound** (Hub beeps)
- **Control** (Loops, conditionals, wait, stop stacks)
- **Sensors & More Sensors** (Color, Reflected Light, Force/Pressure, Distance, Gyro/Tilt/Orientation/Gesture, Hub buttons)
- **Operators, Variables, Lists & My Blocks (\`define\`)**
- **Extensions** (Line Graph, Bar Graph, Display, SPIKE Music, Weather)

## Example Syntax

${tick3}text
when program starts
set movement motors to [A+B v]
set movement speed to (60) %
set Power Button light to [#00ff00]
turn on [happy face v] for (1.5) seconds
move [forward v] for (2) rotations
[C v] run [clockwise v] for (1) rotations
stop moving

define ridica brat la (unghi) grade
[C v] go [shortest path v] to position (unghi)
${tick3}

## Development & Build

${tick3}bash
npm install
npm run build
npm start
${tick3}

Then open \`http://localhost:8000/\` in your browser.

## License
MIT (based on \`scratchblocks\` by tjvr).
`;

fs.writeFileSync('README.md', readmeContent);
console.log('✅ README.md actualizat pentru LEGO Education SPIKE!');
