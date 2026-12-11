export type FilterCategory = 'all' | 'liquid' | 'gas' | 'specialty' | 'ultrasonic' | 'valves'

export interface ProductSpecRow {
  label: string
  value: string
}

export interface ProductReview {
  id: string
  author: string
  company: string
  rating: number
  date: string
  comment: string
}

export interface ProductManual {
  id: string
  title: string
  type: 'PDF' | 'STEP CAD' | 'DWG'
  size: string
}

export interface Product {
  id: string
  sku: string
  shortName: string
  name: string
  badgeSpec: string
  price: number
  rating: number
  reviewCount: number
  leadTime: string
  accuracy: string
  flowSize: string
  certification: string
  categories: FilterCategory[]
  image: string
  specs: ProductSpecRow[]
  datasheetName: string
  datasheetSize: string
  manuals: ProductManual[]
  reviews: ProductReview[]
}

export interface CartItem {
  id: string
  productId?: string
  name: string
  subtitle: string
  price: number
  qty: number
  image: string
  sku?: string
}

export interface OrderRecord {
  id: string
  date: string
  status: 'Delivered' | 'In Transit' | 'Processing'
  total: number
  itemsCount: number
  summary: string
  paymentMethod: string
}

export interface SavedConfigRecord {
  id: string
  name: string
  partNumber: string
  medium: 'liquid' | 'gas'
  pipeSizeId: string
  connection: 'NPT' | 'Flanged' | 'Sanitary'
  materialId: string
  technology: string
  pressure: string
  output: string
  hazardous: string
  calibration: string
  price: number
  updatedAt: string
}

export const HERO_SLIDES = [
  {
    id: 0,
    title: 'THE BIG-4™',
    subtitle: 'Coriolis, MAG, Vortex, Thermal',
    image: '/images/meters/coriolis-meter.webp',
    action: 'catalog' as const,
    targetProductId: 'coriolis-mass',
  },
  {
    id: 1,
    title: 'BUILD YOUR FLOW METER™',
    subtitle: 'Custom Specs in 60 Seconds',
    image: '/images/meters/vortex-meter.webp',
    action: 'configurator' as const,
    targetProductId: 'vortex-mass',
  },
  {
    id: 2,
    title: 'CORIOLIS MASS PRO™',
    subtitle: '±0.1% Custody Transfer • 316L SS',
    image: '/images/meters/coriolis-meter.webp',
    action: 'product' as const,
    targetProductId: 'coriolis-mass',
  },
  {
    id: 3,
    title: 'VORTEX & THERMAL™',
    subtitle: 'Zero Moving Parts • Steam & Gas',
    image: '/images/meters/thermal-meter.webp',
    action: 'product' as const,
    targetProductId: 'thermal-gas',
  },
  {
    id: 4,
    title: 'MAGNETIC LIQUID™',
    subtitle: '1/2" to 48" • Full-Bore Accuracy',
    image: '/images/meters/magnetic-meter.webp',
    action: 'product' as const,
    targetProductId: 'magnetic-liquid',
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'coriolis-mass',
    sku: 'TFM-COR-316L',
    shortName: 'Coriolis Mass',
    name: 'Coriolis Mass Flow Meter',
    badgeSpec: '3/8"-10" • 0.1%',
    price: 5900,
    rating: 4.9,
    reviewCount: 128,
    leadTime: 'Ships in 48 hrs',
    accuracy: '0.1%',
    flowSize: '3/8" to 10"',
    certification: 'UL Approved',
    categories: ['liquid', 'specialty', 'ultrasonic'],
    image: '/images/meters/coriolis-meter.webp',
    specs: [
      { label: 'Wetted Material', value: '316L Stainless Steel' },
      { label: 'Outputs', value: '4-20mA, HART, Modbus' },
      { label: 'Process Temp', value: '-50°C to +200°C' },
    ],
    datasheetName: 'Coriolis_Mass_Spec_Sheet.pdf',
    datasheetSize: '2.4 MB',
    manuals: [
      { id: 'm1', title: 'Coriolis_Install_IOM_Rev4.pdf', type: 'PDF', size: '4.1 MB' },
      { id: 'm2', title: 'TFM-COR-316L_3D_Assembly.step', type: 'STEP CAD', size: '8.7 MB' },
      { id: 'm3', title: 'HART_Modbus_Wiring_Diagram.dwg', type: 'DWG', size: '1.2 MB' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'D. Kowalski',
        company: 'Gulf Coast Refining',
        rating: 5,
        date: '2 weeks ago',
        comment: 'Zero drift across 6 months on heavy hydrocarbon batching. NIST cert arrived in the box.',
      },
      {
        id: 'r2',
        author: 'R. Patel',
        company: 'ChemCore Processing',
        rating: 5,
        date: '1 month ago',
        comment: 'Direct density output saved us a separate inline densitometer on Skids 4 & 5.',
      },
    ],
  },
  {
    id: 'magnetic-liquid',
    sku: 'TFM-MAG-PTFE',
    shortName: 'Magnetic Liquid',
    name: 'Magnetic Liquid Flow Meter',
    badgeSpec: '1/2"-48" • 0.5%',
    price: 1500,
    rating: 4.8,
    reviewCount: 94,
    leadTime: 'Ships in 24 hrs',
    accuracy: '0.5%',
    flowSize: '1/2" to 48"',
    certification: 'NSF / CE',
    categories: ['liquid'],
    image: '/images/meters/magnetic-meter.webp',
    specs: [
      { label: 'Wetted Material', value: 'PTFE Liner / 316L Electrodes' },
      { label: 'Outputs', value: '4-20mA, Pulse, HART' },
      { label: 'Process Temp', value: '-20°C to +150°C' },
    ],
    datasheetName: 'Magnetic_Liquid_Spec_Sheet.pdf',
    datasheetSize: '1.9 MB',
    manuals: [
      { id: 'm4', title: 'MagMeter_Grounding_Manual.pdf', type: 'PDF', size: '3.2 MB' },
      { id: 'm5', title: 'TFM-MAG-FLG_Model.step', type: 'STEP CAD', size: '6.4 MB' },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'S. Alvarez',
        company: 'Metro Water Utilities',
        rating: 5,
        date: '3 weeks ago',
        comment: 'Handles raw slurry and ferric chloride dosing without fouling. Fast flange bolt-up.',
      },
    ],
  },
  {
    id: 'vortex-mass',
    sku: 'TFM-VRX-STM',
    shortName: 'Vortex Mass',
    name: 'Vortex Mass Flow Meter',
    badgeSpec: '1/2"-12" • 0.7%',
    price: 2600,
    rating: 4.8,
    reviewCount: 62,
    leadTime: 'Ships in 48 hrs',
    accuracy: '0.7%',
    flowSize: '1/2" to 12"',
    certification: 'CSA Cl I Div 1',
    categories: ['liquid', 'gas', 'specialty'],
    image: '/images/meters/vortex-meter.webp',
    specs: [
      { label: 'Wetted Material', value: '316L SS Wafer / Flanged' },
      { label: 'Outputs', value: '4-20mA, HART, Temp Comp' },
      { label: 'Process Temp', value: '-40°C to +400°C' },
    ],
    datasheetName: 'Vortex_Mass_Spec_Sheet.pdf',
    datasheetSize: '2.1 MB',
    manuals: [
      { id: 'm6', title: 'Vortex_Steam_Sizing_Guide.pdf', type: 'PDF', size: '2.8 MB' },
      { id: 'm7', title: 'TFM-VRX_Flanged_3D.step', type: 'STEP CAD', size: '5.3 MB' },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'T. Jenkins',
        company: 'Midwest Pulp & Paper',
        rating: 5,
        date: '1 month ago',
        comment: 'Integrated RTD handles saturated steam mass flow out of the box.',
      },
    ],
  },
  {
    id: 'thermal-gas',
    sku: 'TFM-THM-GAS',
    shortName: 'Thermal Gas',
    name: 'Thermal Gas Mass Flow Meter',
    badgeSpec: '1/4"-96" • 1.0%',
    price: 2240,
    rating: 4.7,
    reviewCount: 51,
    leadTime: 'Ships in 24 hrs',
    accuracy: '1.0%',
    flowSize: '1/4" to 96"',
    certification: 'ATEX / FM',
    categories: ['gas'],
    image: '/images/meters/thermal-meter.webp',
    specs: [
      { label: 'Wetted Material', value: '316L SS Insertion Probe' },
      { label: 'Outputs', value: '4-20mA, Modbus RS485' },
      { label: 'Process Temp', value: '-40°C to +250°C' },
    ],
    datasheetName: 'Thermal_Gas_Spec_Sheet.pdf',
    datasheetSize: '1.7 MB',
    manuals: [
      { id: 'm8', title: 'Thermal_HotTap_Install.pdf', type: 'PDF', size: '3.0 MB' },
      { id: 'm9', title: 'TFM-THM_Probe_3D.step', type: 'STEP CAD', size: '4.1 MB' },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'M. Lindqvist',
        company: 'Nordic BioGas',
        rating: 5,
        date: '2 months ago',
        comment: 'Hot-tap insertion took 20 minutes without shutting down the 18" flare header.',
      },
    ],
  },
  {
    id: 'inline-ultrasonic',
    sku: 'TFM-ULT-ANSI',
    shortName: 'Inline Ultrasonic',
    name: 'Inline Ultrasonic Flow Meter',
    badgeSpec: '1/2"-6" • 0.5%',
    price: 2150,
    rating: 4.8,
    reviewCount: 47,
    leadTime: 'Ships in 48 hrs',
    accuracy: '0.5%',
    flowSize: '1/2" to 6"',
    certification: 'CE / RoHS',
    categories: ['liquid', 'ultrasonic'],
    image: '/images/meters/ultrasonic-meter.webp',
    specs: [
      { label: 'Wetted Material', value: '316L SS Transit-Time Spool' },
      { label: 'Outputs', value: '4-20mA, Pulse, Modbus' },
      { label: 'Process Temp', value: '-30°C to +160°C' },
    ],
    datasheetName: 'Inline_Ultrasonic_Spec_Sheet.pdf',
    datasheetSize: '2.0 MB',
    manuals: [
      { id: 'm10', title: 'Ultrasonic_Spool_IOM.pdf', type: 'PDF', size: '2.9 MB' },
    ],
    reviews: [
      {
        id: 'r6',
        author: 'K. Nguyen',
        company: 'Pacific Semiconductor',
        rating: 5,
        date: '3 weeks ago',
        comment: 'Ultra-pure DI water readings are rock solid with zero moving parts.',
      },
    ],
  },
  {
    id: 'control-valve-4in',
    sku: 'TFM-VLV-4ANSI',
    shortName: '4" Control Valve',
    name: '4" ANSI Modulating Control Ball Valve',
    badgeSpec: '4" ANSI • 4-20mA',
    price: 1850,
    rating: 4.9,
    reviewCount: 38,
    leadTime: 'Ships in 24 hrs',
    accuracy: '0.5%',
    flowSize: '4" ANSI 150#',
    certification: 'CSA / NEMA 4X',
    categories: ['valves'],
    image: '/images/valves/control-valve-4in-ansi.png',
    specs: [
      { label: 'Wetted Material', value: '316L SS Body & V-Port Ball' },
      { label: 'Control Signal', value: '4-20mA / 0-10VDC' },
      { label: 'Process Temp', value: '-20°C to +180°C' },
    ],
    datasheetName: 'Control_Ball_Valve_Spec_Sheet.pdf',
    datasheetSize: '1.6 MB',
    manuals: [
      { id: 'm11', title: 'Modulating_Actuator_Wiring.pdf', type: 'PDF', size: '1.8 MB' },
    ],
    reviews: [
      {
        id: 'r7',
        author: 'J. Mercer',
        company: 'Cascade Steam',
        rating: 5,
        date: '1 month ago',
        comment: 'Tight shutoff and smooth PID response paired with our Vortex meter.',
      },
    ],
  },
  {
    id: 'mfc-control-box',
    sku: 'TFM-MFC-CTRL',
    shortName: 'TotalControl™ MFC',
    name: 'TotalControl™ MFC Control Box',
    badgeSpec: 'PID Loop • RS485',
    price: 1290,
    rating: 4.8,
    reviewCount: 29,
    leadTime: 'Ships in 24 hrs',
    accuracy: '0.2%',
    flowSize: 'Multi-Channel',
    certification: 'UL / CE',
    categories: ['specialty'],
    image: '/images/automation/mfc-control-box.jpg',
    specs: [
      { label: 'Enclosure', value: 'NEMA 4X Industrial Aluminum' },
      { label: 'Outputs', value: '4-20mA, Modbus RTU, Ethernet' },
      { label: 'Power', value: '24 VDC / 110-240 VAC' },
    ],
    datasheetName: 'TotalControl_MFC_Spec_Sheet.pdf',
    datasheetSize: '1.5 MB',
    manuals: [
      { id: 'm12', title: 'TotalControl_PID_Manual.pdf', type: 'PDF', size: '2.5 MB' },
    ],
    reviews: [
      {
        id: 'r8',
        author: 'E. Sato',
        company: 'Apex Specialty Gas',
        rating: 5,
        date: '2 weeks ago',
        comment: 'Plug-and-play setpoint control for our gas blending skid.',
      },
    ],
  },
  {
    id: 'inline-ultrasonic',
    sku: 'TFM-ULT-INL',
    shortName: 'Inline Ultrasonic Meter',
    name: 'Inline Ultrasonic Liquid Flow Meter',
    badgeSpec: '0.5"–24" • ±0.5%',
    price: 2150,
    rating: 4.8,
    reviewCount: 24,
    leadTime: 'In Stock • Ships in 2–4 days',
    accuracy: '±0.5%',
    flowSize: '0.5"–24"',
    certification: 'NIST',
    categories: ['all', 'liquid', 'ultrasonic'],
    image:
      '/products/ultrasonic-clamp.webp',
    specs: [
      { label: 'Measurement Range', value: '0.1 to 12 m/s' },
      { label: 'Accuracy', value: '±0.5% of reading' },
      { label: 'Pipe Sizes', value: '0.5" to 24" (DN15–DN600)' },
      { label: 'Outputs', value: '4–20mA, Pulse, ModBus RS485' },
    ],
    datasheetName: 'TFM-ULT-INL_Datasheet.pdf',
    datasheetSize: '1.6 MB',
    manuals: [
      { id: 'm1', title: 'Inline Ultrasonic Installation Guide', type: 'PDF', size: '2.1 MB' },
    ],
    reviews: [],
  },
  {
    id: 'turbine-liquid',
    sku: 'TFM-TRB-LIQ',
    shortName: 'Turbine Flow Meter',
    name: 'Precision Liquid Turbine Flow Meter',
    badgeSpec: '0.5"–12" • ±0.5%',
    price: 1290,
    rating: 4.7,
    reviewCount: 19,
    leadTime: 'In Stock • Ships in 2–3 days',
    accuracy: '±0.5%',
    flowSize: '0.5"–12"',
    certification: 'NIST',
    categories: ['all', 'liquid'],
    image:
      '/products/coriolis.webp',
    specs: [
      { label: 'Body Material', value: '316L Stainless Steel' },
      { label: 'Accuracy', value: '±0.5% of rate' },
      { label: 'Process Connection', value: 'NPT or ANSI 150# Flange' },
      { label: 'Outputs', value: '4–20mA, Pulse, Local LCD' },
    ],
    datasheetName: 'TFM-TRB-LIQ_Datasheet.pdf',
    datasheetSize: '1.2 MB',
    manuals: [
      { id: 'm1', title: 'Turbine Meter Manual', type: 'PDF', size: '1.8 MB' },
    ],
    reviews: [],
  },
  {
    id: 'thermal-slpm',
    sku: 'TFM-THM-SLPM',
    shortName: 'Low-Flow Thermal (SLPM)',
    name: 'Low-Flow Thermal Mass Meter (SLPM)',
    badgeSpec: '0.5–500 SLPM • ±1.0%',
    price: 1650,
    rating: 4.9,
    reviewCount: 31,
    leadTime: 'In Stock • Ships in 3–5 days',
    accuracy: '±1.0%',
    flowSize: '0.5–500 SLPM',
    certification: 'NIST',
    categories: ['all', 'gas', 'specialty'],
    image:
      '/products/thermal-industrial.webp',
    specs: [
      { label: 'Flow Range', value: '0.5 to 500 SLPM' },
      { label: 'Accuracy', value: '±1.0% FS' },
      { label: 'Gas Media', value: 'Air, N2, O2, Ar, Biogas, CH4' },
      { label: 'Outputs', value: '4–20mA, 0–5V, ModBus RTU' },
    ],
    datasheetName: 'TFM-THM-SLPM_Datasheet.pdf',
    datasheetSize: '1.4 MB',
    manuals: [
      { id: 'm1', title: 'Low-Flow SLPM User Guide', type: 'PDF', size: '2.0 MB' },
    ],
    reviews: [],
  },
  {
    id: 'ball-valve-6ansi',
    sku: 'TFM-VLV-6ANSI',
    shortName: '6" ANSI Ball Valve',
    name: '6" ANSI Modulating Control Ball Valve',
    badgeSpec: '6" ANSI 150# • 4–20mA',
    price: 2650,
    rating: 4.8,
    reviewCount: 14,
    leadTime: 'Ships in 5–7 days',
    accuracy: '±0.5% Pos.',
    flowSize: '6" ANSI',
    certification: 'CE',
    categories: ['all', 'valves'],
    image:
      '/products/valve-4ansi.png',
    specs: [
      { label: 'Valve Size', value: '6" (DN150) ANSI 150#' },
      { label: 'Control Signal', value: '4–20mA / 0–10V Modulating' },
      { label: 'Body Material', value: '316L Stainless Steel' },
      { label: 'Actuator', value: 'IP67 Electric 24VDC / 110VAC' },
    ],
    datasheetName: 'TFM-VLV-6ANSI_Datasheet.pdf',
    datasheetSize: '1.1 MB',
    manuals: [
      { id: 'm1', title: 'Modulating Valve Wiring Guide', type: 'PDF', size: '1.5 MB' },
    ],
    reviews: [],
  },
  {
    id: 'cloud-datalogger',
    sku: 'TFM-ACC-LOG',
    shortName: 'Cloud Data Logger',
    name: 'Cloud Data Logger & ModBus RTU Kit',
    badgeSpec: 'ModBus • Bluetooth',
    price: 690,
    rating: 4.9,
    reviewCount: 22,
    leadTime: 'In Stock • Ships in 1–2 days',
    accuracy: 'Digital',
    flowSize: 'Universal',
    certification: 'CE',
    categories: ['all', 'specialty'],
    image:
      '/products/mag-meter.webp',
    specs: [
      { label: 'Protocol', value: 'ModBus RTU / TCP, Bluetooth' },
      { label: 'Storage', value: 'Cloud + Local SD Backup' },
      { label: 'Compatibility', value: 'All TFM Digital Flow Meters' },
      { label: 'Power', value: '24VDC / PoE' },
    ],
    datasheetName: 'TFM-ACC-LOG_Datasheet.pdf',
    datasheetSize: '0.9 MB',
    manuals: [
      { id: 'm1', title: 'ModBus Poll & Cloud Setup', type: 'PDF', size: '1.3 MB' },
    ],
    reviews: [],
  },
  {
    id: 'mag-insertion-1',
    sku: 'TFM-MAG-INS1',
    shortName: 'Insertion MAG (±1.0%)',
    name: 'Insertion Magnetic Flow Meter (6"+)',
    badgeSpec: '6"+ • ±1.0%',
    price: 3600,
    rating: 4.9,
    reviewCount: 18,
    leadTime: 'In Stock • Ships in 3–5 days',
    accuracy: '±1.0%',
    flowSize: '6" and up',
    certification: 'NIST',
    categories: ['all', 'liquid'],
    image: '/products/mag-insertion-1.webp',
    specs: [
      { label: 'Pipe Size', value: '6" and up' },
      { label: 'Accuracy', value: '±1.0% of reading' },
    ],
    datasheetName: 'TFM-MAG-INS1_Datasheet.pdf',
    datasheetSize: '1.4 MB',
    manuals: [],
    reviews: [],
  },
  {
    id: 'mag-insertion-2',
    sku: 'TFM-MAG-INS2',
    shortName: 'Insertion MAG (±2.0%)',
    name: 'Insertion Magnetic Flow Meter (6"–96")',
    badgeSpec: '6"–96" • ±2.0%',
    price: 3300,
    rating: 4.8,
    reviewCount: 15,
    leadTime: 'In Stock • Ships in 3–5 days',
    accuracy: '±2.0%',
    flowSize: '6"–96"',
    certification: 'NIST',
    categories: ['all', 'liquid'],
    image: '/products/mag-insertion-2.webp',
    specs: [
      { label: 'Pipe Size', value: '6" to 96"' },
      { label: 'Accuracy', value: '±2.0% of reading' },
    ],
    datasheetName: 'TFM-MAG-INS2_Datasheet.pdf',
    datasheetSize: '1.4 MB',
    manuals: [],
    reviews: [],
  },
  {
    id: 'thermal-natural-gas',
    sku: 'TFM-THM-NG',
    shortName: 'Natural Gas Thermal',
    name: 'MEMS Thermal Mass Meter (Natural Gas)',
    badgeSpec: '0.5"–2" NPT • Gas',
    price: 1400,
    rating: 4.8,
    reviewCount: 27,
    leadTime: 'In Stock • Ships in 2–4 days',
    accuracy: '±1.0%',
    flowSize: '0.5"–2" NPT',
    certification: 'CSA',
    categories: ['all', 'gas'],
    image: '/products/thermal-natural-gas.png',
    specs: [
      { label: 'Media', value: 'Methane & Natural Gas' },
      { label: 'Connection', value: '1/2" to 2" NPT' },
    ],
    datasheetName: 'TFM-THM-NG_Datasheet.pdf',
    datasheetSize: '1.2 MB',
    manuals: [],
    reviews: [],
  },
  {
    id: 'thermal-battery',
    sku: 'TFM-THM-BAT',
    shortName: 'Battery Thermal Meter',
    name: '15–100 SLPM Battery Thermal Flow Meter',
    badgeSpec: '2-Yr Battery • SLPM',
    price: 2215,
    rating: 4.9,
    reviewCount: 16,
    leadTime: 'In Stock • Ships in 3–5 days',
    accuracy: '±1.0%',
    flowSize: '15–100 SLPM',
    certification: 'CE',
    categories: ['all', 'gas', 'specialty'],
    image: '/products/thermal-battery.png',
    specs: [
      { label: 'Flow Range', value: '15 to 100 SLPM' },
      { label: 'Battery Life', value: '2 Years' },
    ],
    datasheetName: 'TFM-THM-BAT_Datasheet.pdf',
    datasheetSize: '1.1 MB',
    manuals: [],
    reviews: [],
  },
  {
    id: 'ultrasonic-btu',
    sku: 'TFM-ULT-BTU',
    shortName: 'Ultrasonic BTU Meter',
    name: 'Clamp-On Ultrasonic BTU Energy Meter',
    badgeSpec: '0.6"–228" • ±1.0%',
    price: 1900,
    rating: 4.8,
    reviewCount: 21,
    leadTime: 'In Stock • Ships in 2–4 days',
    accuracy: '±1.0%',
    flowSize: '0.6"–228"',
    certification: 'NIST',
    categories: ['all', 'liquid', 'ultrasonic'],
    image: '/products/ultrasonic-btu.png',
    specs: [
      { label: 'Pipe Size', value: '0.6" to 228"' },
      { label: 'Feature', value: 'Thermal Energy BTU' },
    ],
    datasheetName: 'TFM-ULT-BTU_Datasheet.pdf',
    datasheetSize: '1.5 MB',
    manuals: [],
    reviews: [],
  },
  {
    id: 'ball-valve-2npt',
    sku: 'TFM-VLV-2NPT',
    shortName: '2" NPT Ball Valve',
    name: '2" NPT Modulating Control Ball Valve',
    badgeSpec: '2" NPT • 4–20mA',
    price: 1400,
    rating: 4.8,
    reviewCount: 33,
    leadTime: 'In Stock • Ships in 2–3 days',
    accuracy: '±0.5% Pos.',
    flowSize: '2" NPT',
    certification: 'CE',
    categories: ['all', 'valves'],
    image: '/products/valve-2npt.png',
    specs: [
      { label: 'Valve Size', value: '2" NPT' },
      { label: 'Control Signal', value: '4–20mA Modulating' },
    ],
    datasheetName: 'TFM-VLV-2NPT_Datasheet.pdf',
    datasheetSize: '1.0 MB',
    manuals: [],
    reviews: [],
  },
]

export const BALL_VALVE_ITEM: CartItem = {
  id: 'cart-ball-valve',
  name: '2" NPT Ball Valve',
  subtitle: '316L SS',
  price: 1400,
  qty: 1,
  image: '/images/valves/ball-valve-2in-npt.png',
  sku: 'TFM-VLV-20NPT',
}

export const INITIAL_CART: CartItem[] = [
  {
    id: 'cart-coriolis-1',
    productId: 'coriolis-mass',
    name: 'Coriolis Mass Flow Meter',
    subtitle: '3/8"-10"',
    price: 5900,
    qty: 1,
    image: '/images/meters/coriolis-meter.webp',
    sku: 'TFM-COR-316L',
  },
  BALL_VALVE_ITEM,
]

export const PIPE_SIZES = [
  { id: '0.5', label: '0.5" (DN15) — Included', short: '0.5" (DN15)', delta: 0 },
  { id: '1.0', label: '1.0" (DN25) — +$200.00', short: '1.0" (DN25)', delta: 200 },
  { id: '2.0', label: '2.0" (DN50) — +$400.00', short: '2.0" (DN50)', delta: 400 },
  { id: '4.0', label: '4.0" (DN100) — +$850.00', short: '4.0" (DN100)', delta: 850 },
  { id: '6.0', label: '6.0" (DN150) — +$1,400.00', short: '6.0" (DN150)', delta: 1400 },
  { id: '12.0', label: '12.0" (DN300) — +$2,600.00', short: '12.0" (DN300)', delta: 2600 },
]

export const WETTED_MATERIALS = [
  { id: '316L', name: 'Stainless Steel', subtitle: '316L • Included', delta: 0, code: 'SS' },
  { id: 'hastelloy', name: 'Hastelloy C-276', subtitle: '+$1,200.00', delta: 1200, code: 'HC' },
  { id: 'brass', name: 'Brass', subtitle: '-$150.00', delta: -150, code: 'BR' },
  { id: 'carbon', name: 'Carbon Steel', subtitle: '+$200.00', delta: 200, code: 'CS' },
]

export const CONFIG_TECHNOLOGIES = [
  { id: 'Vortex', label: 'Vortex Mass', desc: 'Steam, gas & clean liquids', delta: 0 },
  { id: 'Coriolis', label: 'Coriolis Mass', desc: '±0.1% direct mass & density', delta: 3300 },
  { id: 'Magnetic', label: 'Magnetic Flow', desc: 'Conductive slurries & water', delta: -900 },
  { id: 'Thermal', label: 'Thermal Gas', desc: 'Low-pressure gas & air', delta: -200 },
]

export const PRESSURE_RATINGS = [
  { id: '150#', label: 'ANSI 150# (285 PSI)', delta: 0 },
  { id: '300#', label: 'ANSI 300# (740 PSI)', delta: 350 },
  { id: '600#', label: 'ANSI 600# (1480 PSI)', delta: 780 },
]

export const OUTPUT_SIGNALS = [
  { id: '4-20mA + HART', label: '4-20mA + HART 7', delta: 0 },
  { id: 'Modbus RTU', label: 'Modbus RTU / RS-485', delta: 150 },
  { id: 'EtherNet/IP', label: 'EtherNet/IP + Dual 4-20mA', delta: 420 },
]

export const HAZARDOUS_CERTS = [
  { id: 'General', label: 'General Purpose (IP67)', delta: 0 },
  { id: 'CSA Div 1', label: 'CSA Class I, Div 1 Explosion-Proof', delta: 480 },
  { id: 'ATEX Zone 1', label: 'ATEX / IECEx Ex d Zone 1', delta: 540 },
]

export const CALIBRATION_CERTS = [
  { id: 'Factory', label: 'Standard 3-Point Factory Cert', delta: 0 },
  { id: 'NIST 5-Pt', label: 'NIST Traceable 5-Point ISO-17025', delta: 250 },
]

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'PO-2026-8841',
    date: 'Nov 18, 2026',
    status: 'Delivered',
    total: 8500,
    itemsCount: 2,
    summary: 'Coriolis Mass Flow Meter + NIST 5-Pt Cert',
    paymentMethod: 'Net-30 Terms',
  },
  {
    id: 'PO-2026-8612',
    date: 'Oct 29, 2026',
    status: 'In Transit',
    total: 3000,
    itemsCount: 2,
    summary: '2x Magnetic Liquid Flow Meter (4" Flanged)',
    paymentMethod: 'Wire Transfer',
  },
]

export const INITIAL_SAVED_CONFIGS: SavedConfigRecord[] = [
  {
    id: 'cfg-1',
    name: 'Alkylation Unit Line 4B',
    partNumber: 'TFM-VRX-LIQ-20-NPT-316L',
    medium: 'liquid',
    pipeSizeId: '2.0',
    connection: 'NPT',
    materialId: '316L',
    technology: 'Vortex',
    pressure: '150#',
    output: '4-20mA + HART',
    hazardous: 'CSA Div 1',
    calibration: 'NIST 5-Pt',
    price: 3330,
    updatedAt: 'Nov 24, 2026',
  },
  {
    id: 'cfg-2',
    name: 'Flare Header Gas Meter',
    partNumber: 'TFM-THM-GAS-60-FLG-HC',
    medium: 'gas',
    pipeSizeId: '6.0',
    connection: 'Flanged',
    materialId: 'hastelloy',
    technology: 'Thermal',
    pressure: '300#',
    output: 'Modbus RTU',
    hazardous: 'ATEX Zone 1',
    calibration: 'NIST 5-Pt',
    price: 5540,
    updatedAt: 'Nov 11, 2026',
  },
]

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
