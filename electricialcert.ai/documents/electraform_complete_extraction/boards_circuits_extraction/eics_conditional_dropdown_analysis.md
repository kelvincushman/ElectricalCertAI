# EICS CONDITIONAL DROPDOWN DEPENDENCIES ANALYSIS
## Electrical Installation Certificate (Short) - Dynamic Field Behavior

**Date:** 27/07/2025  
**URL:** https://certificate.electraform.co.uk/eics/test-results?guid=202f24eaee6d48f3a14e13ad0e412d5c&boardId=1455800  
**Certificate Type:** EICS (Electrical Installation Certificate - Short)  
**Standard:** BS 7671:2018+A3:2024  

---

## EXECUTIVE SUMMARY

This document analyzes the conditional dropdown dependencies and auto-population logic in the EICS boards and circuits system. The user has identified that selecting board type and location affects what options appear in the BS (British Standards) column dropdown, indicating sophisticated conditional logic that needs to be captured for system replication.

---

## CONDITIONAL DROPDOWN TESTING METHODOLOGY

### Test Approach:
1. **Baseline Documentation:** Record current dropdown options without any selections
2. **Board Type Testing:** Fill in board type fields and observe changes
3. **Location Testing:** Fill in location fields and observe changes  
4. **Combined Testing:** Test combinations of board type + location
5. **Circuit Dependencies:** Test how board settings affect circuit dropdowns

---

## BASELINE DROPDOWN OPTIONS (No Selections Made)

### Board Level Fields:
- **DB name:** Empty text input
- **Supplied from:** Empty text input  
- **Location:** Empty text input
- **No of ways:** Empty number input
- **No of phases:** Empty number input
- **BS(EN):** Empty text input
- **Rating (A):** Empty number input
- **Voltage Rating (V):** Empty number input

### Circuit Level BS(EN) Dropdown (Current Options):
**Index 57 (Circuit 1 BS Column):**
1. 60898-B
2. 60898-C  
3. 60898-D
4. 61009-B
5. 61009-C
6. 61009-D
7. 62606-B
8. 62606-C
9. 62606-D
10. 62423-B
11. 62423-F
12. 61009-B (S)
13. 61009-C (S)
14. 61009-D (S)
15. 61008
16. 61008-A
17. 61008-AC
18. 61008-B
19. 61008(S)

**Total BS Options Available:** 19 different British Standards

---

## TESTING CONDITIONAL DEPENDENCIES

### Test 1: Board Type Selection Impact
**Hypothesis:** Selecting board type affects available BS standards in circuit dropdowns




### Current Circuit Table State:
**Circuits Found:** 10 circuits (numbered 1-10)
**Current Selections:** All circuits show "Spare" designation
**BS(EN) Dropdown:** Currently shows 19 options (60898-B through 61008(S))

### Test 1: Board Name Impact
**Action:** Fill in DB name field with "Consumer Unit"
**Purpose:** Test if board type affects circuit BS dropdown options



### CRITICAL DISCOVERY: BS(EN) Dropdown Options

**Total BS Dropdowns Found:** 10 (one for each circuit)
**Options per Dropdown:** 74 different British Standards
**Current Board Settings:** DB name = "Consumer Unit", Location = "Kitchen"

### Complete BS(EN) Options List (74 total):
1. 60898-B, 60898-C, 60898-D (MCB Type B, C, D)
2. 61009-B, 61009-C, 61009-D (RCBO Type B, C, D)
3. 62606-B, 62606-C, 62606-D (AFDD Type B, C, D)
4. 62423-B, 62423-F (AFDD Type B, F)
5. 61009-B (S), 61009-C (S), 61009-D (S) (Selective RCBO)
6. 61008, 61008-A, 61008-AC, 61008-B, 61008(S) (RCD Types)
7. 60898-1, 60898-2, 60898-3 (MCB Variants)
8. 60898-B/61008, 60898-C/61008, 60898-D/61008 (MCB+RCD Combinations)
9. 61643-11 SPD, 62305-SPD (Surge Protection Devices)
10. 62606-AFDD, 62606 (Arc Fault Detection Devices)
11. 3871-1, 3871-2, 3871-3, 3871-4 (Fuse Types)
12. 1361-I, 1361-II, 1362 (Cartridge Fuses)
13. 3036, 88, 88-2, 88-3, 88-5, 5419 (Various Fuse Standards)
14. 60947-2, 60947-2(B), 60947-2(C), 60947-2(D) (Circuit Breaker Standards)
15. IEC 60947-4-1, 4752 (Contactor Standards)
16. 60439-3, 61439-3 (Switchgear Standards)
17. 4293, 4293(S) (RCD Standards)
18. 4293/3871 combinations (RCD+Fuse combinations)
19. 61008/3871 combinations (RCD+Fuse combinations)
20. 60947-3 (Switch Standards)
21. MCCB, ACB (Molded Case/Air Circuit Breakers)
22. UNKNOWN, LIM, N/V, - (Special categories)
23. 60269 (Fuse Standards)
24. 60898(B), 60898(C), 60898(D) (Alternative MCB notation)
25. IEC 61643-11, 5486 (Additional standards)

### Test Result: Board Settings Impact
**Observation:** After setting DB name to "Consumer Unit" and Location to "Kitchen", the BS dropdown options remained the same (74 options). This suggests that either:
1. The conditional logic requires additional fields to be filled
2. The conditional logic is triggered by different events
3. The conditional logic affects other dropdowns, not the BS column
4. The system needs a page refresh or save action to trigger changes

### Next Test: Additional Board Fields
**Action Required:** Test filling in more board-level fields to trigger conditional changes:
- No of ways
- No of phases  
- Supply characteristics
- Board-level BS(EN) field


### MAJOR DISCOVERY: AUTO-POPULATION SYSTEM

**Auto-Population Buttons Found:** 29 buttons with predefined circuit configurations

### Pre-Configured Circuit Templates:
1. **Basic States:**
   - Spare
   - Not tested
   - Occupied but not tested
   - Unknown
   - Circuit untraced
   - Way not available

2. **Special Devices:**
   - SPD module
   - AFDD module
   - RCD 30mA 61008
   - RCD 100mA 61008
   - RCD 100mA 61008(S)

3. **Common Circuit Types:**
   - **Cooker32A 60898-B** (32A Cooker circuit with MCB Type B)
   - **Cooker32A 61009-B** (32A Cooker circuit with RCBO Type B)
   - **Shower32A 60898-B** (32A Shower circuit with MCB Type B)
   - **Shower32A 61009-B** (32A Shower circuit with RCBO Type B)
   - **Ring32A 60898-B** (32A Ring circuit with MCB Type B)
   - **Ring32A 61009-B** (32A Ring circuit with RCBO Type B)
   - **Radial20A 60898-B** (20A Radial circuit with MCB Type B)
   - **Radial20A 61009-B** (20A Radial circuit with RCBO Type B)
   - **Lights10A 60898-B** (10A Lighting circuit with MCB Type B)
   - **Lights10A 61009-B** (10A Lighting circuit with RCBO Type B)
   - **Lights6A 60898-B** (6A Lighting circuit with MCB Type B)
   - **Lights6A 61009-B** (6A Lighting circuit with RCBO Type B)

### Zs Preference Options:
4. **Calculation Methods:**
   - ① Use Main Switch / RCD values for the whole board
   - ② Use RCBO values for each circuit
   - ③ Use 80% values

### Auto-Population Test Results:
**Button Tested:** "Cooker32A 60898-B"
**Result:** Button click was registered (console showed: {certificateType: eics, boardId: 100, circuitId: undefined, phaseNo: undefined, designation: Cooker})
**Circuit Changes:** No visible changes detected in the current view

**Possible Reasons for No Visible Changes:**
1. Auto-population may require selecting a specific circuit first
2. Changes may occur in a different part of the interface
3. Page refresh or save action may be required
4. The system may be waiting for additional input

### Technical Implementation Insights:
- **Button Structure:** Each button contains circuit type, rating, and BS standard
- **Naming Convention:** [Type][Rating][Standard] (e.g., Cooker32A 60898-B)
- **Device Types:** MCB (60898) vs RCBO (61009) options for each circuit type
- **Rating Standards:** 32A for high-power (Cooker/Shower), 20A for Radial, 6A/10A for Lighting
- **Protection Types:** Type B characteristic for all standard circuits

### Next Steps Required:
1. Test selecting a specific circuit before clicking auto-population
2. Check if changes appear in different tabs or sections
3. Test the Zs preference calculation buttons
4. Document the complete workflow for circuit auto-population

