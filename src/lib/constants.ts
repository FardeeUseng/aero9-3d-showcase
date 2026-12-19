export type ColorwayId =
  | 'matte_black'
  | 'titanium_silver'
  | 'sage_green'
  | 'solar_amber';

export type FinishType = 'anodized_metal' | 'matte_polymer';

export type CushionStyle = 'perforated_leather' | 'mesh_fabric';

export type SectionId = 'overview' | 'features' | 'customizer' | 'specs';

export type HotspotId = 'touch' | 'anc_mic' | 'usbc' | 'driver' | 'pcb';

export interface ColorwayOption {
  id: ColorwayId;
  label: string;
  swatch: string;
  metal: string;
  shell: string;
  touch: string;
  leather: string;
  fabric: string;
  accent: string;
}

export interface FinishOption {
  id: FinishType;
  label: string;
  description: string;
}

export interface CushionOption {
  id: CushionStyle;
  label: string;
  description: string;
}

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface HotspotDefinition {
  id: HotspotId;
  title: string;
  shortLabel: string;
  category: 'exterior' | 'interior';
  description: string;
  specBadge: string;
  anchorNodeName: string;
  localOffset: [number, number, number];
  align: 'left' | 'right';
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  hotspotId: HotspotId;
  iconName: 'waves' | 'speaker' | 'hand';
}

export interface ManifestPart {
  name: string;
  explodeOffset: [number, number, number];
}

export interface Aero9Manifest {
  name: string;
  parts: ManifestPart[];
  materials: string[];
  colorways: string[];
}

export interface CompareModelRow {
  label: string;
  aero9: string;
  studioAir: string;
  acousticOne: string;
}

export interface ExplodedCalloutDefinition {
  id: string;
  label: string;
  detail: string;
  anchorNodeName: string;
  localOffset: [number, number, number];
}

export const MODEL_URL = '/models/aero9-headphones.glb';
export const BASE_PRICE_USD = 299;

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'customizer', label: 'Customizer', href: '#customizer' },
  { id: 'specs', label: 'Specs', href: '#specs' },
];

export const EXPLODED_CALLOUT_DEFINITIONS: ExplodedCalloutDefinition[] = [
  {
    id: 'callout_headband',
    label: 'Ergonomic Headband',
    detail: 'Brushed titanium arch',
    anchorNodeName: 'headband_outer',
    localOffset: [0.0, 1.08, 0.0],
  },
  {
    id: 'callout_driver',
    label: '40mm Beryllium Driver',
    detail: 'N52 neodymium motor',
    anchorNodeName: 'driver_40mm_R',
    localOffset: [0.02, 0.34, 0.0],
  },
  {
    id: 'callout_pcb',
    label: 'ANC Audio Processor',
    detail: 'DSP & BT 5.3 SoC',
    anchorNodeName: 'anc_pcb_R',
    localOffset: [0.06, -0.34, 0.04],
  },
  {
    id: 'callout_cushion',
    label: 'Memory Foam Cushion',
    detail: 'Perforated acoustic seal',
    anchorNodeName: 'ear_cushion_L',
    localOffset: [0.10, -0.38, 0.08],
  },
];

/**
 * Additional subtle Z-axis explode stagger per acoustic layer so the exploded
 * view separates cleanly along both X and Z axes with crisp 3D depth.
 */
export const LAYER_Z_OFFSETS: Record<string, number> = {
  headband_outer: -0.08,
  headband_pad: 0.06,
  headband_sleeve_L: -0.04,
  headband_sleeve_R: -0.04,
  headband_endcap_L: -0.06,
  headband_endcap_R: -0.06,
  slider_L: -0.05,
  slider_R: -0.05,
  yoke_L: -0.06,
  yoke_R: -0.06,
  ear_cushion_L: 0.14,
  ear_cushion_R: 0.14,
  scrim_cloth_L: 0.09,
  scrim_cloth_R: 0.09,
  baffle_plate_L: 0.04,
  baffle_plate_R: 0.04,
  driver_40mm_L: -0.03,
  driver_40mm_R: -0.03,
  driver_magnet_L: -0.07,
  driver_magnet_R: -0.07,
  anc_pcb_L: -0.11,
  anc_pcb_R: -0.11,
  battery_pack_L: -0.14,
  battery_pack_R: -0.14,
  earcup_shell_L: -0.18,
  earcup_shell_R: -0.18,
  bezel_ring_L: -0.22,
  bezel_ring_R: -0.22,
  touch_plate_L: -0.26,
  touch_plate_R: -0.26,
};

export const COLORWAY_OPTIONS: ColorwayOption[] = [
  {
    id: 'matte_black',
    label: 'Matte Black',
    swatch: '#26292E',
    metal: '#35383d',
    shell: '#23262b',
    touch: '#1d1f23',
    leather: '#191b1f',
    fabric: '#2a2d33',
    accent: '#88c8ff',
  },
  {
    id: 'titanium_silver',
    label: 'Titanium Silver',
    swatch: '#B5B9BF',
    metal: '#b5b8bc',
    shell: '#4c5056',
    touch: '#484c52',
    leather: '#2c2f34',
    fabric: '#4b5058',
    accent: '#7cd1ff',
  },
  {
    id: 'sage_green',
    label: 'Sage Green',
    swatch: '#7C8E7E',
    metal: '#7c8b7f',
    shell: '#344238',
    touch: '#2c3930',
    leather: '#252c26',
    fabric: '#435046',
    accent: '#9cf0be',
  },
  {
    id: 'solar_amber',
    label: 'Solar Amber',
    swatch: '#C99457',
    metal: '#c99457',
    shell: '#4e3c2c',
    touch: '#3f3124',
    leather: '#2c231c',
    fabric: '#5c4938',
    accent: '#ffd285',
  },
];

export const COLORWAY_MAP: Record<ColorwayId, ColorwayOption> = {
  matte_black: COLORWAY_OPTIONS[0],
  titanium_silver: COLORWAY_OPTIONS[1],
  sage_green: COLORWAY_OPTIONS[2],
  solar_amber: COLORWAY_OPTIONS[3],
};

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'anodized_metal',
    label: 'Anodized Metal',
    description: 'Brushed titanium finish with CNC chamfer sheen.',
  },
  {
    id: 'matte_polymer',
    label: 'Matte Polymer',
    description: 'Soft-touch bead-blasted acoustic composite.',
  },
];

export const CUSHION_OPTIONS: CushionOption[] = [
  {
    id: 'perforated_leather',
    label: 'Perforated Leather',
    description: 'Protein memory foam with micro-vented seal.',
  },
  {
    id: 'mesh_fabric',
    label: 'Mesh Fabric',
    description: 'Breathable open-weave studio textile.',
  },
];

export const HOTSPOT_DEFINITIONS: HotspotDefinition[] = [
  {
    id: 'touch',
    title: 'Touch Control Area',
    shortLabel: 'Touch Control Area',
    category: 'exterior',
    description:
      'Capacitive glass-matte outer faceplate supports swipe volume, track skipping, and single-tap ANC transparency switching.',
    specBadge: 'Capacitive Surface',
    anchorNodeName: 'touch_plate_L',
    localOffset: [-0.29, 0.08, -0.02],
    align: 'right',
  },
  {
    id: 'anc_mic',
    title: '4x Hybrid ANC Mic Array',
    shortLabel: '4x Hybrid ANC Mic Array',
    category: 'exterior',
    description:
      'Dual recessed micro-mesh acoustic chambers house feedforward and feedback MEMS microphones tuned to suppress up to 42 dB.',
    specBadge: '-42 dB Hybrid ANC',
    anchorNodeName: 'earcup_root_L',
    localOffset: [-0.14, 0.35, -0.18],
    align: 'right',
  },
  {
    id: 'usbc',
    title: 'USB-C Quick Charge',
    shortLabel: 'USB-C Quick Charge',
    category: 'exterior',
    description:
      'Lossless USB-C digital audio and rapid charging deliver 6 hours of playback from a 10-minute charge, up to 45 hours total.',
    specBadge: '10 min → 6 hrs',
    anchorNodeName: 'earcup_root_L',
    localOffset: [-0.085, -0.43, 0.14],
    align: 'right',
  },
  {
    id: 'driver',
    title: '40mm Beryllium Driver',
    shortLabel: '40mm Beryllium Driver',
    category: 'interior',
    description:
      'Ultra-rigid beryllium dome diaphragm paired with an oxygen-free copper voice coil and N52 neodymium motor assembly.',
    specBadge: '5 Hz – 40 kHz',
    anchorNodeName: 'driver_40mm_L',
    localOffset: [-0.04, 0.12, 0.0],
    align: 'left',
  },
  {
    id: 'pcb',
    title: 'ANC DSP Processor',
    shortLabel: 'ANC DSP & BT 5.3 SoC',
    category: 'interior',
    description:
      'Dedicated low-latency digital signal processor runs real-time adaptive noise profiling alongside multipoint Bluetooth 5.3.',
    specBadge: 'BT 5.3 Low-Latency',
    anchorNodeName: 'anc_pcb_L',
    localOffset: [-0.06, -0.06, -0.08],
    align: 'right',
  },
];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: 'anc',
    title: 'Adaptive Noise Cancelling',
    description:
      'Real-time feedforward and feedback calibration isolates studio acoustics anywhere.',
    metric: '-42 dB',
    hotspotId: 'anc_mic',
    iconName: 'waves',
  },
  {
    id: 'drivers',
    title: '40mm Beryllium Drivers',
    description:
      'Pure beryllium domes deliver effortless transient speed and wide stereo clarity.',
    metric: '5 Hz – 40 kHz',
    hotspotId: 'driver',
    iconName: 'speaker',
  },
  {
    id: 'gestures',
    title: 'Smart Gestures',
    description:
      'Fluid capacitive swipes and taps across the outer bezel control playback with precision.',
    metric: 'Touch + Tactile',
    hotspotId: 'touch',
    iconName: 'hand',
  },
];

export const COMPARE_MODELS: CompareModelRow[] = [
  { label: 'Driver Architecture', aero9: '40mm Beryllium Dome', studioAir: '40mm Titanium', acousticOne: '35mm Dynamic' },
  { label: 'Frequency Response', aero9: '5 Hz – 40 kHz', studioAir: '10 Hz – 32 kHz', acousticOne: '20 Hz – 20 kHz' },
  { label: 'Noise Cancellation', aero9: '4x Hybrid (-42 dB)', studioAir: 'Dual-Mic (-32 dB)', acousticOne: 'Passive Seal' },
  { label: 'Battery Life (ANC On)', aero9: '45 Hours', studioAir: '32 Hours', acousticOne: '26 Hours' },
  { label: 'Fast Charge', aero9: '10 min → 6 hrs', studioAir: '15 min → 4 hrs', acousticOne: '15 min → 3 hrs' },
  { label: 'Wireless Codec', aero9: 'BT 5.3 · LDAC / aptX', studioAir: 'BT 5.2 · AAC', acousticOne: 'BT 5.0 · SBC' },
  { label: 'Price', aero9: '$299', studioAir: '$249', acousticOne: '$179' },
];
