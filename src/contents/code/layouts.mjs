// Built-in layout presets. The settings page toggles these by id.
// Custom JSON still goes through the same resolver so both paths
// produce the layout list the rest of the script already uses.

const third = 100 / 3;

export const presetCatalog = [
  {
    id: "priorityGrid",
    name: "Priority Grid",
    zones: [
      { x: 0, y: 0, height: 100, width: 25 },
      { x: 25, y: 0, height: 100, width: 50 },
      { x: 75, y: 0, height: 100, width: 25 },
    ],
  },
  {
    id: "quadrantGrid",
    name: "Quadrant Grid",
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
    zones: [
      { x: 0, y: 0, height: 100, width: third },
      { x: third, y: 0, height: 100, width: third },
      { x: third * 2, y: 0, height: 100, width: 100 - third * 2 },
    ],
  },
  {
    id: "halves",
    name: "Halves",
    zones: [
      { x: 0, y: 0, height: 100, width: 50 },
      { x: 50, y: 0, height: 100, width: 50 },
    ],
  },
  {
    id: "ultrawide",
    name: "Ultrawide",
    zones: [
      { x: 0, y: 0, height: 100, width: 20 },
      { x: 20, y: 0, height: 100, width: 60 },
      { x: 80, y: 0, height: 100, width: 20 },
    ],
  },
];

export function fallbackLayouts() {
  return [
    {
      name: "Priority Grid",
      padding: 0,
      zones: presetCatalog[0].zones.map((zone) => ({ ...zone })),
    },
    {
      name: "Quadrant Grid",
      padding: 0,
      zones: presetCatalog[1].zones.map((zone) => ({ ...zone })),
    },
  ];
}

export function resolveLayouts({ useCustomLayouts, customLayouts, enabledPresets, presetPadding }) {
  if (useCustomLayouts) {
    if (Array.isArray(customLayouts) && customLayouts.length > 0) {
      return customLayouts;
    }
    return fallbackLayouts();
  }

  const padding = Math.max(0, Number(presetPadding) || 0);
  const layouts = presetCatalog
    .filter((preset) => enabledPresets?.[preset.id])
    .map((preset) => ({
      name: preset.name,
      padding,
      zones: preset.zones.map((zone) => ({ ...zone })),
    }));

  if (layouts.length === 0) {
    return fallbackLayouts();
  }

  return layouts;
}
