import { fallbackLayouts, resolveLayouts } from "./layouts.mjs";

export let KWin = null;
export let Workspace = null;
export let QML = {};
export let config = {};

export function init(kwin, workspace) {
  console.log("KZones: Loading APIs...");
  KWin = kwin || null;
  Workspace = workspace || null;
}

export function registerQMLComponent(name, component) {
  console.log("KZones: Registering QML component:", name);
  try {
    QML[name] = component;
  } catch (error) {
    console.error("KZones: Error registering QML component:", error);
  }
}

export function loadConfig() {
  console.log("KZones: Loading config...");

  const useCustomLayouts = KWin.readConfig("useCustomLayouts", true);
  const presetPadding = KWin.readConfig("presetPadding", 0);
  const enabledPresets = {
    priorityGrid: KWin.readConfig("presetPriorityGrid", true),
    quadrantGrid: KWin.readConfig("presetQuadrantGrid", true),
    columns: KWin.readConfig("presetColumns", false),
    thirds: KWin.readConfig("presetThirds", false),
    halves: KWin.readConfig("presetHalves", false),
    ultrawide: KWin.readConfig("presetUltrawide", false),
  };

  // Custom JSON stays the default so saved layouts keep working.
  // Turning the group off switches to the preset toggles and leaves the JSON stored.
  let layouts;
  if (!useCustomLayouts) {
    layouts = resolveLayouts({
      useCustomLayouts: false,
      customLayouts: null,
      enabledPresets,
      presetPadding,
    });
  } else {
    try {
      const customLayouts = JSON.parse(KWin.readConfig("layoutsJson", JSON.stringify(fallbackLayouts())));
      layouts = resolveLayouts({
        useCustomLayouts: true,
        customLayouts,
        enabledPresets,
        presetPadding,
      });
    } catch (e) {
      // TODO: Notify user about invalid config and using defaults instead
      console.error("KZones: Invalid layouts JSON, using the built-in default layouts.", e);
      layouts = fallbackLayouts();
    }
  }

  config.enableZoneSelector = KWin.readConfig("enableZoneSelector", true);
  config.zoneSelectorTriggerDistance = KWin.readConfig("zoneSelectorTriggerDistance", 1);
  config.enableZoneOverlay = KWin.readConfig("enableZoneOverlay", true);
  config.zoneOverlayShowWhen = KWin.readConfig("zoneOverlayShowWhen", 0);
  config.zoneOverlayHighlightTarget = KWin.readConfig("zoneOverlayHighlightTarget", 0);
  config.zoneOverlayIndicatorDisplay = KWin.readConfig("zoneOverlayIndicatorDisplay", 0);
  config.enableEdgeSnapping = KWin.readConfig("enableEdgeSnapping", false);
  config.edgeSnappingTriggerDistance = KWin.readConfig("edgeSnappingTriggerDistance", 1);
  config.rememberWindowGeometries = KWin.readConfig("rememberWindowGeometries", true);
  config.trackLayoutPerScreen = KWin.readConfig("trackLayoutPerScreen", false);
  config.trackLayoutPerDesktop = KWin.readConfig("trackLayoutPerDesktop", false);
  config.showOsdMessages = KWin.readConfig("showOsdMessages", true);
  config.fadeWindowsWhileMoving = KWin.readConfig("fadeWindowsWhileMoving", false);
  config.autoSnapAllNew = KWin.readConfig("autoSnapAllNew", false);
  config.useCustomLayouts = useCustomLayouts;
  config.layouts = layouts;
  config.filterMode = KWin.readConfig("filterMode", 0);
  config.filterList = KWin.readConfig("filterList", "");
  config.pollingRate = KWin.readConfig("pollingRate", 100);
  config.enableDebugLogging = KWin.readConfig("enableDebugLogging", false);
  config.enableDebugOverlay = KWin.readConfig("enableDebugOverlay", false);

  QML.root.config = config;

  console.log("KZones: Config loaded:", JSON.stringify(config));
}
