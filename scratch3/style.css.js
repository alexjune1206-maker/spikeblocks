// Processed by Rollup

const common = `
.sb3-label {
  font: 500 12pt Helvetica Neue, Helvetica, sans-serif;
}

.sb3-literal-number,
.sb3-literal-string,
.sb3-literal-number-dropdown,
.sb3-literal-dropdown {
  word-spacing: 0;
}

.sb3-diff {
  fill: none;
  stroke: #000;
}
.sb3-diff-ins {
  stroke-width: 2px;
}
.sb3-diff-del {
  stroke-width: 3px;
}
`

// These override colors defined per style
const commonOverride = `
/* Note: comment colors are different from Scratch. */

.sb3-comment {
  fill: #ffffa5;
  stroke: #d0d1d2;
  stroke-width: 1;
}
.sb3-comment-line {
  fill: #ffff80;
}
/* specificity */
.sb3-comment-label, .sb3-label.sb3-comment-label {
  font: 400 12pt Helvetica Neue, Helvetica, sans-serif;
  fill: #000;
  word-spacing: 0;
}`

const createRule = (category, name, style) => `
svg${name} .sb3-${category} {
  fill: ${style[category + "Primary"]};
  stroke: ${style[category + "Tertiary"]};
}
svg${name} .sb3-${category}-alt {
  fill: ${style[category + "Secondary"]};
}
svg${name} .sb3-${category}-dark {
  fill: ${style[category + "Tertiary"]};
}
`

const create = (name, style) => `
${createRule("motion", name, style)}
${createRule("looks", name, style)}
${createRule("sound", name, style)}
${createRule("control", name, style)}
${createRule("events", name, style)}
${createRule("sensing", name, style)}
${createRule("operators", name, style)}
${createRule("variables", name, style)}
${createRule("list", name, style)}
${createRule("custom", name, style)}
${createRule("extension", name, style)}
${createRule("obsolete", name, style)}
${createRule("grey", name, style)}
${createRule("motors", name, style)}
${createRule("movement", name, style)}
${createRule("light", name, style)}
${createRule("sensors", name, style)}
${createRule("spike-extensions", name, style)}

svg${name} .sb3-label {
  fill: ${style.label};
}

svg${name} .sb3-input-color {
  stroke: ${style.inputColorStroke};
}

svg${name} .sb3-input-number,
svg${name} .sb3-input-string {
  fill: ${style.inputFill};
}
svg${name} .sb3-literal-number,
svg${name} .sb3-literal-string {
  fill: ${style.literal};
}

svg${name} .sb3-custom-arg {
  fill: ${style.customPrimary};
  stroke: ${style.customTertiary};
}

svg${name} .sb3-extension-line {
  stroke: ${style.extensionSecondary};
}
`

const originalStyle = {
  motorsPrimary: "#0090F5",
  motorsSecondary: "#0078CC",
  motorsTertiary: "#0062A6",
  movementPrimary: "#FF4CCD",
  movementSecondary: "#D936AA",
  movementTertiary: "#B2248A",
  lightPrimary: "#9B6AF6",
  lightSecondary: "#7D4EE0",
  lightTertiary: "#571CC1",
  sensorsPrimary: "#34CCF1",
  sensorsSecondary: "#22B2D6",
  sensorsTertiary: "#368FA9",
  "spike-extensionsPrimary": "#00B4AF",
  "spike-extensionsSecondary": "#00918D",
  "spike-extensionsTertiary": "#005654",
  label: "#fff",
  inputColorStroke: "#fff",
  inputFill: "#fff",
  /* Blockly color: text */
  literal: "#575e75",

  motionPrimary: "#4c97ff",
  motionSecondary: "#4280d7",
  motionTertiary: "#3373cc",

  looksPrimary: "#9966ff",
  looksSecondary: "#855cd6",
  looksTertiary: "#774dcb",

  soundPrimary: "#C061F1",
  soundSecondary: "#9E46CE",
  soundTertiary: "#642E7F",

  controlPrimary: "#FFB515",
  controlSecondary: "#E09D0B",
  controlTertiary: "#C98A01",

  eventsPrimary: "#F5C402",
  eventsSecondary: "#D4A900",
  eventsTertiary: "#B09400",

  sensingPrimary: "#34CCF1",
  sensingSecondary: "#22B2D6",
  sensingTertiary: "#368FA9",

  operatorsPrimary: "#00B94D",
  operatorsSecondary: "#00963E",
  operatorsTertiary: "#006A2A",

  variablesPrimary: "#FF8C1A",
  variablesSecondary: "#E67A0F",
  variablesTertiary: "#C96600",

  listPrimary: "#FF661A",
  listSecondary: "#E6530A",
  listTertiary: "#C94300",

  customPrimary: "#FF6680",
  customSecondary: "#E64D66",
  customTertiary: "#CC334D",

  extensionPrimary: "#0fbd8c",
  extensionSecondary: "#0da57a",
  extensionTertiary: "#0b8e69",

  /**
   * Custom color types. Not defined by Scratch.
   */
  obsoletePrimary: "#ed4242",
  obsoleteSecondary: "#db3333",
  obsoleteTertiary: "#ca2b2b",

  /* From early prototype colors */
  greyPrimary: "#bfbfbf",
  greySecondary: "#b2b2b2",
  greyTertiary: "#909090",
}

const highContrastStyle = {
  label: "#000",
  inputColorStroke: "#fff",
  inputFill: "#fff",
  literal: "#000",

  motionPrimary: "#80b5ff",
  motionSecondary: "#b3d2ff",
  motionTertiary: "#3373cc",

  looksPrimary: "#ccb3ff",
  looksSecondary: "#ddccff",
  looksTertiary: "#774dcb",

  soundPrimary: "#e19de1",
  soundSecondary: "#ffb3ff",
  soundTertiary: "#bd42bd",

  controlPrimary: "#ffbe4c",
  controlSecondary: "#ffda99",
  controlTertiary: "#cf8b17",

  eventsPrimary: "#ffd966",
  eventsSecondary: "#ffecb3",
  eventsTertiary: "#cc9900",

  sensingPrimary: "#85c4e0",
  sensingSecondary: "#aed8ea",
  sensingTertiary: "#2e8eb8",

  operatorsPrimary: "#7ece7e",
  operatorsSecondary: "#b5e3b5",
  operatorsTertiary: "#389438",

  variablesPrimary: "#ffa54c",
  variablesSecondary: "#ffcc99",
  variablesTertiary: "#db6e00",

  listPrimary: "#ff9966",
  listSecondary: "#ffcab0",
  listTertiary: "#e64d00",

  customPrimary: "#ff99aa",
  customSecondary: "#ffccd5",
  customTertiary: "#ff3355",

  extensionPrimary: "#13ecaf",
  extensionSecondary: "#75f0cd",
  extensionTertiary: "#0b8e69",

  /* Manually picked to be readable on black text */
  obsoletePrimary: "#fc6666",
  obsoleteSecondary: "#fcb0b0",
  obsoleteTertiary: "#d32121",

  greyPrimary: "#bfbfbf",
  greySecondary: "#b2b2b2",
  /* Changed to be AAA against #000000, was AA */
  greyTertiary: "#959595",
}

export default common +
  create("", originalStyle) +
  create(".scratchblocks-style-scratch3-high-contrast", highContrastStyle) +
  commonOverride
