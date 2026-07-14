import { DropdownOption } from '../components/form-inputs/HierarchicalDropdown';

// MCB Types and Ratings
export const mcbOptions: DropdownOption[] = [
  // Types
  { value: 'type_b', label: 'Type B', metadata: { ka_rating: 6 } },
  { value: 'type_c', label: 'Type C', metadata: { ka_rating: 10 } },
  { value: 'type_d', label: 'Type D', metadata: { ka_rating: 10 } },
  
  // Type B Ratings
  { value: 'b_6', label: '6A', parent: 'type_b', metadata: { max_zs: 7.28 } },
  { value: 'b_10', label: '10A', parent: 'type_b', metadata: { max_zs: 4.37 } },
  { value: 'b_16', label: '16A', parent: 'type_b', metadata: { max_zs: 2.73 } },
  { value: 'b_20', label: '20A', parent: 'type_b', metadata: { max_zs: 2.19 } },
  { value: 'b_25', label: '25A', parent: 'type_b', metadata: { max_zs: 1.75 } },
  { value: 'b_32', label: '32A', parent: 'type_b', metadata: { max_zs: 1.37 } },
  { value: 'b_40', label: '40A', parent: 'type_b', metadata: { max_zs: 1.09 } },
  { value: 'b_50', label: '50A', parent: 'type_b', metadata: { max_zs: 0.87 } },
  { value: 'b_63', label: '63A', parent: 'type_b', metadata: { max_zs: 0.69 } },
  
  // Type C Ratings
  { value: 'c_6', label: '6A', parent: 'type_c', metadata: { max_zs: 3.64 } },
  { value: 'c_10', label: '10A', parent: 'type_c', metadata: { max_zs: 2.19 } },
  { value: 'c_16', label: '16A', parent: 'type_c', metadata: { max_zs: 1.37 } },
  { value: 'c_20', label: '20A', parent: 'type_c', metadata: { max_zs: 1.09 } },
  { value: 'c_25', label: '25A', parent: 'type_c', metadata: { max_zs: 0.87 } },
  { value: 'c_32', label: '32A', parent: 'type_c', metadata: { max_zs: 0.68 } },
  { value: 'c_40', label: '40A', parent: 'type_c', metadata: { max_zs: 0.55 } },
  { value: 'c_50', label: '50A', parent: 'type_c', metadata: { max_zs: 0.44 } },
  { value: 'c_63', label: '63A', parent: 'type_c', metadata: { max_zs: 0.35 } },
  
  // Type D Ratings
  { value: 'd_6', label: '6A', parent: 'type_d', metadata: { max_zs: 1.82 } },
  { value: 'd_10', label: '10A', parent: 'type_d', metadata: { max_zs: 1.09 } },
  { value: 'd_16', label: '16A', parent: 'type_d', metadata: { max_zs: 0.68 } },
  { value: 'd_20', label: '20A', parent: 'type_d', metadata: { max_zs: 0.55 } },
  { value: 'd_25', label: '25A', parent: 'type_d', metadata: { max_zs: 0.44 } },
  { value: 'd_32', label: '32A', parent: 'type_d', metadata: { max_zs: 0.34 } },
  { value: 'd_40', label: '40A', parent: 'type_d', metadata: { max_zs: 0.27 } },
  { value: 'd_50', label: '50A', parent: 'type_d', metadata: { max_zs: 0.22 } },
  { value: 'd_63', label: '63A', parent: 'type_d', metadata: { max_zs: 0.17 } },
];

// Cable Types and Sizes
export const cableOptions: DropdownOption[] = [
  // Cable Types
  { value: 'twin_earth', label: 'Twin & Earth' },
  { value: 'swa', label: 'SWA (Steel Wire Armoured)' },
  { value: 'flex', label: 'Flexible Cable' },
  { value: 'singles', label: 'Singles in Conduit/Trunking' },
  { value: 'micc', label: 'MICC (Mineral Insulated)' },
  
  // Twin & Earth Sizes
  { value: 'te_1', label: '1.0mm²', parent: 'twin_earth', metadata: { current_rating: 11 } },
  { value: 'te_1.5', label: '1.5mm²', parent: 'twin_earth', metadata: { current_rating: 14.5 } },
  { value: 'te_2.5', label: '2.5mm²', parent: 'twin_earth', metadata: { current_rating: 20 } },
  { value: 'te_4', label: '4.0mm²', parent: 'twin_earth', metadata: { current_rating: 27 } },
  { value: 'te_6', label: '6.0mm²', parent: 'twin_earth', metadata: { current_rating: 35 } },
  { value: 'te_10', label: '10.0mm²', parent: 'twin_earth', metadata: { current_rating: 48 } },
  { value: 'te_16', label: '16.0mm²', parent: 'twin_earth', metadata: { current_rating: 63 } },
  
  // SWA Sizes
  { value: 'swa_1.5', label: '1.5mm²', parent: 'swa', metadata: { current_rating: 18 } },
  { value: 'swa_2.5', label: '2.5mm²', parent: 'swa', metadata: { current_rating: 25 } },
  { value: 'swa_4', label: '4.0mm²', parent: 'swa', metadata: { current_rating: 33 } },
  { value: 'swa_6', label: '6.0mm²', parent: 'swa', metadata: { current_rating: 42 } },
  { value: 'swa_10', label: '10.0mm²', parent: 'swa', metadata: { current_rating: 57 } },
  { value: 'swa_16', label: '16.0mm²', parent: 'swa', metadata: { current_rating: 76 } },
  { value: 'swa_25', label: '25.0mm²', parent: 'swa', metadata: { current_rating: 99 } },
  { value: 'swa_35', label: '35.0mm²', parent: 'swa', metadata: { current_rating: 121 } },
];

// RCD Types and Ratings
export const rcdOptions: DropdownOption[] = [
  // RCD Types
  { value: 'type_ac', label: 'Type AC' },
  { value: 'type_a', label: 'Type A' },
  { value: 'type_b', label: 'Type B' },
  { value: 'type_f', label: 'Type F' },
  
  // Type AC Ratings
  { value: 'ac_30ma_25a', label: '30mA 25A', parent: 'type_ac' },
  { value: 'ac_30ma_40a', label: '30mA 40A', parent: 'type_ac' },
  { value: 'ac_30ma_63a', label: '30mA 63A', parent: 'type_ac' },
  { value: 'ac_30ma_80a', label: '30mA 80A', parent: 'type_ac' },
  { value: 'ac_100ma_63a', label: '100mA 63A', parent: 'type_ac' },
  { value: 'ac_300ma_63a', label: '300mA 63A', parent: 'type_ac' },
  
  // Type A Ratings
  { value: 'a_30ma_25a', label: '30mA 25A', parent: 'type_a' },
  { value: 'a_30ma_40a', label: '30mA 40A', parent: 'type_a' },
  { value: 'a_30ma_63a', label: '30mA 63A', parent: 'type_a' },
  { value: 'a_30ma_80a', label: '30mA 80A', parent: 'type_a' },
  
  // Type B Ratings
  { value: 'b_30ma_25a', label: '30mA 25A', parent: 'type_b' },
  { value: 'b_30ma_40a', label: '30mA 40A', parent: 'type_b' },
  { value: 'b_30ma_63a', label: '30mA 63A', parent: 'type_b' },
];

// Consumer Unit Types
export const consumerUnitOptions: DropdownOption[] = [
  // Manufacturers
  { value: 'hager', label: 'Hager' },
  { value: 'schneider', label: 'Schneider Electric' },
  { value: 'contactum', label: 'Contactum' },
  { value: 'fusebox', label: 'FuseBox' },
  { value: 'bg', label: 'BG Electrical' },
  { value: 'crabtree', label: 'Crabtree' },
  { value: 'wylex', label: 'Wylex' },
  
  // Hager Models
  { value: 'hager_vml', label: 'VML Series', parent: 'hager' },
  { value: 'hager_jk', label: 'JK Series', parent: 'hager' },
  { value: 'hager_design30', label: 'Design 30', parent: 'hager' },
  
  // Ways for VML
  { value: 'vml_6', label: '6 Way', parent: 'hager_vml' },
  { value: 'vml_10', label: '10 Way', parent: 'hager_vml' },
  { value: 'vml_14', label: '14 Way', parent: 'hager_vml' },
  { value: 'vml_18', label: '18 Way', parent: 'hager_vml' },
  { value: 'vml_24', label: '24 Way', parent: 'hager_vml' },
  
  // FuseBox Models
  { value: 'fb_f2000', label: 'F2000 Series', parent: 'fusebox' },
  { value: 'fb_f3000', label: 'F3000 Series', parent: 'fusebox' },
  
  // Ways for F2000
  { value: 'f2000_6', label: '6 Way', parent: 'fb_f2000' },
  { value: 'f2000_10', label: '10 Way', parent: 'fb_f2000' },
  { value: 'f2000_14', label: '14 Way', parent: 'fb_f2000' },
  { value: 'f2000_18', label: '18 Way', parent: 'fb_f2000' },
];

// Earthing Systems
export const earthingSystemOptions: DropdownOption[] = [
  { value: 'tn-s', label: 'TN-S (Separate Earth)', metadata: { description: 'Separate earth conductor from transformer' } },
  { value: 'tn-c-s', label: 'TN-C-S (PME)', metadata: { description: 'Combined neutral and earth (PME)' } },
  { value: 'tt', label: 'TT (Earth Electrode)', metadata: { description: 'Local earth electrode' } },
  { value: 'it', label: 'IT (Isolated/Impedance)', metadata: { description: 'Isolated or high impedance earthed' } },
  { value: 'other', label: 'Other', metadata: { description: 'Non-standard earthing arrangement' } },
];

// Installation Methods (BS 7671 Reference Methods)
export const installationMethodOptions: DropdownOption[] = [
  // Main Categories
  { value: 'clipped', label: 'Clipped Direct' },
  { value: 'conduit', label: 'In Conduit' },
  { value: 'trunking', label: 'In Trunking' },
  { value: 'buried', label: 'Buried' },
  { value: 'ceiling', label: 'Above Ceiling' },
  
  // Clipped Direct Methods
  { value: 'method_c', label: 'Method C - Clipped to surface', parent: 'clipped' },
  { value: 'method_20', label: 'Method 20 - 2 or 3 cables horizontal', parent: 'clipped' },
  { value: 'method_21', label: 'Method 21 - 2 or 3 cables vertical', parent: 'clipped' },
  
  // Conduit Methods
  { value: 'method_b', label: 'Method B - In conduit on wall', parent: 'conduit' },
  { value: 'method_3', label: 'Method 3 - In conduit in thermally insulated wall', parent: 'conduit' },
  { value: 'method_4', label: 'Method 4 - In conduit in masonry', parent: 'conduit' },
  
  // Trunking Methods
  { value: 'method_31', label: 'Method 31 - In trunking on wall', parent: 'trunking' },
  { value: 'method_32', label: 'Method 32 - In floor trunking', parent: 'trunking' },
  
  // Buried Methods
  { value: 'method_d', label: 'Method D - Direct in ground', parent: 'buried' },
  { value: 'method_70', label: 'Method 70 - In ducts in ground', parent: 'buried' },
  
  // Ceiling Methods
  { value: 'method_100', label: 'Method 100 - Above insulated ceiling', parent: 'ceiling' },
  { value: 'method_101', label: 'Method 101 - Above uninsulated ceiling', parent: 'ceiling' },
  { value: 'method_102', label: 'Method 102 - In insulated ceiling void', parent: 'ceiling' },
];