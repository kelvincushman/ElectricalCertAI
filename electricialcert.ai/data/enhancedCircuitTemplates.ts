export interface CircuitTemplate {
  id: string;
  name: string;
  category: 'state' | 'device' | 'circuit';
  designation: string;
  no_of_points?: string;
  wiring_type?: string;
  live_conductor_mm2?: string;
  cpc_mm2?: string;
  bs_en?: string;
  rating_a?: string;
  short_circuit_capacity_ka?: string;
  voltage_v?: string;
  max_zs?: number;
  rcd_type?: string;
  rcd_rating_ma?: string;
}

export const enhancedCircuitTemplates: CircuitTemplate[] = [
  // Circuit States
  {
    id: 'spare',
    name: 'Spare',
    category: 'state',
    designation: 'Spare'
  },
  {
    id: 'not-tested',
    name: 'Not tested',
    category: 'state',
    designation: 'Not tested'
  },
  {
    id: 'occupied-not-tested',
    name: 'Occupied but not tested',
    category: 'state',
    designation: 'Occupied but not tested'
  },
  {
    id: 'unknown',
    name: 'Unknown',
    category: 'state',
    designation: 'Unknown'
  },
  {
    id: 'circuit-untraced',
    name: 'Circuit untraced',
    category: 'state',
    designation: 'Circuit untraced'
  },
  {
    id: 'way-not-available',
    name: 'Way not available',
    category: 'state',
    designation: 'Way not available'
  },

  // Special Devices
  {
    id: 'spd-module',
    name: 'SPD module',
    category: 'device',
    designation: 'SPD',
    bs_en: '61643-11',
    voltage_v: '230'
  },
  {
    id: 'afdd-module',
    name: 'AFDD module',
    category: 'device',
    designation: 'AFDD',
    bs_en: '62606-AFDD',
    voltage_v: '230'
  },
  {
    id: 'rcd-30ma-61008',
    name: 'RCD 30mA 61008',
    category: 'device',
    designation: 'RCD',
    bs_en: '61008',
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  },
  {
    id: 'rcd-100ma-61008',
    name: 'RCD 100mA 61008',
    category: 'device',
    designation: 'RCD',
    bs_en: '61008',
    rcd_type: 'AC',
    rcd_rating_ma: '100'
  },
  {
    id: 'rcd-100ma-61008s',
    name: 'RCD 100mA 61008(S)',
    category: 'device',
    designation: 'RCD',
    bs_en: '61008(S)',
    rcd_type: 'AC',
    rcd_rating_ma: '100'
  },

  // Common Circuit Types - MCB
  {
    id: 'cooker-32a-60898b',
    name: 'Cooker32A 60898-B',
    category: 'circuit',
    designation: 'Cooker',
    no_of_points: 'A',
    wiring_type: 'B',
    live_conductor_mm2: '6',
    cpc_mm2: '2.5',
    bs_en: '60898-B',
    rating_a: '32',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 1.44,
    rcd_type: '-',
    rcd_rating_ma: '-'
  },
  {
    id: 'cooker-32a-61009b',
    name: 'Cooker32A 61009-B',
    category: 'circuit',
    designation: 'Cooker',
    no_of_points: 'A',
    wiring_type: 'B',
    live_conductor_mm2: '6',
    cpc_mm2: '2.5',
    bs_en: '61009-B',
    rating_a: '32',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 1.44,
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  },
  {
    id: 'shower-32a-60898b',
    name: 'Shower32A 60898-B',
    category: 'circuit',
    designation: 'Shower',
    no_of_points: 'A',
    wiring_type: 'B',
    live_conductor_mm2: '6',
    cpc_mm2: '2.5',
    bs_en: '60898-B',
    rating_a: '32',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 1.44,
    rcd_type: '-',
    rcd_rating_ma: '-'
  },
  {
    id: 'shower-32a-61009b',
    name: 'Shower32A 61009-B',
    category: 'circuit',
    designation: 'Shower',
    no_of_points: 'A',
    wiring_type: 'B',
    live_conductor_mm2: '6',
    cpc_mm2: '2.5',
    bs_en: '61009-B',
    rating_a: '32',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 1.44,
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  },
  {
    id: 'ring-32a-60898b',
    name: 'Ring32A 60898-B',
    category: 'circuit',
    designation: 'Ring Final',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '2.5',
    cpc_mm2: '1.5',
    bs_en: '60898-B',
    rating_a: '32',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 1.44,
    rcd_type: '-',
    rcd_rating_ma: '-'
  },
  {
    id: 'ring-32a-61009b',
    name: 'Ring32A 61009-B',
    category: 'circuit',
    designation: 'Ring Final',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '2.5',
    cpc_mm2: '1.5',
    bs_en: '61009-B',
    rating_a: '32',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 1.44,
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  },
  {
    id: 'radial-20a-60898b',
    name: 'Radial20A 60898-B',
    category: 'circuit',
    designation: 'Radial Sockets',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '2.5',
    cpc_mm2: '1.5',
    bs_en: '60898-B',
    rating_a: '20',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 2.3,
    rcd_type: '-',
    rcd_rating_ma: '-'
  },
  {
    id: 'radial-20a-61009b',
    name: 'Radial20A 61009-B',
    category: 'circuit',
    designation: 'Radial Sockets',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '2.5',
    cpc_mm2: '1.5',
    bs_en: '61009-B',
    rating_a: '20',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 2.3,
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  },
  {
    id: 'lights-10a-60898b',
    name: 'Lights10A 60898-B',
    category: 'circuit',
    designation: 'Lighting',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '1.5',
    cpc_mm2: '1',
    bs_en: '60898-B',
    rating_a: '10',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 4.6,
    rcd_type: '-',
    rcd_rating_ma: '-'
  },
  {
    id: 'lights-10a-61009b',
    name: 'Lights10A 61009-B',
    category: 'circuit',
    designation: 'Lighting',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '1.5',
    cpc_mm2: '1',
    bs_en: '61009-B',
    rating_a: '10',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 4.6,
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  },
  {
    id: 'lights-6a-60898b',
    name: 'Lights6A 60898-B',
    category: 'circuit',
    designation: 'Lighting',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '1.5',
    cpc_mm2: '1',
    bs_en: '60898-B',
    rating_a: '6',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 7.67,
    rcd_type: '-',
    rcd_rating_ma: '-'
  },
  {
    id: 'lights-6a-61009b',
    name: 'Lights6A 61009-B',
    category: 'circuit',
    designation: 'Lighting',
    no_of_points: 'B',
    wiring_type: 'A',
    live_conductor_mm2: '1.5',
    cpc_mm2: '1',
    bs_en: '61009-B',
    rating_a: '6',
    short_circuit_capacity_ka: '6',
    voltage_v: '230',
    max_zs: 7.67,
    rcd_type: 'AC',
    rcd_rating_ma: '30'
  }
];