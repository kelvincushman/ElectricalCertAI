# EICR Edit-Observation Page - Complete Extraction

## Page Overview
- **URL:** https://certificate.electraform.co.uk/eicr/edit-observation?guid=0657c940503d4a3bb1e818498e9f5b25&observationId=0
- **Title:** EICR | Edit Observation
- **Purpose:** Add new observation to EICR certificate
- **Standard:** BS 7671-2018+A3:2024 IET Wiring Regulations

## Page Structure and Elements

### Navigation
- **Back to observations** - Link to return to observations list

### Form Fields and Input Types

#### 1. Choose Inspection Section (Optional) - Dropdown 1
**Input Type:** Select dropdown  
**Label:** "Choose inspection section (optional)"  
**Required:** No (marked as optional)  
**Options:** 26 total options

**Complete Option List:**
1. **Value: ""** - Text: " " (blank/default)
2. **Value: "1"** - Text: "Intake equipment"
3. **Value: "2"** - Text: "Other sources of supply"
4. **Value: "3"** - Text: "Earthing / bonding arrangements"
5. **Value: "4"** - Text: "Consumer units / distribution boards"
6. **Value: "5"** - Text: "Final circuits"
7. **Value: "6"** - Text: "Accessories and wiring"
8. **Value: "7"** - Text: "General observations"
9. **Value: "8"** - Text: "Locations containing a bath or shower"
10. **Value: "9"** - Text: "Medical locations"
11. **Value: "10"** - Text: "Swimming pools"
12. **Value: "11"** - Text: "Rooms containing saunas"
13. **Value: "12"** - Text: "Construction and demolition sites"
14. **Value: "13"** - Text: "Agricultural and horticultural"
15. **Value: "14"** - Text: "Camping/caravan parks"
16. **Value: "15"** - Text: "Marinas"
17. **Value: "16"** - Text: "Exhibition stands"
18. **Value: "17"** - Text: "Solar PV systems"
19. **Value: "18"** - Text: "Outdoor lighting installations"
20. **Value: "19"** - Text: "Mobile/transportable units"
21. **Value: "20"** - Text: "Installations in caravans/motor caravans"
22. **Value: "21"** - Text: "Vehicle charging installations"
23. **Value: "22"** - Text: "Operating and maintenance gangways"
24. **Value: "23"** - Text: "Onshore units for inland navigable vessels"
25. **Value: "24"** - Text: "Amusement parks, fairgrounds"
26. **Value: "25"** - Text: "Floor and ceiling heating systems"
27. **Value: "-"** - Text: "-" (dash/not applicable)

#### 2. Inspection Item Selection - Dropdown 2
**Input Type:** Select dropdown  
**Label:** "Select an Option"  
**Required:** Yes (appears to be required based on interface)  
**Dependency:** Populated based on Dropdown 1 selection  
**Current State:** Empty (no options loaded without first dropdown selection)

#### 3. Observation Details - Large Text Area
**Input Type:** Textarea  
**Label:** "Observation details"  
**Required:** Yes (main content field)  
**Character Limit:** Not specified (appears to be large capacity)  
**Purpose:** Detailed description of the observation/issue found

#### 4. Location - Text Input
**Input Type:** Text input  
**Label:** "Location"  
**Required:** Yes  
**Purpose:** Specify where the observation was made

#### 5. DB / Circuit Reference - Text Input
**Input Type:** Text input  
**Label:** "DB / Circuit Reference"  
**Required:** No (appears optional)  
**Purpose:** Reference to specific distribution board or circuit

#### 6. Inspection Schedule Item - Text Input
**Input Type:** Text input  
**Label:** "Inspection schedule Item"  
**Required:** No (appears optional)  
**Purpose:** Reference to specific inspection schedule item number

#### 7. Observation Code - Dropdown 3
**Input Type:** Select dropdown  
**Label:** "Observation Code"  
**Required:** Yes (critical for classification)  
**Options:** 10 total options

**Complete Code Options:**
1. **Value: ""** - Text: " " (blank/default)
2. **Value: "C1"** - Text: "C1" - Danger present, risk of injury, immediate remedial action required
3. **Value: "C2"** - Text: "C2" - Potentially dangerous - urgent remedial action required
4. **Value: "C3"** - Text: "C3" - Improvement recommended
5. **Value: "FI"** - Text: "FI" - Further investigation without delay
6. **Value: "NOTE"** - Text: "NOTE" - Note/informational
7. **Value: "N/A"** - Text: "N/A" - Not applicable
8. **Value: "N/V"** - Text: "N/V" - Not verified
9. **Value: "X"** - Text: "X" - Help/other
10. **Value: "-"** - Text: "-" - Dash/not specified

#### 8. Add Remedial Action - Dropdown 4
**Input Type:** Select dropdown  
**Label:** "Add remedial action"  
**Required:** No (appears optional)  
**Options:** 3 total options

**Remedial Action Options:**
1. **Value: ""** - Text: " " (blank/default)
2. **Value: "NO"** - Text: "NO" - No remedial action required
3. **Value: "YES"** - Text: "YES" - Remedial action required

### Code Classification System

The page displays a comprehensive classification system for observations:

#### C1 - Critical (Immediate Action)
- **Description:** "Danger present, risk of injury, immediate remedial action required"
- **Color Coding:** Red (highest priority)
- **Action Required:** Immediate remedial action

#### C2 - Urgent (Urgent Action)
- **Description:** "Potentially dangerous - urgent remedial action required"
- **Color Coding:** Orange (high priority)
- **Action Required:** Urgent remedial action

#### C3 - Improvement (Recommended)
- **Description:** "Improvement recommended"
- **Color Coding:** Yellow (medium priority)
- **Action Required:** Improvement recommended

#### FI - Further Investigation
- **Description:** "Further investigation without delay"
- **Color Coding:** Blue (investigation required)
- **Action Required:** Further investigation required

### Suggested Code Feature
- **Feature:** "Suggested code for this observation"
- **Purpose:** System provides intelligent code suggestions based on observation content
- **Implementation:** Appears to analyze observation text and suggest appropriate classification

### Action Buttons

#### Update Observation Button
- **Type:** Submit button
- **Text:** "Update Observation"
- **Color:** Green
- **Icon:** Download/save icon
- **Purpose:** Save the observation to the certificate

## Workflow Sequence

### Standard Observation Entry Process:
1. **Optional:** Select inspection section from Dropdown 1 (26 options)
2. **Conditional:** If step 1 completed, select specific item from Dropdown 2
3. **Required:** Enter detailed observation description in textarea
4. **Required:** Specify location of observation
5. **Optional:** Add DB/Circuit reference
6. **Optional:** Add inspection schedule item reference
7. **Required:** Select observation code (C1, C2, C3, FI, NOTE, N/A, N/V, X, -)
8. **Optional:** Specify if remedial action is required (YES/NO)
9. **Action:** Click "Update Observation" to save

### Dependency Relationships:
- **Dropdown 2 depends on Dropdown 1:** Selecting an inspection section populates specific items
- **Suggested Code depends on Observation Details:** System analyzes text to suggest appropriate code
- **Remedial Action relates to Observation Code:** Higher priority codes typically require remedial action

## Technical Implementation Details

### Form Validation:
- **Required Fields:** Observation details, Location, Observation code
- **Optional Fields:** Inspection section, specific item, DB reference, schedule item, remedial action
- **Dependency Validation:** Second dropdown only populated after first selection

### Data Relationships:
- **Inspection Sections:** 25 predefined electrical system categories plus dash option
- **Observation Codes:** 8 standard codes plus NOTE and dash options
- **Remedial Actions:** Simple YES/NO binary choice

### User Experience Features:
- **Intelligent Suggestions:** System suggests codes based on observation content
- **Color Coding:** Visual classification system for priority levels
- **Comprehensive Coverage:** Covers all electrical installation areas per BS 7671
- **Professional Workflow:** Matches electrical industry inspection standards

## Regulatory Compliance

### BS 7671:2018+A3:2024 Alignment:
- **Inspection Categories:** Match IET Wiring Regulations sections
- **Classification System:** Aligns with electrical safety standards
- **Documentation Requirements:** Meets professional inspection reporting standards
- **Special Locations:** Includes all BS 7671 special location categories

### Professional Standards:
- **C1/C2/C3/FI System:** Industry standard classification
- **Location Specificity:** Enables precise fault location
- **Circuit Referencing:** Links to electrical system documentation
- **Remedial Action Tracking:** Supports follow-up and compliance

## Key Findings for System Replication

### Critical Features:
1. **Comprehensive Dropdown System** - 26 inspection sections with dependent sub-items
2. **Professional Classification** - Industry-standard C1/C2/C3/FI coding system
3. **Intelligent Suggestions** - AI-powered code recommendations
4. **Flexible Input System** - Mix of required and optional fields
5. **Regulatory Compliance** - Full BS 7671 coverage

### Technical Requirements:
1. **Dynamic Dropdown Population** - Second dropdown must populate based on first selection
2. **Text Analysis Engine** - For intelligent code suggestions
3. **Validation System** - Enforce required fields while allowing optional entries
4. **Color Coding System** - Visual priority indication
5. **Professional Reporting** - Generate compliant electrical inspection reports

### Data Structure Implications:
1. **Hierarchical Categories** - Inspection sections with sub-items
2. **Classification Taxonomy** - Standardized observation codes
3. **Location Referencing** - Flexible location description system
4. **Circuit Integration** - Links to electrical system documentation
5. **Action Tracking** - Remedial action requirement system

This comprehensive extraction provides all necessary information for replicating the EICR edit-observation functionality, including all dropdown options, sequences, dependencies, and professional electrical inspection requirements.

