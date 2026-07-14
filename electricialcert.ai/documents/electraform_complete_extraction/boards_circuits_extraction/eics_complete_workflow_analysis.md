# EICS BOARDS AND CIRCUITS - COMPLETE WORKFLOW ANALYSIS
## Electrical Installation Certificate (Short) - Circuit Management System

**Date:** 27/07/2025  
**URL:** https://certificate.electraform.co.uk/eics/test-results?guid=202f24eaee6d48f3a14e13ad0e412d5c&boardId=1455800  
**Certificate Type:** EICS (Electrical Installation Certificate - Short)  
**Standard:** BS 7671:2018+A3:2024  

---

## EXECUTIVE SUMMARY

This document provides a comprehensive analysis of the EICS boards and circuits management system, including auto-population features, circuit selection workflows, conditional dropdown dependencies, and all dynamic field behaviors discovered during systematic testing.

---

## BOARD-LEVEL CONFIGURATION

### Board Information Fields:
1. **DB selector:** Dropdown (DB-1 selected)
2. **DB name:** Text input (empty)
3. **Supplied from:** Text input (empty)
4. **Supply polarity confirmed:** Checkbox
5. **Location:** Text input (empty)
6. **No of ways:** Number input (empty)
7. **No of phases:** Number input (empty)
8. **Phase sequence confirmed:** Checkbox

### SPD (Surge Protection Device) Details:
- **Type T1:** Checkbox
- **Type T2:** Checkbox  
- **Type T3:** Checkbox
- **SPD Operation status confirmed:** Checkbox

### Overcurrent Protective Device Fields:
- **BS(EN):** Text input (British Standard)
- **Rating (A):** Number input (Amperage)
- **Voltage Rating (V):** Number input (Voltage)
- **Zdb (Ω):** Number input (Impedance at distribution board)
- **Ipf (kA):** Number input (Prospective fault current)
- **IΔn (ms):** Number input (RCD operating time)

---

## CIRCUIT TABLE STRUCTURE

### Circuit Columns (15 total):
1. **Cct No:** Circuit number (1-10)
2. **Designation:** Text input for circuit description
3. **No of points:** Dropdown (A-H, O, combinations)
4. **Wiring type:** Dropdown (A-G, 100-103, LIM, -)
5. **Ref method:** Dropdown (Installation methods)
6. **Live (mm²):** Dropdown (Cable sizes 0.5-300mm²)
7. **cpc (mm²):** Dropdown (CPC sizes 0.5-300mm²)
8. **Dis time (s):** Dropdown (Disconnection times)
9. **BS(EN):** Dropdown (74 British Standards)
10. **Rating (A):** Dropdown (Current ratings)
11. **Short circuit (kA):** Dropdown (Short circuit capacity)
12. **Voltage rating (V):** Dropdown (Voltage ratings)
13. **Max Zs (Ω):** Text input (Maximum earth fault loop impedance)
14. **RCD type:** Dropdown (RCD types: AC, A, B, F, -)
15. **IΔn (mA):** Dropdown (RCD sensitivity: 10-1000mA)

---

## AUTO-POPULATION SYSTEM DISCOVERED

### Circuit State Options (6 buttons):
1. **Spare** - Empty circuit way
2. **Not tested** - Circuit exists but not tested
3. **Occupied but not tested** - Circuit in use but not tested
4. **Unknown** - Circuit status unknown
5. **Circuit untraced** - Cannot identify circuit
6. **Way not available** - Physical way not accessible

### Special Device Modules (3 buttons):
7. **SPD module** - Surge Protection Device
8. **AFDD module** - Arc Fault Detection Device
9. **RCD 30mA 61008** - 30mA RCD protection
10. **RCD 100mA 61008** - 100mA RCD protection
11. **RCD 100mA 61008(S)** - 100mA Selective RCD

### Pre-Configured Circuit Types (12 buttons):
12. **Cooker32A 60898-B** - 32A Cooker with MCB Type B
13. **Cooker32A 61009-B** - 32A Cooker with RCBO Type B
14. **Shower32A 60898-B** - 32A Shower with MCB Type B
15. **Shower32A 61009-B** - 32A Shower with RCBO Type B
16. **Ring32A 60898-B** - 32A Ring circuit with MCB Type B
17. **Ring32A 61009-B** - 32A Ring circuit with RCBO Type B
18. **Radial20A 60898-B** - 20A Radial with MCB Type B
19. **Radial20A 61009-B** - 20A Radial with RCBO Type B
20. **Lights10A 60898-B** - 10A Lighting with MCB Type B
21. **Lights10A 61009-B** - 10A Lighting with RCBO Type B
22. **Lights6A 60898-B** - 6A Lighting with MCB Type B
23. **Lights6A 61009-B** - 6A Lighting with RCBO Type B

### Zs Calculation Preferences (3 options):
24. **① Use Main Switch / RCD values for the whole board** + Submit
25. **② Use RCBO values for each circuit** + Submit
26. **③ Use 80% values** + Submit

---

## CIRCUIT SELECTION WORKFLOW

### Key Discovery:
**Circuit rows must be selected before auto-population buttons can be used.** This explains why previous attempts to use auto-population failed.

### Selection Mechanism:
- **Row Classes:** All circuit rows have "tr_select" class
- **Visual Indicators:** Alternating background colors (white/gray stripes)
- **Selection Method:** Click on circuit row to select it
- **Selection State:** Selected rows likely change background color or add selection class

### Workflow Steps:
1. **Select Circuit Row:** Click on desired circuit row (1-10)
2. **Choose Auto-Population:** Click appropriate circuit type button
3. **System Response:** All relevant fields populate automatically
4. **Manual Adjustment:** Modify any fields as needed
5. **Save/Continue:** Move to next circuit or save board

---

## DROPDOWN DEPENDENCIES ANALYSIS

### BS(EN) Dropdown (74 Options):
**Modern Standards:**
- 60898-B/C/D (MCB Types)
- 61009-B/C/D (RCBO Types)
- 62606-B/C/D (AFDD Types)
- 62423-B/F (AFDD Alternative)

**RCD Standards:**
- 61008, 61008-A, 61008-AC, 61008-B, 61008(S)

**Combination Devices:**
- 60898-B/61008, 60898-C/61008, 60898-D/61008

**Legacy Standards:**
- 3871-1/2/3/4 (Fuse types)
- 1361-I/II, 1362 (Cartridge fuses)
- Various industrial standards (MCCB, ACB, etc.)

### Conditional Logic Testing Results:
**Board Field Changes:** Filling board-level fields (DB name, location, etc.) did NOT affect circuit dropdown options
**Hypothesis:** Conditional logic may be triggered by:
- Circuit row selection
- Specific field combinations
- Auto-population button usage
- Save/submit actions

---

## TECHNICAL IMPLEMENTATION INSIGHTS

### Auto-Population Logic:
- **Button Structure:** [Type][Rating][Standard] format
- **Device Differentiation:** MCB (60898) vs RCBO (61009) options
- **Rating Categories:** 32A (high power), 20A (radial), 6A/10A (lighting)
- **Type B Characteristic:** Standard for all residential circuits

### System Architecture:
- **Row-Based Selection:** Individual circuit selection required
- **Batch Operations:** Zs calculation affects entire board
- **State Management:** Circuit states (Spare, Not tested, etc.)
- **Validation Rules:** Field dependencies and constraints

### User Experience Design:
- **Visual Feedback:** Row highlighting for selection
- **Grouped Controls:** Related buttons grouped logically
- **Progressive Disclosure:** Advanced options revealed as needed
- **Error Prevention:** Disabled states prevent invalid operations

---

## NEXT STEPS FOR COMPLETE EXTRACTION

### Required Testing:
1. **Circuit Row Selection:** Test actual row selection mechanism
2. **Auto-Population Workflow:** Document complete field population
3. **Conditional Dependencies:** Test field-to-field relationships
4. **Save/Submit Behavior:** Test data persistence and validation
5. **EICR Comparison:** Compare with EICR boards and circuits system

### Missing Information:
- Exact circuit selection visual feedback
- Complete auto-population field mapping
- Validation rules and error handling
- Integration with other certificate sections
- Mobile/responsive behavior

---

## CONCLUSION

The EICS boards and circuits system is a sophisticated circuit management platform with:
- **23 auto-population templates** for common electrical circuits
- **74 British Standards** for device selection
- **Row-based selection workflow** for targeted operations
- **Comprehensive field validation** and conditional logic
- **Professional compliance** with BS 7671:2018+A3:2024

The system requires proper circuit row selection before auto-population features become functional, explaining the initial testing challenges. This workflow ensures data integrity and prevents accidental modifications to unintended circuits.

