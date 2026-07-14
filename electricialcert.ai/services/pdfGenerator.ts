import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  CertificateBase,
  EICRCertificate,
  MinorWorksCertificate,
  EICCertificate,
  EICSCertificate,
  EDNCertificate,
  MW3Certificate,
  SCCCertificate,
  EVCRCertificate
} from '../types/certificates';
import { themeColors } from '../styles/theme';

export class CertificatePDFGenerator {
  private pdf: jsPDF;
  private pageHeight = 297; // A4 height in mm
  private pageWidth = 210; // A4 width in mm
  private margin = 20;
  private currentY = 20;
  private primaryColor = themeColors.primary; // Theme emerald green
  private dangerColor = '#dc3545';
  private warningColor = '#fd7e14';
  private successColor = '#28a745';
  private infoColor = '#17a2b8';

  constructor() {
    this.pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });
  }

  generateCertificate(certificate: CertificateBase): Blob {
    try {
      console.log('Generating PDF for certificate type:', certificate.type);
      this.setupFonts();
      this.addHeader(certificate);
      
      switch (certificate.type) {
      case 'EICR':
        this.generateEICR(certificate as EICRCertificate);
        break;
      case 'MW':
        this.generateMinorWorks(certificate as MinorWorksCertificate);
        break;
      case 'EIC':
        this.generateEIC(certificate as EICCertificate);
        break;
      case 'EICS':
        this.generateEICS(certificate as EICSCertificate);
        break;
      case 'EDN':
        this.generateEDN(certificate as EDNCertificate);
        break;
      case 'MW3':
        this.generateMW3(certificate as MW3Certificate);
        break;
      case 'SCC':
        this.generateSCC(certificate as SCCCertificate);
        break;
      case 'EVCR':
        this.generateEVCR(certificate as EVCRCertificate);
        break;
      }
      
      this.addFooter(certificate);
      const blob = this.pdf.output('blob');
      console.log('PDF generated successfully. Blob size:', blob.size);
      return blob;
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    }
  }

  private setupFonts() {
    this.pdf.setFont('helvetica');
  }

  private addHeader(certificate: CertificateBase) {
    // Company logo placeholder
    this.pdf.setFillColor(240, 240, 240);
    this.pdf.rect(this.margin, this.margin, 40, 20, 'F');
    
    // Certificate title
    this.pdf.setFontSize(20);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(this.getCertificateTitle(certificate.type), this.pageWidth / 2, 30, { align: 'center' });
    
    // Certificate number
    this.pdf.setFontSize(12);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text(`Certificate No: ${certificate.certificate_no}`, this.pageWidth - this.margin, 30, { align: 'right' });
    
    // Company details
    if (certificate.company_name) {
      this.pdf.setFontSize(10);
      this.pdf.text(certificate.company_name, this.margin, 50);
      if (certificate.company_address) {
        const addressLines = certificate.company_address.split('\n');
        addressLines.forEach((line, index) => {
          this.pdf.text(line, this.margin, 55 + (index * 5));
        });
      }
    }
    
    this.currentY = 75;
  }

  private getCertificateTitle(type: string): string {
    const titles = {
      'EICR': 'ELECTRICAL INSTALLATION CONDITION REPORT',
      'MW': 'MINOR ELECTRICAL INSTALLATION WORKS CERTIFICATE',
      'EIC': 'ELECTRICAL INSTALLATION CERTIFICATE',
      'EICS': 'ELECTRICAL INSTALLATION CERTIFICATE (SHORT FORM)',
      'EDN': 'ELECTRICAL DANGER NOTIFICATION',
      'MW3': 'MINOR WORKS CERTIFICATE (MULTI-ITEM)',
      'SCC': 'SINGLE CIRCUIT CERTIFICATE',
      'EVCR': 'ELECTRICAL VISUAL CONDITION REPORT'
    };
    return titles[type] || 'ELECTRICAL CERTIFICATE';
  }

  private generateEICR(certificate: EICRCertificate) {
    // Client details section
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Client Phone:', certificate.client_phone || ''],
      ['Client Email:', certificate.client_email || ''],
      ['Installation Address:', certificate.installation_address || ''],
      ['Installation Postcode:', certificate.installation_postcode || '']
    ]);

    // Installation details
    this.addSection('INSTALLATION DETAILS', [
      ['Purpose of Report:', certificate.purpose_of_report || ''],
      ['Date of Inspection:', certificate.inspection_date || ''],
      ['Next Inspection:', certificate.next_inspection_date || ''],
      ['Occupier:', certificate.occupier || ''],
      ['Installation Type:', certificate.installation_type || ''],
      ['Extent of Installation:', certificate.extent_of_installation || ''],
      ['Age of Installation:', certificate.age_of_installation || ''],
      ['Number of Phases:', certificate.number_of_phases || '']
    ]);

    // Supply characteristics
    this.addSection('SUPPLY CHARACTERISTICS', [
      ['System Type:', certificate.supply_type || ''],
      ['Nominal Voltage:', `${certificate.nominal_voltage || 0}V`],
      ['Nominal Frequency:', `${certificate.nominal_frequency || 0}Hz`],
      ['Prospective Fault Current:', `${certificate.prospective_fault_current || 0}kA`],
      ['External Loop Impedance (Ze):', `${certificate.external_earth_fault_loop_impedance || 0}Ω`],
      ['Main Switch Type:', certificate.main_switch_type || ''],
      ['Main Switch Rating:', `${certificate.main_switch_rating || 0}A`]
    ]);

    // Observations
    if (certificate.observations && certificate.observations.length > 0) {
      this.addNewPage();
      this.pdf.setFontSize(14);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('OBSERVATIONS & RECOMMENDATIONS', this.margin, this.currentY);
      this.currentY += 10;

      // Handle both old and new observation formats
      const isElectraformFormat = certificate.observations[0] && 'code' in certificate.observations[0];
      
      // Summary
      const c1Count = isElectraformFormat 
        ? certificate.observations.filter((o: any) => o.code === 'C1').length
        : certificate.observations.filter(o => o.item.category === 'C1').length;
      const c2Count = isElectraformFormat
        ? certificate.observations.filter((o: any) => o.code === 'C2').length
        : certificate.observations.filter(o => o.item.category === 'C2').length;
      const c3Count = isElectraformFormat
        ? certificate.observations.filter((o: any) => o.code === 'C3').length
        : certificate.observations.filter(o => o.item.category === 'C3').length;
      const fiCount = isElectraformFormat
        ? certificate.observations.filter((o: any) => o.code === 'FI').length
        : certificate.observations.filter(o => o.item.category === 'FI').length;

      const overallCondition = (c1Count > 0 || c2Count > 0) ? 'UNSATISFACTORY' : 'SATISFACTORY';
      const conditionColor = overallCondition === 'SATISFACTORY' ? this.successColor : this.dangerColor;

      this.pdf.setFontSize(12);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.setTextColor(conditionColor);
      this.pdf.text(`Overall Assessment: ${overallCondition}`, this.margin, this.currentY);
      this.pdf.setTextColor(0, 0, 0);
      this.currentY += 10;

      // Observation counts
      const summaryData = [
        ['Category', 'Count', 'Description'],
        ['C1 - Danger present', c1Count.toString(), 'Risk of injury - immediate action required'],
        ['C2 - Potentially dangerous', c2Count.toString(), 'Urgent remedial action required'],
        ['C3 - Improvement recommended', c3Count.toString(), 'Improvement recommended'],
        ['FI - Further investigation', fiCount.toString(), 'Further investigation required']
      ];

      autoTable(this.pdf, {
        startY: this.currentY,
        head: [summaryData[0]],
        body: summaryData.slice(1),
        theme: 'grid',
        headStyles: { fillColor: [65, 105, 225] }, // Electraform blue
        margin: { left: this.margin, right: this.margin }
      });

      this.currentY = (this.pdf as any).lastAutoTable.finalY + 10;

      // Detailed observations
      this.pdf.setFontSize(12);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Detailed Observations:', this.margin, this.currentY);
      this.currentY += 7;

      certificate.observations.forEach((obs: any, index: number) => {
        if (this.currentY > this.pageHeight - 40) {
          this.addNewPage();
        }

        const isElectraform = 'code' in obs;
        const category = isElectraform ? obs.code : obs.item.category;
        const description = isElectraform ? obs.observationDetails || obs.observationsAndRecommendations : obs.item.description;
        const location = obs.location || '';
        const itemNo = isElectraform ? obs.itemNo : obs.item.code;

        // Category badge
        const categoryColor = this.getCategoryColor(category);
        this.pdf.setFillColor(categoryColor.r, categoryColor.g, categoryColor.b);
        this.pdf.rect(this.margin, this.currentY - 5, 15, 7, 'F');
        this.pdf.setTextColor(255, 255, 255);
        this.pdf.setFontSize(10);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.text(category, this.margin + 7.5, this.currentY - 1, { align: 'center' });
        
        // Observation details
        this.pdf.setTextColor(0, 0, 0);
        this.pdf.setFont('helvetica', 'normal');
        const obsText = itemNo ? `${itemNo} - ${description}` : description;
        this.pdf.text(obsText, this.margin + 20, this.currentY);
        this.currentY += 5;
        
        if (location) {
          this.pdf.setFontSize(9);
          this.pdf.text(`Location: ${location}`, this.margin + 20, this.currentY);
          this.currentY += 4;
        }
        
        if (isElectraform && obs.dbCircuitReference) {
          this.pdf.text(`Circuit Reference: ${obs.dbCircuitReference}`, this.margin + 20, this.currentY);
          this.currentY += 4;
        }
        
        if (obs.notes || (isElectraform && obs.inspectionScheduleItemNo)) {
          this.pdf.text(`Schedule Item: ${obs.inspectionScheduleItemNo || obs.notes || ''}`, this.margin + 20, this.currentY);
          this.currentY += 4;
        }
        
        this.currentY += 5;
      });
    }

    // Test results - handle both formats
    const testResults = certificate.test_results || certificate.circuits || [];
    if (testResults && testResults.length > 0) {
      this.addNewPage();
      this.pdf.setFontSize(14);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('CIRCUIT TEST RESULTS', this.margin, this.currentY);
      this.currentY += 10;

      // Check if it's Electraform format
      const isElectraform = testResults[0] && 'circuitDesignation' in testResults[0];

      const testData = testResults.map((result: any) => {
        if (isElectraform) {
          return [
            result.circuitDesignation || '',
            result.circuitDescription || '',
            result.r1r2 || '-',
            result.zs || '-',
            result.insulationResistance || '-',
            result.polarity || '-',
            result.rcdTime || '-'
          ];
        } else {
          return [
            result.circuit_reference || '',
            result.circuit_description || '',
            result.r1_r2?.toFixed(2) || '-',
            result.zs?.toFixed(2) || '-',
            result.insulation_resistance_live_earth?.toFixed(0) || '-',
            result.polarity || '-'
          ];
        }
      });

      autoTable(this.pdf, {
        startY: this.currentY,
        head: [['Circuit Ref', 'Description', 'R1+R2 (Ω)', 'Zs (Ω)', 'IR (MΩ)', 'Polarity', 'RCD (ms)']],
        body: testData,
        theme: 'grid',
        headStyles: { fillColor: [65, 105, 225] }, // Electraform blue
        margin: { left: this.margin, right: this.margin }
      });

      this.currentY = (this.pdf as any).lastAutoTable.finalY + 10;
    }
  }

  private generateMinorWorks(certificate: MinorWorksCertificate) {
    // Client details
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Installation Address:', certificate.installation_address || '']
    ]);

    // Work details
    this.addSection('WORK DETAILS', [
      ['Description of Work:', certificate.work_description || ''],
      ['Location of Work:', certificate.work_location || ''],
      ['Date of Work:', certificate.inspection_date || '']
    ]);

    // Circuit details
    this.addSection('CIRCUIT DETAILS', [
      ['Circuit Reference:', certificate.circuit_reference || ''],
      ['Circuit Description:', certificate.circuit_description || ''],
      ['Protective Device Type:', certificate.overcurrent_device_type || ''],
      ['Protective Device Rating:', `${certificate.overcurrent_device_rating || 0}A`]
    ]);

    // Test results
    this.addSection('TEST RESULTS', [
      ['Earth Fault Loop Impedance (Zs):', `${certificate.earth_fault_loop_impedance || 0}Ω`],
      ['Insulation Resistance L-E:', `${certificate.insulation_resistance_live_earth || 0}MΩ`],
      ['Insulation Resistance N-E:', `${certificate.insulation_resistance_neutral_earth || 0}MΩ`],
      ['Insulation Resistance L-N:', `${certificate.insulation_resistance_live_neutral || 0}MΩ`],
      ['Polarity:', certificate.polarity_correct ? 'Correct' : 'Incorrect'],
      ['RCD Test Time:', certificate.rcd_test_time ? `${certificate.rcd_test_time}ms` : 'N/A']
    ]);
  }

  private generateEIC(certificate: EICCertificate) {
    // Similar structure to EICR but for new installations
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Installation Address:', certificate.installation_address || '']
    ]);

    this.addSection('INSTALLATION DETAILS', [
      ['New Installation:', certificate.new_installation ? 'Yes' : 'No'],
      ['Addition to Existing:', certificate.addition_to_existing ? 'Yes' : 'No'],
      ['Alteration to Existing:', certificate.alteration_to_existing ? 'Yes' : 'No']
    ]);

    // Add more sections as needed
  }

  private generateEICS(certificate: EICSCertificate) {
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Installation Address:', certificate.installation_address || '']
    ]);

    this.addSection('CIRCUIT DETAILS', [
      ['Circuit Description:', certificate.circuit_description || ''],
      ['Circuit Reference:', certificate.circuit_reference || ''],
      ['Cable Type/Size:', certificate.cable_type || ''],
      ['MCB Type/Rating:', certificate.mcb_type || '']
    ]);

    this.addSection('TEST RESULTS', [
      ['R1+R2:', `${certificate.r1_r2 || 0}Ω`],
      ['Zs:', `${certificate.zs || 0}Ω`],
      ['Insulation Resistance:', `${certificate.insulation_resistance || 0}MΩ`],
      ['Polarity:', certificate.polarity || '']
    ]);
  }

  private generateEDN(certificate: EDNCertificate) {
    // Danger notice - different styling
    this.pdf.setDrawColor(255, 59, 48);
    this.pdf.setLineWidth(2);
    this.pdf.rect(this.margin - 5, this.currentY - 5, this.pageWidth - (2 * this.margin) + 10, 40, 'S');
    
    this.pdf.setFontSize(18);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(255, 59, 48);
    this.pdf.text('DANGER - IMMEDIATE ACTION REQUIRED', this.pageWidth / 2, this.currentY + 10, { align: 'center' });
    this.pdf.setTextColor(0, 0, 0);
    this.currentY += 20;

    this.pdf.setFontSize(12);
    this.pdf.text(`Risk Level: ${certificate.risk_level}`, this.pageWidth / 2, this.currentY, { align: 'center' });
    this.currentY += 20;

    this.addSection('DANGER DETAILS', [
      ['Location:', certificate.danger_location || ''],
      ['Description:', certificate.danger_description || ''],
      ['Action Taken:', certificate.action_taken || ''],
      ['Isolation Details:', certificate.isolation_details || '']
    ]);

    // Warning notice
    this.pdf.setFillColor(255, 59, 48);
    this.pdf.rect(this.margin, this.currentY, this.pageWidth - (2 * this.margin), 30, 'F');
    this.pdf.setTextColor(255, 255, 255);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text('DO NOT USE THIS INSTALLATION', this.pageWidth / 2, this.currentY + 10, { align: 'center' });
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text('until the dangerous condition has been rectified', this.pageWidth / 2, this.currentY + 20, { align: 'center' });
    this.pdf.setTextColor(0, 0, 0);
    this.currentY += 40;
  }

  private generateMW3(certificate: MW3Certificate) {
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Installation Address:', certificate.installation_address || '']
    ]);

    // Multiple work items
    certificate.work_items.forEach((item, index) => {
      if (index > 0 && this.currentY > this.pageHeight - 80) {
        this.addNewPage();
      }

      this.addSection(`WORK ITEM ${index + 1}`, [
        ['Description:', item.description || ''],
        ['Location:', item.location || ''],
        ['Circuit Reference:', item.circuit_reference || ''],
        ['Test Results - Zs:', `${item.test_results?.zs || 0}Ω`],
        ['Test Results - IR:', `${item.test_results?.insulation_resistance || 0}MΩ`]
      ]);
    });
  }

  private generateSCC(certificate: SCCCertificate) {
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Installation Address:', certificate.installation_address || '']
    ]);

    this.addSection('CIRCUIT DETAILS', [
      ['Circuit Type:', certificate.circuit_type || ''],
      ['Reference Method:', certificate.reference_method || ''],
      ['Cable Type:', certificate.cable_type || ''],
      ['Conductor Size:', certificate.conductor_size || ''],
      ['MCB Type:', certificate.mcb_type || ''],
      ['MCB Rating:', `${certificate.mcb_rating || 0}A`]
    ]);

    // Zs reference values table
    if (certificate.zs_values) {
      this.pdf.setFontSize(12);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Maximum Zs Values Reference', this.margin, this.currentY);
      this.currentY += 7;

      const zsData = Object.entries(certificate.zs_values).map(([rating, value]) => [
        `${rating}A`,
        `${value}Ω`
      ]);

      autoTable(this.pdf, {
        startY: this.currentY,
        head: [['MCB Rating', 'Max Zs']],
        body: zsData,
        theme: 'grid',
        headStyles: { fillColor: [65, 105, 225] }, // Electraform blue
        margin: { left: this.margin, right: this.margin },
        columnStyles: { 0: { halign: 'center' }, 1: { halign: 'center' } }
      });

      this.currentY = (this.pdf as any).lastAutoTable.finalY + 10;
    }
  }

  private generateEVCR(certificate: EVCRCertificate) {
    this.addSection('CLIENT DETAILS', [
      ['Client Name:', certificate.client_name || ''],
      ['Client Address:', certificate.client_address || ''],
      ['Installation Address:', certificate.installation_address || '']
    ]);

    this.addSection('VISUAL INSPECTION', [
      ['Areas Inspected:', certificate.areas_inspected || ''],
      ['Limitations:', certificate.limitations || '']
    ]);

    // Visual observations
    if (certificate.visual_observations && certificate.visual_observations.length > 0) {
      this.pdf.setFontSize(12);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Visual Observations', this.margin, this.currentY);
      this.currentY += 7;

      certificate.visual_observations.forEach((obs, index) => {
        if (this.currentY > this.pageHeight - 30) {
          this.addNewPage();
        }

        const severityColor = obs.severity === 'High' ? this.dangerColor :
                            obs.severity === 'Medium' ? this.warningColor :
                            this.primaryColor;

        this.pdf.setTextColor(severityColor);
        this.pdf.text(`${index + 1}. [${obs.severity}] `, this.margin, this.currentY);
        this.pdf.setTextColor(0, 0, 0);
        this.pdf.text(`${obs.location}: ${obs.description}`, this.margin + 25, this.currentY);
        this.currentY += 7;
      });
    }
  }

  private addSection(title: string, data: string[][]) {
    if (this.currentY > this.pageHeight - 50) {
      this.addNewPage();
    }

    this.pdf.setFontSize(12);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(title, this.margin, this.currentY);
    this.currentY += 7;

    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(10);

    data.forEach(([label, value]) => {
      if (this.currentY > this.pageHeight - 20) {
        this.addNewPage();
      }

      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text(label, this.margin, this.currentY);
      this.pdf.setFont('helvetica', 'normal');
      
      const labelWidth = this.pdf.getTextWidth(label) + 5;
      const maxWidth = this.pageWidth - this.margin - labelWidth - this.margin;
      const lines = this.pdf.splitTextToSize(value, maxWidth);
      
      lines.forEach((line: string, index: number) => {
        this.pdf.text(line, this.margin + labelWidth, this.currentY + (index * 5));
      });
      
      this.currentY += (lines.length * 5) + 3;
    });

    this.currentY += 10;
  }

  private addFooter(certificate: CertificateBase) {
    const pageCount = this.pdf.getNumberOfPages();
    
    for (let i = 1; i <= pageCount; i++) {
      this.pdf.setPage(i);
      
      // Declaration section on last page
      if (i === pageCount) {
        const declarationY = this.pageHeight - 60;
        
        this.pdf.setDrawColor(200, 200, 200);
        this.pdf.line(this.margin, declarationY, this.pageWidth - this.margin, declarationY);
        
        this.pdf.setFontSize(10);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.text('DECLARATION', this.margin, declarationY + 7);
        
        this.pdf.setFont('helvetica', 'normal');
        this.pdf.setFontSize(9);
        this.pdf.text('I/We certify that the installation work covered by this certificate complies with BS 7671:2018+A3:2024', this.margin, declarationY + 14);
        
        // Signature boxes
        const sigY = declarationY + 20;
        this.pdf.rect(this.margin, sigY, 80, 30, 'S');
        this.pdf.rect(this.pageWidth - this.margin - 80, sigY, 80, 30, 'S');
        
        this.pdf.setFontSize(8);
        this.pdf.text('Inspector Signature', this.margin + 2, sigY + 5);
        this.pdf.text('Date', this.pageWidth - this.margin - 78, sigY + 5);
        
        // Add digital signature if available
        if (certificate.inspector_signature) {
          try {
            this.pdf.addImage(
              certificate.inspector_signature,
              'PNG',
              this.margin + 5,
              sigY + 8,
              70,
              18,
              '',
              'FAST'
            );
          } catch (error) {
            console.error('Failed to add signature image:', error);
            // Fallback to text
            if (certificate.inspector_name) {
              this.pdf.text(certificate.inspector_name, this.margin + 2, sigY + 20);
            }
          }
        } else if (certificate.inspector_name) {
          this.pdf.text(certificate.inspector_name, this.margin + 2, sigY + 20);
        }
        
        if (certificate.inspection_date) {
          this.pdf.text(certificate.inspection_date, this.pageWidth - this.margin - 78, sigY + 20);
        }
      }
      
      // Page number
      this.pdf.setFontSize(8);
      this.pdf.text(`Page ${i} of ${pageCount}`, this.pageWidth / 2, this.pageHeight - 10, { align: 'center' });
    }
  }

  private addNewPage() {
    this.pdf.addPage();
    this.currentY = this.margin;
  }

  private getCategoryColor(category: string): { r: number, g: number, b: number } {
    switch (category) {
      case 'C1':
        return { r: 255, g: 59, b: 48 };
      case 'C2':
        return { r: 255, g: 149, b: 0 };
      case 'C3':
        return { r: 255, g: 204, b: 0 };
      case 'FI':
        return { r: 0, g: 122, b: 255 };
      default:
        return { r: 52, g: 199, b: 89 };
    }
  }
}