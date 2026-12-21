// Each preset is one checkable group in the settings page.
// The group stores its own layout JSON, so turning it off keeps edits
// and leaves that layout out of the cycle.

const third = 100 / 3;

export const presetCatalog = [
  {
    id: "priorityGrid",
    name: "Priority Grid",
    summary: "Columns 25% / 50% / 25%.",
    configKey: "presetPriorityGrid",
    jsonKey: "presetPriorityGridJson",
    zones: [
      { x: 0, y: 0, height: 100, width: 25 },
      { x: 25, y: 0, height: 100, width: 50 },
      { x: 75, y: 0, height: 100, width: 25 },
    ],
  },
  {
    id: "quadrantGrid",
    name: "Quadrant Grid",
    summary: "Four equal zones.",
    configKey: "presetQuadrantGrid",
    jsonKey: "presetQuadrantGridJson",
    zones: [
      { x: 0, y: 0, height: 50, width: 50 },
      { x: 0, y: 50, height: 50, width: 50 },
      { x: 50, y: 50, height: 50, width: 50 },
      { x: 50, y: 0, height: 50, width: 50 },
    ],
  },
  {
    id: "columns",
    name: "Columns",
    summary: "Four equal columns.",
    configKey: "presetColumns",
    jsonKey: "presetColumnsJson",
    zones: [
      { x: 0, y: 0, height: 100, width: 25 },
      { x: 25, y: 0, height: 100, width: 25 },
      { x: 50, y: 0, height: 100, width: 25 },
      { x: 75, y: 0, height: 100, width: 25 },
    ],
  },
  {
    id: "thirds",
    name: "Thirds",
    summary: "Three equal columns.",
    configKey: "presetThirds",
    jsonKey: "presetThirdsJson",
    zones: [
      { x: 0, y: 0, height: 100, width: third },
      { x: third, y: 0, height: 100, width: third },
      { x: third * 2, y: 0, height: 100, width: 100 - third * 2 },
    ],
  },
  {
    id: "halves",
    name: "Halves",
    summary: "Left / right.",
    configKey: "presetHalves",
    jsonKey: "presetHalvesJson",
    zones: [
      { x: 0, y: 0, height: 100, width: 50 },
      { x: 50, y: 0, height: 100, width: 50 },
    ],
  },
  {
    id: "ultrawide",
    name: "Ultrawide",
    summary: "Columns 20% / 60% / 20%.",
    configKey: "presetUltrawide",
    jsonKey: "presetUltrawideJson",
    zones: [
      { x: 0, y: 0, height: 100, width: 20 },
      { x: 20, y: 0, height: 100, width: 60 },
      { x: 80, y: 0, height: 100, width: 20 },
    ],
  },
];

export function templateLayout(id) {
  const preset = presetCatalog.find((item) => item.id === id);
  return {
    name: preset.name,
    padding: 0,
    zones: preset.zones.map((zone) => ({ ...zone })),
  };
}

export function fallbackLayouts() {
  return [templateLayout("priorityGrid"), templateLayout("quadrantGrid")];
}

function isLayout(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value) && Array.isArray(value.zones) && value.zones.length > 0;
}

function cloneLayout(value, fallbackName) {
  const layout = JSON.parse(JSON.stringify(value));
  if (!layout.name) layout.name = fallbackName;
  if (layout.padding == null) layout.padding = 0;
  return layout;
}

function layoutsFromValue(value, fallbackName, template) {
  if (isLayout(value)) return [cloneLayout(value, fallbackName)];
  if (Array.isArray(value)) {
    const layouts = value.filter(isLayout).map((layout) => cloneLayout(layout, fallbackName));
    if (layouts.length > 0) return layouts;
  }
  if (!template) return [];
  return [JSON.parse(JSON.stringify(template))];
}

export function resolveLayouts({ useCustomLayouts, customLayouts, presets }) {
  const layouts = [];

  for (const preset of presetCatalog) {
    const state = presets?.find((item) => item.id === preset.id);
    if (!state?.enabled) continue;
    layouts.push(...layoutsFromValue(state.value, preset.name, templateLayout(preset.id)));
  }

  if (useCustomLayouts) {
    layouts.push(...layoutsFromValue(customLayouts, "Layout", null));
  }

  if (layouts.length === 0) return fallbackLayouts();
  return layouts;
}
