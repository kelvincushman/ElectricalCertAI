import React from 'react';
import { CertificateBase } from '../../types/certificates';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';

interface InspectionScheduleElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

interface InspectionItem {
  id: string;
  description: string;
  outcome: 'Pass' | 'Fail' | 'N/A' | 'LIM' | '';
  checked: boolean;
}

interface InspectionSection {
  title: string;
  items: InspectionItem[];
}

export const InspectionScheduleElectraform: React.FC<InspectionScheduleElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleItemChange = (sectionIndex: number, itemIndex: number, field: 'outcome' | 'checked', value: any) => {
    const sections = certificate.inspection_schedule || getDefaultSections();
    const updatedSections = [...sections];
    updatedSections[sectionIndex].items[itemIndex][field] = value;
    onFieldUpdate({ inspection_schedule: updatedSections });
  };

  const getDefaultSections = (): InspectionSection[] => [
    {
      title: 'External Condition of Intake Equipment and Metering',
      items: [
        { id: '1.1', description: 'Service cable', outcome: '', checked: false },
        { id: '1.2', description: 'Service head', outcome: '', checked: false },
        { id: '1.3', description: 'Earthing conductor', outcome: '', checked: false },
        { id: '1.4', description: 'Meter tails - Distributor', outcome: '', checked: false },
        { id: '1.5', description: 'Meter tails - Consumer', outcome: '', checked: false },
        { id: '1.6', description: 'Metering equipment', outcome: '', checked: false },
        { id: '1.7', description: 'Isolator (where present)', outcome: '', checked: false },
      ]
    },
    {
      title: 'Parallel or Switched Alternative Sources of Supply',
      items: [
        { id: '2.1', description: 'Adequate arrangements where generator or other alternative source(s) present', outcome: '', checked: false },
      ]
    },
    {
      title: 'Nature of Supply Parameters',
      items: [
        { id: '3.1', description: 'Confirmation of supply polarity', outcome: '', checked: false },
        { id: '3.2', description: 'Nature and rating of the overcurrent device(s) at the origin', outcome: '', checked: false },
      ]
    },
    {
      title: 'Earthing and Bonding Arrangements',
      items: [
        { id: '4.1', description: 'Presence and adequacy of distributor\'s earthing arrangement', outcome: '', checked: false },
        { id: '4.2', description: 'Presence of adequate earthing conductor', outcome: '', checked: false },
        { id: '4.3', description: 'Provision of earthing/bonding labels at all appropriate locations', outcome: '', checked: false },
        { id: '4.4', description: 'Adequacy of earthing conductor connections', outcome: '', checked: false },
        { id: '4.5', description: 'Accessibility and condition of earthing conductor at MET', outcome: '', checked: false },
        { id: '4.6', description: 'Confirmation of earthing conductor size', outcome: '', checked: false },
        { id: '4.7', description: 'Adequacy of protective bonding conductors to extraneous conductive parts', outcome: '', checked: false },
        { id: '4.8', description: 'Adequacy of protective bonding conductor connections', outcome: '', checked: false },
        { id: '4.9', description: 'Accessibility and condition of protective bonding conductors', outcome: '', checked: false },
        { id: '4.10', description: 'Confirmation of protective bonding conductor size(s)', outcome: '', checked: false },
      ]
    },
    {
      title: 'Consumer Unit(s) / Distribution Board(s)',
      items: [
        { id: '5.1', description: 'Adequacy of access and working space', outcome: '', checked: false },
        { id: '5.2', description: 'Security of fixing', outcome: '', checked: false },
        { id: '5.3', description: 'Condition of enclosure(s) in terms of IP rating', outcome: '', checked: false },
        { id: '5.4', description: 'Condition of enclosure(s) in terms of fire rating', outcome: '', checked: false },
        { id: '5.5', description: 'Enclosure not damaged/deteriorated', outcome: '', checked: false },
        { id: '5.6', description: 'Presence of main switch', outcome: '', checked: false },
        { id: '5.7', description: 'Operation of main switch (isolation and switching)', outcome: '', checked: false },
        { id: '5.8', description: 'Correct identification of circuits', outcome: '', checked: false },
        { id: '5.9', description: 'Presence of RCD protection for socket outlets ≤20A', outcome: '', checked: false },
        { id: '5.10', description: 'Presence of RCD protection for socket outlets ≤32A that may supply equipment outdoors', outcome: '', checked: false },
        { id: '5.11', description: 'Confirmation that all conductors are correctly connected', outcome: '', checked: false },
        { id: '5.12', description: 'RCD(s) provided for fault protection', outcome: '', checked: false },
        { id: '5.13', description: 'RCD(s) provided for additional protection', outcome: '', checked: false },
        { id: '5.14', description: 'Presence of appropriate devices for isolation and switching', outcome: '', checked: false },
        { id: '5.15', description: 'Adequacy of protective devices', outcome: '', checked: false },
        { id: '5.16', description: 'Single-pole devices in line conductor only', outcome: '', checked: false },
        { id: '5.17', description: 'Devices suitable for external influences', outcome: '', checked: false },
        { id: '5.18', description: 'Adequacy of circuit identification', outcome: '', checked: false },
        { id: '5.19', description: 'Presence of SPD(s)', outcome: '', checked: false },
      ]
    },
    {
      title: 'Final Circuits',
      items: [
        { id: '6.1', description: 'Identification of conductors', outcome: '', checked: false },
        { id: '6.2', description: 'Cables correctly supported throughout', outcome: '', checked: false },
        { id: '6.3', description: 'Condition of insulation of live parts', outcome: '', checked: false },
        { id: '6.4', description: 'Non-sheathed cables protected by enclosure', outcome: '', checked: false },
        { id: '6.5', description: 'Suitability of containment systems', outcome: '', checked: false },
        { id: '6.6', description: 'Cables concealed under floors, above ceilings or in walls/partitions', outcome: '', checked: false },
        { id: '6.7', description: 'Cables in premises not liable to mechanical damage', outcome: '', checked: false },
        { id: '6.8', description: 'Suitability for external influences', outcome: '', checked: false },
      ]
    },
    {
      title: 'General',
      items: [
        { id: '7.1', description: 'Presence and correct location of appropriate warning and danger notices', outcome: '', checked: false },
        { id: '7.2', description: 'Danger notices', outcome: '', checked: false },
        { id: '7.3', description: 'Warning notices', outcome: '', checked: false },
        { id: '7.4', description: 'Diagrams, charts or schedules', outcome: '', checked: false },
        { id: '7.5', description: 'Suitable separation from non-electrical services', outcome: '', checked: false },
        { id: '7.6', description: 'Cables segregated/separated from Band I and Band II circuits', outcome: '', checked: false },
      ]
    },
    {
      title: 'Isolation and Switching',
      items: [
        { id: '8.1', description: 'Provision for isolation - main switch', outcome: '', checked: false },
        { id: '8.2', description: 'Provision for isolation - all live conductors', outcome: '', checked: false },
        { id: '8.3', description: 'Correct operation of isolation devices', outcome: '', checked: false },
        { id: '8.4', description: 'Provision for switching off for mechanical maintenance', outcome: '', checked: false },
        { id: '8.5', description: 'Provision for emergency switching', outcome: '', checked: false },
        { id: '8.6', description: 'Provision for functional switching', outcome: '', checked: false },
        { id: '8.7', description: 'Acceptable location of isolation and switching devices', outcome: '', checked: false },
        { id: '8.8', description: 'Single-pole devices are in the line conductor only', outcome: '', checked: false },
        { id: '8.9', description: 'Devices have adequate breaking capacity', outcome: '', checked: false },
      ]
    },
    {
      title: 'Current-using Equipment (Fixed)',
      items: [
        { id: '9.1', description: 'Suitability of equipment for the environment', outcome: '', checked: false },
        { id: '9.2', description: 'Enclosure not damaged/deteriorated', outcome: '', checked: false },
        { id: '9.3', description: 'Suitability of flexible cables', outcome: '', checked: false },
        { id: '9.4', description: 'Security of connection of accessories and equipment', outcome: '', checked: false },
        { id: '9.5', description: 'Presence of appropriate protective device(s)', outcome: '', checked: false },
      ]
    },
    {
      title: 'Locations Containing a Bath or Shower',
      items: [
        { id: '10.1', description: 'Additional protection by 30mA RCD for all circuits', outcome: '', checked: false },
        { id: '10.2', description: 'Where SELV is used, voltage limit is not exceeded', outcome: '', checked: false },
        { id: '10.3', description: 'Shaver supply units comply with BS EN 61558-2-5', outcome: '', checked: false },
        { id: '10.4', description: 'Appropriate IP rating for equipment in zones', outcome: '', checked: false },
        { id: '10.5', description: 'Suitability of equipment within zones', outcome: '', checked: false },
        { id: '10.6', description: 'Presence and adequacy of supplementary bonding', outcome: '', checked: false },
        { id: '10.7', description: 'Electric floor heating complies with manufacturer instructions', outcome: '', checked: false },
        { id: '10.8', description: 'Socket outlets installed outside zones', outcome: '', checked: false },
      ]
    },
    {
      title: 'Swimming Pools and Paddling Pools',
      items: [
        { id: '11.1', description: 'Protection by SELV (12V AC or 30V DC)', outcome: '', checked: false },
        { id: '11.2', description: 'SELV source located outside zones 0, 1 and 2', outcome: '', checked: false },
        { id: '11.3', description: 'Additional protection by 30mA RCD in zones 0, 1 and 2', outcome: '', checked: false },
        { id: '11.4', description: 'All equipment suitable for the zone', outcome: '', checked: false },
        { id: '11.5', description: 'All wiring methods suitable for the zone', outcome: '', checked: false },
        { id: '11.6', description: 'Supplementary equipotential bonding', outcome: '', checked: false },
        { id: '11.7', description: 'Equipment meets IP rating for zone', outcome: '', checked: false },
      ]
    },
    {
      title: 'Hot Air Saunas',
      items: [
        { id: '12.1', description: 'Protection by SELV or barriers/enclosures', outcome: '', checked: false },
        { id: '12.2', description: 'Equipment suitable for the installed location', outcome: '', checked: false },
        { id: '12.3', description: 'Cables suitable for high temperatures', outcome: '', checked: false },
        { id: '12.4', description: 'Additional protection by 30mA RCD', outcome: '', checked: false },
        { id: '12.5', description: 'Presence of suitable temperature limiting device', outcome: '', checked: false },
      ]
    },
    {
      title: 'Medical Locations',
      items: [
        { id: '13.1', description: 'Classification of medical location (Group 0, 1 or 2)', outcome: '', checked: false },
        { id: '13.2', description: 'Appropriate automatic disconnection times', outcome: '', checked: false },
        { id: '13.3', description: 'Supplementary equipotential bonding in Group 1 and 2', outcome: '', checked: false },
        { id: '13.4', description: 'Additional protection by 30mA RCD for Group 1', outcome: '', checked: false },
        { id: '13.5', description: 'Medical IT system for Group 2 locations', outcome: '', checked: false },
        { id: '13.6', description: 'Insulation monitoring device present where required', outcome: '', checked: false },
        { id: '13.7', description: 'Emergency switching provision where required', outcome: '', checked: false },
      ]
    },
    {
      title: 'Electric Vehicle Charging Installations',
      items: [
        { id: '14.1', description: 'Type B, Type A, or Type F RCD protection (min 30mA) for Mode 3 charging', outcome: '', checked: false },
        { id: '14.2', description: 'Each charging point on separate circuit', outcome: '', checked: false },
        { id: '14.3', description: 'Adequacy of earth connection', outcome: '', checked: false },
        { id: '14.4', description: 'PME supplies - appropriate earthing arrangement', outcome: '', checked: false },
        { id: '14.5', description: 'Presence of appropriate overcurrent protection', outcome: '', checked: false },
        { id: '14.6', description: 'Adequacy of mechanical protection for cables', outcome: '', checked: false },
        { id: '14.7', description: 'Correct IP rating for the location', outcome: '', checked: false },
        { id: '14.8', description: 'Charging equipment meets BS EN 61851 series', outcome: '', checked: false },
        { id: '14.9', description: 'SPD protection where required', outcome: '', checked: false },
      ]
    },
    {
      title: 'Solar Photovoltaic (PV) Power Supply Systems',
      items: [
        { id: '15.1', description: 'Suitable isolation and switching on DC and AC side', outcome: '', checked: false },
        { id: '15.2', description: 'DC isolator accessible and suitable rating', outcome: '', checked: false },
        { id: '15.3', description: 'Presence of DC warning labels/signs', outcome: '', checked: false },
        { id: '15.4', description: 'Presence of warning labels at meter position', outcome: '', checked: false },
        { id: '15.5', description: 'Adequate overcurrent protection', outcome: '', checked: false },
        { id: '15.6', description: 'Adequacy of earthing and bonding', outcome: '', checked: false },
        { id: '15.7', description: 'Protection against reverse current where required', outcome: '', checked: false },
        { id: '15.8', description: 'Inverter(s) meet appropriate standards (G99/G98)', outcome: '', checked: false },
        { id: '15.9', description: 'String fuses where required', outcome: '', checked: false },
        { id: '15.10', description: 'SPD protection where required', outcome: '', checked: false },
      ]
    },
    {
      title: 'Low Voltage Generating Sets',
      items: [
        { id: '16.1', description: 'Suitability of installation for standby/parallel operation', outcome: '', checked: false },
        { id: '16.2', description: 'Mechanical/electrical interlock to prevent parallel operation', outcome: '', checked: false },
        { id: '16.3', description: 'Isolation from supply during generator operation', outcome: '', checked: false },
        { id: '16.4', description: 'Adequacy of earthing arrangement', outcome: '', checked: false },
        { id: '16.5', description: 'Presence of appropriate warning notices', outcome: '', checked: false },
        { id: '16.6', description: 'Adequate ventilation provision', outcome: '', checked: false },
      ]
    },
    {
      title: 'Outdoor Lighting Installations',
      items: [
        { id: '17.1', description: 'Protection by 30mA RCD', outcome: '', checked: false },
        { id: '17.2', description: 'Suitable IP rating for equipment', outcome: '', checked: false },
        { id: '17.3', description: 'Cables installed at correct depth', outcome: '', checked: false },
        { id: '17.4', description: 'Presence of route marker tape where cables are buried', outcome: '', checked: false },
        { id: '17.5', description: 'Adequacy of earthing for metallic columns/brackets', outcome: '', checked: false },
        { id: '17.6', description: 'Suitable door interlocks or warning notices', outcome: '', checked: false },
      ]
    },
    {
      title: 'Highway Power Supplies and Street Furniture',
      items: [
        { id: '18.1', description: 'Adequacy of protection against electric shock', outcome: '', checked: false },
        { id: '18.2', description: 'Suitability of electrical equipment for external conditions', outcome: '', checked: false },
        { id: '18.3', description: 'Correct fuse/MCB rating for equipment', outcome: '', checked: false },
        { id: '18.4', description: 'Presence and adequacy of earthing', outcome: '', checked: false },
        { id: '18.5', description: 'Door interlocks operative (where fitted)', outcome: '', checked: false },
      ]
    },
    {
      title: 'Mobile or Transportable Units',
      items: [
        { id: '19.1', description: 'Adequacy of supply connection', outcome: '', checked: false },
        { id: '19.2', description: 'Correct protective conductor arrangement', outcome: '', checked: false },
        { id: '19.3', description: 'PME earth - suitable earthing arrangement', outcome: '', checked: false },
        { id: '19.4', description: 'Additional protection by 30mA RCD', outcome: '', checked: false },
        { id: '19.5', description: 'Socket outlets protection (30mA RCD)', outcome: '', checked: false },
        { id: '19.6', description: 'Supplementary equipotential bonding', outcome: '', checked: false },
      ]
    },
    {
      title: 'Floor and Ceiling Heating Systems',
      items: [
        { id: '20.1', description: 'Protection by 30mA RCD', outcome: '', checked: false },
        { id: '20.2', description: 'Heating cable type suitable for application', outcome: '', checked: false },
        { id: '20.3', description: 'Presence of metallic grid/sheath if required', outcome: '', checked: false },
        { id: '20.4', description: 'Metallic grid/sheath connected to protective conductor', outcome: '', checked: false },
        { id: '20.5', description: 'Temperature limiting devices present', outcome: '', checked: false },
        { id: '20.6', description: 'Presence of installation diagram/documentation', outcome: '', checked: false },
      ]
    },
    {
      title: 'Caravan/Camping Parks',
      items: [
        { id: '21.1', description: 'Suitability of the electricity supply', outcome: '', checked: false },
        { id: '21.2', description: 'Correct socket outlet specification (BS EN 60309-2)', outcome: '', checked: false },
        { id: '21.3', description: 'Protection by 30mA RCD', outcome: '', checked: false },
        { id: '21.4', description: 'PME supplies - appropriate earthing arrangement', outcome: '', checked: false },
        { id: '21.5', description: 'Correct height of socket outlets', outcome: '', checked: false },
        { id: '21.6', description: 'Adequacy of protection against mechanical damage', outcome: '', checked: false },
        { id: '21.7', description: 'Presence of appropriate notices', outcome: '', checked: false },
      ]
    },
    {
      title: 'Marinas and Similar Locations',
      items: [
        { id: '22.1', description: 'Protection by 30mA RCD', outcome: '', checked: false },
        { id: '22.2', description: 'Correct socket outlet specification (BS EN 60309-2)', outcome: '', checked: false },
        { id: '22.3', description: 'PME supplies - appropriate earthing arrangement', outcome: '', checked: false },
        { id: '22.4', description: 'Presence of emergency switching', outcome: '', checked: false },
        { id: '22.5', description: 'Adequacy of overcurrent protection', outcome: '', checked: false },
        { id: '22.6', description: 'Adequacy of mechanical protection', outcome: '', checked: false },
        { id: '22.7', description: 'Suitability of wiring systems', outcome: '', checked: false },
      ]
    },
    {
      title: 'Exhibitions, Shows and Stands',
      items: [
        { id: '23.1', description: 'Protection by 30mA RCD', outcome: '', checked: false },
        { id: '23.2', description: 'Adequacy of emergency switching', outcome: '', checked: false },
        { id: '23.3', description: 'Isolation provision for each stand', outcome: '', checked: false },
        { id: '23.4', description: 'Suitability of cable routes and supports', outcome: '', checked: false },
        { id: '23.5', description: 'Adequacy of protection against mechanical damage', outcome: '', checked: false },
        { id: '23.6', description: 'Presence of appropriate warning notices', outcome: '', checked: false },
      ]
    },
    {
      title: 'Operating and Maintenance Gangways',
      items: [
        { id: '24.1', description: 'Adequacy of working space', outcome: '', checked: false },
        { id: '24.2', description: 'Suitability of lighting levels', outcome: '', checked: false },
        { id: '24.3', description: 'Presence of emergency lighting where required', outcome: '', checked: false },
        { id: '24.4', description: 'Adequacy of access routes', outcome: '', checked: false },
        { id: '24.5', description: 'Presence of appropriate warning notices', outcome: '', checked: false },
      ]
    },
    {
      title: 'Temporary Electrical Installations',
      items: [
        { id: '25.1', description: 'Protection by 30mA RCD', outcome: '', checked: false },
        { id: '25.2', description: 'Adequacy of the supply system', outcome: '', checked: false },
        { id: '25.3', description: 'Suitability of distribution equipment', outcome: '', checked: false },
        { id: '25.4', description: 'Adequacy of protection against mechanical damage', outcome: '', checked: false },
        { id: '25.5', description: 'Suitability of cable routes', outcome: '', checked: false },
        { id: '25.6', description: 'Adequacy of emergency switching provision', outcome: '', checked: false },
        { id: '25.7', description: 'Presence of appropriate warning notices', outcome: '', checked: false },
      ]
    }
  ];

  const sections = certificate.inspection_schedule || getDefaultSections();

  // Table styles
  const tableStyles = {
    table: {
      width: '100%',
      borderCollapse: 'collapse' as const,
      backgroundColor: 'white',
    },
    th: {
      textAlign: 'left' as const,
      padding: '8px',
      borderBottom: '2px solid #d1d5db',
      fontSize: '14px',
      fontWeight: 'bold' as const,
      color: '#1a1a1a',
    },
    td: {
      padding: '8px',
      borderBottom: '1px solid #d1d5db',
      fontSize: '13px',
      color: '#1a1a1a',
    },
    sectionTitle: {
      backgroundColor: '#f3f4f6',
      padding: '10px',
      margin: '0 0 10px 0',
      fontSize: '15px',
      color: '#1a1a1a',
      borderRadius: '4px',
      fontWeight: 'bold' as const,
    },
  };

  return (
    <div style={formStyles.container}>
      {/* Main Header */}
      <div style={formStyles.sectionHeader}>
        <h3 style={formStyles.sectionHeaderTitle}>SCHEDULE OF INSPECTIONS</h3>
      </div>

      {/* Legend Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Legend</h4>
        <p style={{ fontSize: '14px', color: '#1a1a1a', margin: 0 }}>
          <span style={{ marginRight: '20px' }}><strong>✓</strong> = Pass</span>
          <span style={{ marginRight: '20px' }}><strong>X</strong> = Fail</span>
          <span style={{ marginRight: '20px' }}><strong>N/A</strong> = Not Applicable</span>
          <span><strong>LIM</strong> = Limitation</span>
        </p>
      </div>

      {/* Inspection Sections */}
      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex} style={formStyles.sectionBox}>
          <h4 style={formStyles.subsectionHeader}>{section.title}</h4>

          <table style={tableStyles.table}>
            <thead>
              <tr>
                <th style={{ ...tableStyles.th, width: '60px' }}>Ref</th>
                <th style={tableStyles.th}>Item</th>
                <th style={{ ...tableStyles.th, width: '100px', textAlign: 'center' }}>Outcome</th>
                <th style={{ ...tableStyles.th, width: '80px', textAlign: 'center' }}>Inspected</th>
              </tr>
            </thead>
            <tbody>
              {section.items.map((item, itemIndex) => (
                <tr key={item.id}>
                  <td style={{ ...tableStyles.td, fontWeight: 'bold', color: '#6b7280' }}>{item.id}</td>
                  <td style={tableStyles.td}>{item.description}</td>
                  <td style={{ ...tableStyles.td, textAlign: 'center' }}>
                    <select
                      value={item.outcome}
                      onChange={(e) => handleItemChange(sectionIndex, itemIndex, 'outcome', e.target.value)}
                      style={{
                        padding: '4px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '13px',
                        width: '80px',
                        color: '#000',
                        backgroundColor:
                          item.outcome === 'Pass' ? '#d4edda' :
                          item.outcome === 'Fail' ? '#f8d7da' :
                          item.outcome === 'LIM' ? '#fff3cd' :
                          'white'
                      }}
                    >
                      <option value="">-</option>
                      <option value="Pass">✓ Pass</option>
                      <option value="Fail">X Fail</option>
                      <option value="N/A">N/A</option>
                      <option value="LIM">LIM</option>
                    </select>
                  </td>
                  <td style={{ ...tableStyles.td, textAlign: 'center' }}>
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={(e) => handleItemChange(sectionIndex, itemIndex, 'checked', e.target.checked)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {/* Limitations Section */}
      <div style={{
        ...formStyles.sectionBox,
        backgroundColor: '#fffbeb',
        border: '1px solid #f59e0b'
      }}>
        <h4 style={{ ...formStyles.subsectionHeader, borderBottomColor: '#f59e0b' }}>
          Agreed Limitations (if any)
        </h4>
        <textarea
          value={certificate.inspection_limitations || ''}
          onChange={(e) => onFieldUpdate({ inspection_limitations: e.target.value })}
          style={{
            ...formStyles.textarea,
            border: '1px solid #f59e0b'
          }}
          placeholder="Describe any agreed limitations to the inspection and testing..."
        />
      </div>

      {/* Operational Limitations */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Operational Limitations</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.limitation_safe_isolation || false}
              onChange={(e) => onFieldUpdate({ limitation_safe_isolation: e.target.checked })}
              style={formStyles.checkboxInput}
            />
            The extent of sampling is limited by safe isolation procedures
          </label>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.limitation_floor_coverings || false}
              onChange={(e) => onFieldUpdate({ limitation_floor_coverings: e.target.checked })}
              style={formStyles.checkboxInput}
            />
            Floor coverings and barriers limited the inspection
          </label>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.limitation_operational || false}
              onChange={(e) => onFieldUpdate({ limitation_operational: e.target.checked })}
              style={formStyles.checkboxInput}
            />
            The installation was in operation during inspection and testing
          </label>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.limitation_access || false}
              onChange={(e) => onFieldUpdate({ limitation_access: e.target.checked })}
              style={formStyles.checkboxInput}
            />
            Access restrictions prevented full inspection
          </label>
        </div>
      </div>
    </div>
  );
};
