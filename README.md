# spikeblocks

[![License: MIT](https://img.shields.io/badge/MIT-License-blue)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Github-Demo-blue?logo=github)](https://alexjune1206-maker.github.io/spikeblocks)

Generate **LEGO Education SPIKE (Word Blocks)** SVG and PNG images from plain text.
Forked from [scratchblocks](https://github.com/scratchblocks/scratchblocks) and adapted with official LEGO Education SPIKE colors, custom SVG icons, interactive 5x5 LED matrices, and full block syntax support.

## Supported Categories & Extensions
- **Events** (When program starts, color/force/distance/tilt/button/condition triggers)
- **Motors & More Motors** (Run for rotations/degrees/seconds, go to position, speed, power, acceleration)
- **Movement & More Movement** (Tank drive, steering, speed, stop modes, calibration)
- **Light** (Interactive 5x5 LED Matrix grids & presets, text scrolling, individual pixels, Power Button light, Distance Sensor lights)
- **Sound** (Hub beeps)
- **Control** (Loops, conditionals, wait, stop stacks)
- **Sensors & More Sensors** (Color, Reflected Light, Force/Pressure, Distance, Gyro/Tilt/Orientation/Gesture, Hub buttons)
- **Operators, Variables, Lists & My Blocks (`define`)**
- **Extensions** (Line Graph, Bar Graph, Display, SPIKE Music, Weather)

---

## Syntax Cheatsheet

Write blocks just like they appear in the **LEGO Education SPIKE** app:

| Element | Syntax | Example |
| :--- | :--- | :--- |
| **Dropdowns & Ports** | `[value v]` | `[A+B v]`, `[C v]`, `[cm v]`, `[closer v]`, `[shortest path v]` |
| **Numbers** | `(number)` | `(50)`, `(1.5)`, `(-90)` |
| **Text / Strings** | `[text]` | `[SPIKE]`, `[Hello!]` |
| **Colors (Hex)** | `[#RRGGBB]` | `[#ff0000]`, `[#00ff00]`, `[#0000ff]` |
| **Booleans (Hexagons)** | `<condition>` | `<[C v] is [closer v] than (15) [cm v] ?>` |
| **5x5 LED Matrix** | `[r1:r2:r3:r4:r5]` (`0` = off, `1-9` = brightness) | `turn on [09090:00000:00000:90009:09990]` |
| **Direction Icons** | `[forward v]`, `[backward v]`, `[clockwise v]`, `[counterclockwise v]` | `move [backward v] for (10) [cm v]` |
| **Steering Icons** | `[straight: 0 v]`, `[right: 100 v]`, `[left: -50 v]` | `start moving [straight: 0 v]` |
| **Loops & Conditionals** | `forever ... end` / `if <> then ... else ... end` | Always close C-blocks with `end` |
| **My Blocks (`define`)** | `define block name (param)` | `define raise arm at (angle) degrees` |
| **Comments** | `// comment` | `stop moving // emergency stop` |

---

## Example Syntax

```text
when program starts
set movement motors to [A+B v]
set movement speed to (60) %
forever
  if <[C v] is [closer v] than (15) [cm v] ?> then
    stop moving
    set Power Button light to [#ff0000]
    turn on [09090:00000:00000:09990:90009] for (1.5) seconds
    move [backward v] for (10) [cm v]
    move [right: 100 v] for (1) [rotations v]
  else
    set Power Button light to [#00ff00]
    turn on [09090:00000:00000:90009:09990]
    start moving [straight: 0 v]
  end
end

define raise arm at (angle) degrees
[C v] go [shortest path v] to position (angle)
```

---
## Quick Usage

### Browser (CDN - Zero Setup)
Include `spikeblocks` directly in any HTML page via jsDelivr:

```html
<script src="https://jsdelivr.com/gh/alexjune1206-maker/spikeblocks@main/browser.js"></script>
<pre class="blocks">
when program starts
set movement motors to [A+B v]
move [forward v] for (10) [cm v]
</pre>
<script>
  scratchblocks.renderMatching("pre.blocks", { style: "scratch3" });
</script>
```

### Node / Bundlers (via GitHub)
```bash
npm install github:alexjune1206-maker/spikeblocks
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
