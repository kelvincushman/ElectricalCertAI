// Pre-configured circuit templates based on Electraform specifications

export interface CircuitTemplate {
  id: string;
  name: string;
  description: string;
  type: string;
  rating: number;
  cableSize: string;
  deviceType: string;
  reference: string;
  defaults: {
    live_conductor_cpc?: string;
    neutral_conductor?: string;
    cpc?: string;
    max_zs?: number;
    rcd_required?: boolean;
  };
}

export const circuitTemplates: CircuitTemplate[] = [
  // Cooker Circuits
  {
    id: 'cooker_32a',
    name: 'Cooker32A',
    description: 'Cooker circuit 32A MCB',
    type: 'Cooker',
    rating: 32,
    cableSize: '6.0',
    deviceType: 'MCB Type B',
    reference: 'Cooker',
    defaults: {
      live_conductor_cpc: '6.0/2.5',
      max_zs: 1.44,
      rcd_required: false
    }
  },
  {
    id: 'cooker_40a',
    name: 'Cooker40A',
    description: 'Cooker circuit 40A MCB',
    type: 'Cooker',
    rating: 40,
    cableSize: '10.0',
    deviceType: 'MCB Type B',
    reference: 'Cooker',
    defaults: {
      live_conductor_cpc: '10.0/4.0',
      max_zs: 1.15,
      rcd_required: false
    }
  },
  
  // Shower Circuits
  {
    id: 'shower_32a',
    name: 'Shower32A',
    description: 'Shower circuit 32A MCB',
    type: 'Shower',
    rating: 32,
    cableSize: '6.0',
    deviceType: 'MCB Type B',
    reference: 'Shower',
    defaults: {
      live_conductor_cpc: '6.0/2.5',
      max_zs: 1.44,
      rcd_required: true
    }
  },
  {
    id: 'shower_40a',
    name: 'Shower40A',
    description: 'Shower circuit 40A MCB',
    type: 'Shower',
    rating: 40,
    cableSize: '10.0',
    deviceType: 'MCB Type B',
    reference: 'Shower',
    defaults: {
      live_conductor_cpc: '10.0/4.0',
      max_zs: 1.15,
      rcd_required: true
    }
  },
  {
    id: 'shower_50a',
    name: 'Shower50A',
    description: 'Shower circuit 50A MCB',
    type: 'Shower',
    rating: 50,
    cableSize: '10.0',
    deviceType: 'MCB Type B',
    reference: 'Shower',
    defaults: {
      live_conductor_cpc: '10.0/4.0',
      max_zs: 0.92,
      rcd_required: true
    }
  },
  
  // Ring Main Circuits
  {
    id: 'ring_32a',
    name: 'Ring32A',
    description: 'Ring final circuit 32A MCB',
    type: 'Ring Main',
    rating: 32,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Sockets',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 1.44,
      rcd_required: true
    }
  },
  
  // Radial Circuits
  {
    id: 'radial_16a',
    name: 'Radial16A',
    description: 'Radial circuit 16A MCB',
    type: 'Radial',
    rating: 16,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Sockets',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 2.87,
      rcd_required: true
    }
  },
  {
    id: 'radial_20a',
    name: 'Radial20A',
    description: 'Radial circuit 20A MCB',
    type: 'Radial',
    rating: 20,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Sockets',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 2.30,
      rcd_required: true
    }
  },
  {
    id: 'radial_32a',
    name: 'Radial32A',
    description: 'Radial circuit 32A MCB',
    type: 'Radial',
    rating: 32,
    cableSize: '4.0',
    deviceType: 'MCB Type B',
    reference: 'Sockets',
    defaults: {
      live_conductor_cpc: '4.0/1.5',
      max_zs: 1.44,
      rcd_required: true
    }
  },
  
  // Lighting Circuits
  {
    id: 'lighting_6a',
    name: 'Lighting6A',
    description: 'Lighting circuit 6A MCB',
    type: 'Lighting',
    rating: 6,
    cableSize: '1.0',
    deviceType: 'MCB Type B',
    reference: 'Lights',
    defaults: {
      live_conductor_cpc: '1.0/1.0',
      max_zs: 7.67,
      rcd_required: false
    }
  },
  {
    id: 'lighting_10a',
    name: 'Lighting10A',
    description: 'Lighting circuit 10A MCB',
    type: 'Lighting',
    rating: 10,
    cableSize: '1.5',
    deviceType: 'MCB Type B',
    reference: 'Lights',
    defaults: {
      live_conductor_cpc: '1.5/1.0',
      max_zs: 4.60,
      rcd_required: false
    }
  },
  
  // Immersion Heater
  {
    id: 'immersion_16a',
    name: 'Immersion16A',
    description: 'Immersion heater 16A MCB',
    type: 'Immersion',
    rating: 16,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Immersion',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 2.87,
      rcd_required: false
    }
  },
  
  // Boiler Circuit
  {
    id: 'boiler_6a',
    name: 'Boiler6A',
    description: 'Boiler circuit 6A MCB',
    type: 'Boiler',
    rating: 6,
    cableSize: '1.0',
    deviceType: 'MCB Type B',
    reference: 'Boiler',
    defaults: {
      live_conductor_cpc: '1.0/1.0',
      max_zs: 7.67,
      rcd_required: false
    }
  },
  
  // Other Common Circuits
  {
    id: 'fcu_6a',
    name: 'FCU6A',
    description: 'Fused Connection Unit 6A',
    type: 'FCU',
    rating: 6,
    cableSize: '1.5',
    deviceType: 'MCB Type B',
    reference: 'FCU',
    defaults: {
      live_conductor_cpc: '1.5/1.0',
      max_zs: 7.67,
      rcd_required: false
    }
  },
  {
    id: 'smoke_6a',
    name: 'Smoke6A',
    description: 'Smoke alarm circuit 6A',
    type: 'Smoke Alarms',
    rating: 6,
    cableSize: '1.0',
    deviceType: 'MCB Type B',
    reference: 'Smoke',
    defaults: {
      live_conductor_cpc: '1.0/1.0',
      max_zs: 7.67,
      rcd_required: false
    }
  },
  {
    id: 'bell_6a',
    name: 'Bell6A',
    description: 'Door bell transformer 6A',
    type: 'Bell Transformer',
    rating: 6,
    cableSize: '1.0',
    deviceType: 'MCB Type B',
    reference: 'Bell',
    defaults: {
      live_conductor_cpc: '1.0/1.0',
      max_zs: 7.67,
      rcd_required: false
    }
  },
  {
    id: 'garage_16a',
    name: 'Garage16A',
    description: 'Garage supply 16A',
    type: 'Sub Main',
    rating: 16,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Garage',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 2.87,
      rcd_required: true
    }
  },
  {
    id: 'shed_16a',
    name: 'Shed16A',
    description: 'Shed/Outbuilding 16A',
    type: 'Sub Main',
    rating: 16,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Shed',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 2.87,
      rcd_required: true
    }
  },
  {
    id: 'pond_16a',
    name: 'Pond16A',
    description: 'Pond pump 16A',
    type: 'External',
    rating: 16,
    cableSize: '2.5',
    deviceType: 'MCB Type B',
    reference: 'Pond',
    defaults: {
      live_conductor_cpc: '2.5/1.5',
      max_zs: 2.87,
      rcd_required: true
    }
  },
  {
    id: 'hot_tub_32a',
    name: 'HotTub32A',
    description: 'Hot tub supply 32A',
    type: 'External',
    rating: 32,
    cableSize: '6.0',
    deviceType: 'MCB Type B',
    reference: 'Hot Tub',
    defaults: {
      live_conductor_cpc: '6.0/2.5',
      max_zs: 1.44,
      rcd_required: true
    }
  },
  
  // EV Charging
  {
    id: 'ev_charger_32a',
    name: 'EVCharger32A',
    description: 'EV charger 32A',
    type: 'EV Charger',
    rating: 32,
    cableSize: '6.0',
    deviceType: 'MCB Type B',
    reference: 'EV',
    defaults: {
      live_conductor_cpc: '6.0/2.5',
      max_zs: 1.44,
      rcd_required: true
    }
  },
  
  // Spare Ways
  {
    id: 'spare',
    name: 'Spare',
    description: 'Spare way',
    type: 'Spare',
    rating: 0,
    cableSize: '',
    deviceType: '',
    reference: 'Spare',
    defaults: {}
  },
  
  // Blank Way
  {
    id: 'blank',
    name: 'Blank',
    description: 'Blank module',
    type: 'Blank',
    rating: 0,
    cableSize: '',
    deviceType: '',
    reference: '',
    defaults: {}
  }
];

// Helper function to get circuit template by ID
export const getCircuitTemplate = (id: string): CircuitTemplate | undefined => {
  return circuitTemplates.find(template => template.id === id);
};

// Helper function to get templates by type
export const getCircuitTemplatesByType = (type: string): CircuitTemplate[] => {
  return circuitTemplates.filter(template => template.type === type);
};

// Helper function to apply template defaults to a circuit
export const applyCircuitTemplate = (templateId: string): any => {
  const template = getCircuitTemplate(templateId);
  if (!template) return {};
  
  return {
    description: template.description,
    reference: template.reference,
    rating: template.rating,
    cable_size: template.cableSize,
    device_type: template.deviceType,
    ...template.defaults
  };
};