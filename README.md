# legoeducationblocks

[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Github-Demo-blue?logo=github)](https://alexjune1206-maker.github.io/legoeducationblocks/)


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
- **Operators, Variables, Lists & My Blocks (`define`)**
- **Extensions** (Line Graph, Bar Graph, Display, SPIKE Music, Weather)

## Example Syntax

```text
when program starts
set movement motors to [A+B v]
set movement speed to (60) %
set Power Button light to [#00ff00]
turn on [happy face v] for (1.5) seconds
move [forward v] for (2) rotations
[C v] run [clockwise v] for (1) rotations
stop moving

define raise arm at (angle) degrees
[C v] go [shortest path v] to position (angle)
```

## Development & Build

```bash
npm install
npm run build
npm start
```

Then open `http://localhost:8000/` in your browser.

## License
MIT (based on `scratchblocks` by tjvr). See the [LICENSE](LICENSE) file for details.
