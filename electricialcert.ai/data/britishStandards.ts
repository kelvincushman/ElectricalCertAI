// British Standards for electrical installations

export interface BritishStandard {
  id: string;
  code: string;
  title: string;
  category: string;
  year?: number;
}

export const britishStandards: BritishStandard[] = [
  // Core Wiring Regulations
  {
    id: 'bs7671_2018_a3_2024',
    code: 'BS 7671:2018+A3:2024',
    title: 'Requirements for Electrical Installations (IET Wiring Regulations)',
    category: 'Wiring Regulations',
    year: 2024
  },
  {
    id: 'bs7671_2018_a2_2022',
    code: 'BS 7671:2018+A2:2022',
    title: 'Requirements for Electrical Installations (IET Wiring Regulations)',
    category: 'Wiring Regulations',
    year: 2022
  },
  {
    id: 'bs7671_2018_a1_2020',
    code: 'BS 7671:2018+A1:2020',
    title: 'Requirements for Electrical Installations (IET Wiring Regulations)',
    category: 'Wiring Regulations',
    year: 2020
  },
  {
    id: 'bs7671_2018',
    code: 'BS 7671:2018',
    title: 'Requirements for Electrical Installations (18th Edition)',
    category: 'Wiring Regulations',
    year: 2018
  },
  
  // Cable Standards
  {
    id: 'bs6004',
    code: 'BS 6004',
    title: 'Electric cables. PVC insulated and PVC sheathed cables',
    category: 'Cables'
  },
  {
    id: 'bs6724',
    code: 'BS 6724',
    title: 'Electric cables. Thermosetting insulated, armoured cables',
    category: 'Cables'
  },
  {
    id: 'bs5467',
    code: 'BS 5467',
    title: 'Electric cables. Thermosetting insulated, armoured cables',
    category: 'Cables'
  },
  {
    id: 'bs7846',
    code: 'BS 7846',
    title: 'Electric cables. Thermosetting insulated, fire-resistant cables',
    category: 'Cables'
  },
  {
    id: 'bs7211',
    code: 'BS 7211',
    title: 'Electric cables. Thermosetting insulated, non-armoured cables',
    category: 'Cables'
  },
  
  // Conduit and Trunking
  {
    id: 'bs4568',
    code: 'BS 4568',
    title: 'Steel conduit and fittings',
    category: 'Conduit'
  },
  {
    id: 'bs4607',
    code: 'BS 4607',
    title: 'Non-metallic conduit and fittings',
    category: 'Conduit'
  },
  {
    id: 'bs4678',
    code: 'BS 4678',
    title: 'Cable trunking',
    category: 'Trunking'
  },
  
  // Socket Outlets and Plugs
  {
    id: 'bs1363',
    code: 'BS 1363',
    title: '13 A plugs, socket-outlets, adaptors and connection units',
    category: 'Accessories'
  },
  {
    id: 'bs546',
    code: 'BS 546',
    title: 'Two-pole and earthing-pin plugs, socket-outlets and socket-outlet adaptors',
    category: 'Accessories'
  },
  {
    id: 'bs4343',
    code: 'BS EN 60309',
    title: 'Industrial plugs and sockets',
    category: 'Accessories'
  },
  
  // Circuit Protection
  {
    id: 'bs88',
    code: 'BS 88',
    title: 'Cartridge fuses for voltages up to and including 1000 V a.c. and 1500 V d.c.',
    category: 'Protection'
  },
  {
    id: 'bs1361',
    code: 'BS 1361',
    title: 'Cartridge fuses for a.c. circuits in domestic and similar premises',
    category: 'Protection'
  },
  {
    id: 'bs3036',
    code: 'BS 3036',
    title: 'Semi-enclosed electric fuses',
    category: 'Protection'
  },
  {
    id: 'bsen60898',
    code: 'BS EN 60898',
    title: 'Circuit breakers for overcurrent protection',
    category: 'Protection'
  },
  {
    id: 'bsen61009',
    code: 'BS EN 61009',
    title: 'RCBOs - Residual current operated circuit-breakers with integral overcurrent protection',
    category: 'Protection'
  },
  {
    id: 'bsen61008',
    code: 'BS EN 61008',
    title: 'RCCBs - Residual current operated circuit-breakers without integral overcurrent protection',
    category: 'Protection'
  },
  {
    id: 'bsen60947',
    code: 'BS EN 60947',
    title: 'Low-voltage switchgear and controlgear',
    category: 'Protection'
  },
  
  // Fire Detection and Alarm
  {
    id: 'bs5839_1',
    code: 'BS 5839-1',
    title: 'Fire detection and fire alarm systems for buildings',
    category: 'Fire Safety'
  },
  {
    id: 'bs5839_6',
    code: 'BS 5839-6',
    title: 'Fire detection and fire alarm systems for dwellings',
    category: 'Fire Safety'
  },
  
  // Emergency Lighting
  {
    id: 'bs5266_1',
    code: 'BS 5266-1',
    title: 'Emergency lighting - Code of practice',
    category: 'Emergency Lighting'
  },
  {
    id: 'bsen1838',
    code: 'BS EN 1838',
    title: 'Lighting applications - Emergency lighting',
    category: 'Emergency Lighting'
  },
  {
    id: 'bsen50172',
    code: 'BS EN 50172',
    title: 'Emergency escape lighting systems',
    category: 'Emergency Lighting'
  },
  
  // External Influences
  {
    id: 'bsen60529',
    code: 'BS EN 60529',
    title: 'Degrees of protection provided by enclosures (IP Code)',
    category: 'Environmental'
  },
  {
    id: 'bsen62262',
    code: 'BS EN 62262',
    title: 'Degrees of protection provided by enclosures (IK Code)',
    category: 'Environmental'
  },
  
  // Earthing and Bonding
  {
    id: 'bs7430',
    code: 'BS 7430',
    title: 'Code of practice for protective earthing',
    category: 'Earthing'
  },
  {
    id: 'bs951',
    code: 'BS 951',
    title: 'Earthing clamps for electrical installations',
    category: 'Earthing'
  },
  
  // Lightning Protection
  {
    id: 'bsen62305',
    code: 'BS EN 62305',
    title: 'Protection against lightning',
    category: 'Lightning Protection'
  },
  
  // Special Installations
  {
    id: 'bs7909',
    code: 'BS 7909',
    title: 'Code of practice for temporary electrical systems',
    category: 'Special Installations'
  },
  {
    id: 'bs7375',
    code: 'BS 7375',
    title: 'Code of practice for distribution of electricity on construction sites',
    category: 'Special Installations'
  },
  {
    id: 'bs6701',
    code: 'BS 6701',
    title: 'Telecommunications equipment and telecommunications cabling',
    category: 'Special Installations'
  },
  
  // Testing and Inspection
  {
    id: 'bsen61557',
    code: 'BS EN 61557',
    title: 'Electrical safety in low voltage distribution systems',
    category: 'Testing'
  },
  {
    id: 'bsen61010',
    code: 'BS EN 61010',
    title: 'Safety requirements for electrical equipment for measurement',
    category: 'Testing'
  },
  
  // PAT Testing
  {
    id: 'pat_cop',
    code: 'IET Code of Practice',
    title: 'In-service Inspection and Testing of Electrical Equipment',
    category: 'PAT Testing'
  },
  
  // Solar PV
  {
    id: 'bsen62446',
    code: 'BS EN 62446',
    title: 'Grid connected photovoltaic systems',
    category: 'Solar PV'
  },
  {
    id: 'iet_cop_solar',
    code: 'IET Code of Practice',
    title: 'Grid-connected solar photovoltaic systems',
    category: 'Solar PV'
  },
  
  // EV Charging
  {
    id: 'bsen61851',
    code: 'BS EN 61851',
    title: 'Electric vehicle conductive charging system',
    category: 'EV Charging'
  },
  {
    id: 'iet_cop_ev',
    code: 'IET Code of Practice',
    title: 'Electric Vehicle Charging Equipment Installation',
    category: 'EV Charging'
  },
  
  // Data and Communications
  {
    id: 'bsen50173',
    code: 'BS EN 50173',
    title: 'Information technology - Generic cabling systems',
    category: 'Data'
  },
  {
    id: 'bsen50174',
    code: 'BS EN 50174',
    title: 'Information technology - Cabling installation',
    category: 'Data'
  },
  
  // Healthcare
  {
    id: 'bs7671_710',
    code: 'BS 7671 Section 710',
    title: 'Medical locations',
    category: 'Healthcare'
  },
  {
    id: 'htm0601',
    code: 'HTM 06-01',
    title: 'Electrical services supply and distribution',
    category: 'Healthcare'
  },
  
  // Hazardous Areas
  {
    id: 'bsen60079',
    code: 'BS EN 60079',
    title: 'Explosive atmospheres',
    category: 'Hazardous Areas'
  },
  
  // Bathrooms
  {
    id: 'bs7671_701',
    code: 'BS 7671 Section 701',
    title: 'Locations containing a bath or shower',
    category: 'Special Locations'
  },
  
  // Swimming Pools
  {
    id: 'bs7671_702',
    code: 'BS 7671 Section 702',
    title: 'Swimming pools and fountains',
    category: 'Special Locations'
  },
  
  // Agricultural
  {
    id: 'bs7671_705',
    code: 'BS 7671 Section 705',
    title: 'Agricultural and horticultural premises',
    category: 'Special Locations'
  },
  
  // Marinas
  {
    id: 'bs7671_709',
    code: 'BS 7671 Section 709',
    title: 'Marinas and similar locations',
    category: 'Special Locations'
  },
  
  // Exhibitions
  {
    id: 'bs7671_711',
    code: 'BS 7671 Section 711',
    title: 'Exhibitions, shows and stands',
    category: 'Special Locations'
  },
  
  // Solar PV
  {
    id: 'bs7671_712',
    code: 'BS 7671 Section 712',
    title: 'Solar photovoltaic (PV) power supply systems',
    category: 'Special Locations'
  },
  
  // Caravans
  {
    id: 'bs7671_721',
    code: 'BS 7671 Section 721',
    title: 'Electrical installations in caravans and motor caravans',
    category: 'Special Locations'
  },
  
  // Electric Vehicles
  {
    id: 'bs7671_722',
    code: 'BS 7671 Section 722',
    title: 'Electric vehicle charging installations',
    category: 'Special Locations'
  },
  
  // Floor Heating
  {
    id: 'bs7671_753',
    code: 'BS 7671 Section 753',
    title: 'Floor and ceiling heating systems',
    category: 'Special Locations'
  }
];

// Helper function to get standards by category
export const getStandardsByCategory = (category: string): BritishStandard[] => {
  return britishStandards.filter(standard => standard.category === category);
};

// Helper function to get all unique categories
export const getStandardCategories = (): string[] => {
  return [...new Set(britishStandards.map(standard => standard.category))];
};

// Helper function to search standards
export const searchStandards = (query: string): BritishStandard[] => {
  const lowercaseQuery = query.toLowerCase();
  return britishStandards.filter(standard => 
    standard.code.toLowerCase().includes(lowercaseQuery) ||
    standard.title.toLowerCase().includes(lowercaseQuery)
  );
};