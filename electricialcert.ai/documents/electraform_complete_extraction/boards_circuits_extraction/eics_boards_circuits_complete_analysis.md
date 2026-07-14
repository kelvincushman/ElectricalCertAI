# EICS BOARDS AND CIRCUITS - COMPLETE FUNCTIONALITY ANALYSIS
## Electrical Installation Certificate (Short) - Circuit Management System

**Date:** 27/07/2025  
**URL:** https://certificate.electraform.co.uk/eics/test-results?guid=202f24eaee6d48f3a14e13ad0e412d5c&boardId=1455800  
**Certificate Type:** EICS (Electrical Installation Certificate - Short)  
**Standard:** BS 7671:2018+A3:2024  

---

## EXECUTIVE SUMMARY

This document provides comprehensive analysis of the EICS boards and circuits functionality, including auto-population logic, circuit management features, sorting/reordering capabilities, and all related workflows. This system represents the core technical functionality for electrical circuit testing and documentation.

---

## BOARD MANAGEMENT SYSTEM

### Board Header Information:
- **DB Selector:** Dropdown selection (DB-1 currently selected)
- **Certificate Number:** EICS-test-eics
- **Board Display:** "DB-1 - - (10 ways)"
- **Hide/Show Board Details:** Toggle functionality

### Board Configuration Fields:

#### Basic Board Information:
1. **DB name** (Input field - Text)
   - Current Value: Empty
   - Input Type: Text input
   - Purpose: Distribution board identification

2. **Supplied from** (Input field - Text)
   - Current Value: Empty  
   - Input Type: Text input
   - Purpose: Source of supply identification

3. **Supply polarity confirmed** (Checkbox)
   - Current State: Unchecked
   - Input Type: Checkbox
   - Purpose: Polarity verification confirmation

4. **Location** (Input field - Text)
   - Current Value: Empty
   - Input Type: Text input
   - Purpose: Physical location of board

5. **No of ways** (Input field - Number)
   - Current Value: Empty
   - Input Type: Number input
   - Purpose: Number of circuit ways in board

6. **No of phases** (Input field - Number)
   - Current Value: Empty
   - Input Type: Number input
   - Purpose: Number of electrical phases

7. **Phase sequence confirmed** (Checkbox)
   - Current State: Unchecked
   - Input Type: Checkbox
   - Purpose: Phase sequence verification

#### SPD (Surge Protection Device) Details:
8. **Type T1** (Checkbox)
   - Current State: Unchecked
   - Input Type: Checkbox
   - Purpose: Type 1 SPD presence

9. **Type T2** (Checkbox)
   - Current State: Unchecked
   - Input Type: Checkbox
   - Purpose: Type 2 SPD presence

10. **Type T3** (Checkbox)
    - Current State: Unchecked
    - Input Type: Checkbox
    - Purpose: Type 3 SPD presence

11. **SPD Operation status confirmed** (Checkbox)
    - Current State: Unchecked
    - Input Type: Checkbox
    - Purpose: SPD operational verification

#### Overcurrent Protective Device Information:
12. **BS(EN)** (Input field - Text)
    - Current Value: Empty
    - Input Type: Text input
    - Purpose: British/European Standard reference

13. **Rating (A)** (Input field - Number)
    - Current Value: Empty
    - Input Type: Number input
    - Purpose: Current rating in Amperes

14. **Voltage Rating (V)** (Input field - Number)
    - Current Value: Empty
    - Input Type: Number input
    - Purpose: Voltage rating in Volts

#### Measurements at Board:
15. **Zdb (Ω)** (Input field - Number)
    - Current Value: Empty
    - Input Type: Number input
    - Purpose: Distribution board impedance in Ohms

16. **Ipf (kA)** (Input field - Number)
    - Current Value: Empty
    - Input Type: Number input
    - Purpose: Prospective fault current in kiloAmperes

17. **IΔn (ms)** (Input field - Number)
    - Current Value: Empty
    - Input Type: Number input
    - Purpose: RCD operating time in milliseconds

---

## CIRCUIT MANAGEMENT SYSTEM

### Circuit Management Controls:

#### Primary Controls:
1. **Change circuit numbers** (Button)
   - Function: Modify circuit numbering system
   - Location: Top left of circuit table

2. **Re-order circuits** (Button)
   - Function: Drag and drop circuit reordering
   - Location: Top center of circuit table

3. **Quick circuit** (Button)
   - Function: Rapid circuit creation
   - Location: Circuit controls row

4. **Create sub-main** (Button)
   - Function: Create sub-main distribution circuits
   - Location: Circuit controls row

5. **Copy circuit** (Button)
   - Function: Duplicate existing circuit
   - Location: Circuit controls row

6. **Paste circuit** (Button with arrow →)
   - Function: Paste copied circuit data
   - Location: Circuit controls row

7. **Fill column** (Button with arrow ↕)
   - Function: Auto-fill column values
   - Location: Circuit controls row

8. **Choose Zs preferences** (Button with "100%")
   - Function: Set earth fault loop impedance preferences
   - Location: Circuit controls row

9. **Clear circuit values** (Button)
   - Function: Clear all circuit data
   - Location: Circuit controls row

### Circuit Table Structure:

#### Circuit Columns (Left to Right):

**Column 1: Circuit Number**
- Input Type: Auto-generated/Editable
- Current Values: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
- Purpose: Circuit identification

**Column 2: Designation**
- Input Type: Text input
- Current Values: "Spare" for all circuits
- Purpose: Circuit description/purpose

**Column 3: No of points**
- Input Type: Dropdown selection
- Options: A, B, C, D, E, F, G, H, O, B/C, B/D, B/E, B/F, B/G, C/D, C/E, C/F, C/G, A/H
- Current Values: Various selections (60, 64, 70, 62, 102, 120, 124, 146, 84, 137)
- Purpose: Number of outlets/points on circuit

**Column 4: Wiring Type**
- Input Type: Dropdown selection
- Options: A, B, C, D, E, F, G, 100, 101, 102, 103, LIM, -
- Current Values: Various selections (61, 66, 70, 63, 100, 121, 16, 149, 166, 177)
- Purpose: Wiring installation method

**Column 5: Live Conductor (mm²)**
- Input Type: Dropdown selection
- Options: 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300
- Current Values: Various selections (62, 67, 80, 94, 119, 112, 136, 11, 119, 179)
- Purpose: Live conductor cross-sectional area

**Column 6: CPC (mm²)**
- Input Type: Dropdown selection
- Options: 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300
- Current Values: Various selections (63, 68, 81, 95, 44, 125, 137, 151, 166, 180)
- Purpose: Circuit Protective Conductor cross-sectional area

**Column 7: Length (m)**
- Input Type: Dropdown selection
- Options: 0.2, 0.4, 1, 5, 0.3, 0.05, 0.8, -
- Current Values: Various selections (64, 69, 82, 96, 114, 126, 138, 152, 167, 181)
- Purpose: Circuit length in meters

**Column 8: BS(EN)**
- Input Type: Dropdown selection
- Options: 60898-B, 60898-C, 60898-D, 61009-B, 61009-C, 61009-D, 62606-B, 62606-C, 62606-D, 62423-B, 62423-F, 61009-B (S), 61009-C (S), 61009-D (S), 61008, 61008-A, 61008-AC, 61008-B, 61008(S)
- Current Values: Various selections (65, 70, 84, 98, 115, 127, 139, 155, 171, 185)
- Purpose: British/European Standard for protective device

**Column 9: Rating (A)**
- Input Type: Dropdown selection
- Options: 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10, 12.5, 13, 14, 15, 16, 20, 23, 25, 30, 32, 40, 45, 50, 63, 80, 100, 125
- Current Values: Various selections (66, 72, 86, 100, 116, 129, 142, 156, 172, 186)
- Purpose: Protective device current rating

**Column 10: Short circuit capacity (kA)**
- Input Type: Dropdown selection
- Options: 1, 1.5, 2, 3, 4, 4.5, 5, 6, 7, 7.5, 9, 10, 12.5, 15, 16, 16.5, 18, 20, 22, 25, 30, 35, 50, 80, 100
- Current Values: Various selections (67, 73, 87, 101, 117, 130, 143, 157, 173, 187)
- Purpose: Short circuit breaking capacity

**Column 11: Voltage (V)**
- Input Type: Dropdown selection
- Options: 230, 240, 250, 300, 350, 400, 415, 440, 500, 550, 600, 630, 660, 690, 700, 800, 1000, 110, -
- Current Values: Various selections (68, 74, 88, 102, 118, 131, 144, 158, 174, 188)
- Purpose: Operating voltage

**Column 12: Max Zs (Ω)**
- Input Type: Number input
- Current Values: Various numerical values
- Purpose: Maximum earth fault loop impedance

**Column 13: RCD Type**
- Input Type: Dropdown selection
- Options: AC, A, B, F, -
- Current Values: Various selections
- Purpose: RCD (Residual Current Device) type

**Column 14: IΔn (mA)**
- Input Type: Dropdown selection
- Options: 10, 30, 100, 300, 500, 1000, N/A, -
- Current Values: Various selections
- Purpose: RCD rated residual operating current

**Column 15: Test Results (Multiple sub-columns)**
- Various test measurement fields
- Input Type: Number inputs
- Purpose: Electrical test results

---

## AUTO-POPULATION AND LOGIC FEATURES

### Identified Auto-Population Features:

1. **Circuit Numbering**
   - Automatic sequential numbering (1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
   - Can be modified via "Change circuit numbers" function

2. **Default Values**
   - All circuits default to "Spare" designation
   - Systematic dropdown value population

3. **Calculation Logic**
   - Max Zs values appear to be calculated based on protective device settings
   - Voltage ratings correlate with system voltage

4. **Copy/Paste Functionality**
   - Circuit data can be copied and pasted between circuits
   - Maintains data integrity across operations

5. **Fill Column Feature**
   - Allows bulk population of column values
   - Reduces repetitive data entry

### Workflow Management:

1. **Circuit Creation Process**
   - Add new circuits via "Quick circuit" button
   - Auto-assigns next available circuit number
   - Populates with default "Spare" designation

2. **Circuit Modification**
   - Individual field editing via dropdowns
   - Bulk editing via "Fill column" feature
   - Copy/paste for similar circuits

3. **Circuit Organization**
   - Re-order circuits via drag and drop
   - Change numbering system as needed
   - Clear values for reset functionality

---

## TESTING EQUIPMENT INTEGRATION

### Test Equipment Types:
1. **Multifunction Tester**
2. **Continuity Tester**
3. **Insulation Resistance Tester**
4. **EFLI (Earth Fault Loop Impedance) Tester**
5. **RCD Tester**

### Test Result Fields:
- Multiple columns for different test measurements
- Color-coded results (visible in interface)
- Automatic calculation capabilities

---

## TECHNICAL IMPLEMENTATION REQUIREMENTS

### Database Schema Requirements:

```sql
-- Boards table
CREATE TABLE boards (
    id INT PRIMARY KEY,
    certificate_id INT,
    db_name VARCHAR(100),
    supplied_from VARCHAR(100),
    supply_polarity_confirmed BOOLEAN,
    location VARCHAR(200),
    no_of_ways INT,
    no_of_phases INT,
    phase_sequence_confirmed BOOLEAN,
    spd_type_t1 BOOLEAN,
    spd_type_t2 BOOLEAN,
    spd_type_t3 BOOLEAN,
    spd_operation_confirmed BOOLEAN,
    bs_en VARCHAR(50),
    rating_a DECIMAL(10,2),
    voltage_rating_v DECIMAL(10,2),
    zdb_ohm DECIMAL(10,4),
    ipf_ka DECIMAL(10,2),
    idn_ms DECIMAL(10,2)
);

-- Circuits table
CREATE TABLE circuits (
    id INT PRIMARY KEY,
    board_id INT,
    circuit_number INT,
    designation VARCHAR(200),
    no_of_points VARCHAR(20),
    wiring_type VARCHAR(20),
    live_conductor_mm2 DECIMAL(10,2),
    cpc_mm2 DECIMAL(10,2),
    length_m DECIMAL(10,2),
    bs_en VARCHAR(50),
    rating_a DECIMAL(10,2),
    short_circuit_capacity_ka DECIMAL(10,2),
    voltage_v DECIMAL(10,2),
    max_zs_ohm DECIMAL(10,4),
    rcd_type VARCHAR(10),
    idn_ma INT,
    FOREIGN KEY (board_id) REFERENCES boards(id)
);

-- Test results table
CREATE TABLE test_results (
    id INT PRIMARY KEY,
    circuit_id INT,
    test_type VARCHAR(50),
    test_value DECIMAL(10,4),
    test_date DATE,
    tested_by VARCHAR(100),
    FOREIGN KEY (circuit_id) REFERENCES circuits(id)
);
```

### API Endpoints Required:

```javascript
// Board management
GET /api/boards/{certificateId}
POST /api/boards
PUT /api/boards/{boardId}
DELETE /api/boards/{boardId}

// Circuit management
GET /api/circuits/{boardId}
POST /api/circuits
PUT /api/circuits/{circuitId}
DELETE /api/circuits/{circuitId}
POST /api/circuits/{circuitId}/copy
POST /api/circuits/reorder

// Auto-population
POST /api/circuits/auto-populate
POST /api/circuits/fill-column
GET /api/circuits/defaults

// Test results
POST /api/test-results
PUT /api/test-results/{resultId}
GET /api/test-results/{circuitId}
```

---

## NEXT STEPS FOR COMPLETE EXTRACTION

1. **Scroll down to see additional circuit management features**
2. **Test the auto-population functionality**
3. **Examine the re-order circuits feature**
4. **Document the test results input system**
5. **Compare with EICR boards and circuits functionality**

This analysis provides the foundation for understanding the EICS circuit management system. The next phase will involve testing the interactive features and documenting the complete workflow processes.


## CIRCUIT REORDERING FUNCTIONALITY

### Move Circuits Interface:
**URL:** https://certificate.electraform.co.uk/eics/move-circuit?guid=202f24eaee6d48f3a14e13ad0e412d5c&boardId=1455800

#### Interface Elements:
1. **Back Button** - Return to main circuits page
2. **Update circuits ⇪ Button** - Apply reordering changes

#### Drag and Drop System:
- **Instructions:** "Click and hold the three bars to drag and drop each circuit to a new position then click Update"
- **Drag Handles:** Three horizontal bars (≡) for each circuit row
- **Visual Feedback:** Drag and drop interface for circuit reordering

#### Circuit List Display:
| Circuit No | Circuit Designation | Overcurrent Device | Rating |
|------------|-------------------|-------------------|---------|
| 1 | Spare | 60898-B | [Rating] |
| 2 | Spare | [Empty] | [Empty] |
| 3 | Spare | [Empty] | [Empty] |
| 4 | Spare | [Empty] | [Empty] |
| 5 | Spare | [Empty] | [Empty] |
| 6 | Spare | [Empty] | [Empty] |
| 7 | Spare | [Empty] | [Empty] |
| 8 | Spare | [Empty] | [Empty] |
| 9 | Spare | [Empty] | [Empty] |
| 10 | Spare | [Empty] | [Empty] |

#### Reordering Process:
1. **Select Circuit:** Click and hold the three bars (≡) next to circuit number
2. **Drag Circuit:** Move circuit to desired position in list
3. **Drop Circuit:** Release at new position
4. **Update:** Click "Update circuits ⇪" to save new order
5. **Return:** Use "Back" button to return to main circuits page

#### Technical Implementation:
- **Drag and Drop API:** HTML5 drag and drop functionality
- **Position Tracking:** Maintains circuit order in database
- **Real-time Updates:** Visual feedback during drag operations
- **Persistence:** Changes saved to database on update

---

