# MW-test-mwc Certificate - Data Extraction Summary

## Certificate Overview
- **Certificate Type:** Minor Electrical Works Certificate (MW)
- **Certificate ID:** MW-test-mwc
- **URL:** https://certificate.electraform.co.uk/mw/details?guid=fe13d5c08dcf4fba8dae47ae723caa14
- **Standard:** BS 7671-2018+A3:2024 IET Wiring Regulations
- **Assigned to:** Kelvin Cushman
- **Status:** New
- **Created:** 04/05/2025 18:49
- **Modified:** 04/05/2025 18:49

## Key Differences from MW3 Certificate
- **Character Limit:** Comments section has 1200 characters (vs 1000 in MW3)
- **Circuit Testing:** Single circuit focus (vs multi-circuit in MW3)
- **Additional Fields:** Includes "Wiring type", "Reference method", "Necessary inspections carried out"

## Data Population Status

### Populated Fields (Placeholder Data)
- **Client Information:** Arjun Bains (complete address: Apt 5, Brindley Point Apartments 20 Shepcote Street, Birmingham, B16 8AE, 07932548639, arjun@bains.co.uk)
- **Installation Information:** Khalil Bashir (complete address: 38 colonial Rd Bordesley green, Birmingham, WEST MIDLANDS, B9 5NG)

### Populated Fields (Actual Data)
- **Company Information:** [Expected to be Birmingham Electrical Installations Ltd - not visible in current view]
- **Inspector Information:** [Expected to be Kelvin Cushman - not visible in current view]

### Empty Fields
- **Work Description:** Description of minor works (750 char limit)
- **System Specifications:** All system type checkboxes unchecked (TN-C-S, TN-S, TN-C, TT, IT)
- **Technical Values:** Ze/Zdb, PFC at DB values empty
- **Protection Method:** Dropdown not selected (ADS, Class II equipment, etc.)
- **Comments:** Departures and exceptions field empty (1200 char limit)
- **Circuit Testing:** Complete testing table empty
- **Additional Fields:** Wiring type, Reference method, Necessary inspections all empty

## Input Field Types Documented

### Text Inputs
- Client and installation address fields (8 fields each)
- Technical measurement inputs (Ze/Zdb, PFC at DB)
- DB Designation (35 characters remaining)
- Additional technical fields (Wiring type, Reference method)

### Large Text Areas
- Work description (750 characters remaining)
- Comments on installation (1200 characters remaining)

### Select Dropdowns
- Method of protection (ADS, Use of Class II equipment, Non conducting location, Earth free local bonding, Electrical separation, -)

### Checkboxes
- System type selections (TN-C-S, TN-S, TN-C, TT, IT)
- SPD functionality confirmed
- Bonding elements (Earthing conductor, Water, Gas, Oil, Structural steel, Other)
- Necessary inspections carried out

### Specialized Inputs
- Circuit testing table (comprehensive electrical measurements)
- Test instruments section (Multifunction, Continuity, Insulation resistance, Earth loop impedance, RCD tester)
- Signature fields for inspector and authorization
- Date inputs (DD/MM/YYYY format)

## Circuit Testing Table Structure
- **Cct No:** Circuit number
- **Circuit Designation:** Description
- **Conductors:** Live mm2, cpc mm2
- **Overcurrent device:** Dis Time, BSEN, Rating A, Fault current
- **RCD:** IΔn mA, RCD Type
- **Ring final impedances:** Max Zs, r1 Ω, rn Ω, r2 Ω, R1+ R2 Ω, R2 Ω
- **Insulation resistance:** L / L MΩ, L / E MΩ
- **RCD:** Zs Ω, Polarity, RCD IΔn ms, RCD test button
- **AFDD:** AFDD test button

## Navigation Tabs Available
1. Installation Details (currently active)
2. 0 Images
3. Additional Page
4. Mobile Mode
5. Print preview
6. Content Checker
7. Settings
8. Refresh

## Key Findings
- **Consistent Pattern:** Same placeholder data as other certificates (Arjun Bains, Khalil Bashir)
- **Single Circuit Focus:** Unlike MW3, this appears designed for single circuit work
- **Enhanced Comments:** Larger character limit (1200 vs 1000) for departure comments
- **Additional Technical Fields:** More detailed circuit specification options
- **Professional Structure:** Maintains electrical industry standards and BS 7671 compliance

## Files Created
1. `mw_test_mwc_summary.md` - This summary document

## Status
- **Extraction Status:** PARTIALLY COMPLETED (main page documented)
- **Remaining Work:** Additional tabs, complete field documentation
- **Data Quality:** High-level overview with key populated data identified

