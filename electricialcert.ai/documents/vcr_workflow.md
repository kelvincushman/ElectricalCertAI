# Visual Condition Report (EVCR) BS 7671:2018 Workflow Extraction

This document outlines the fields and workflow for creating a Visual Condition Report (EVCR) based on the Electraform website.

## Initial Creation Step

URL: `https://admin.electraform.co.uk/home/add-certificate?productid=1`

*   **Certificate / report no:** (Required, Text Input, e.g., "test-vcr")
*   **Job no:** (Optional, Text Input)
*   **Work notifiable?:** (Dropdown, Default: NO)
*   **Certificate / Report type:** (Required, Dropdown, Selected: "Visual Condition Report (EVCR) BS 7671:2018")
*   **Company:** (Dropdown, Pre-filled)
*   **Client name:** (Required, Dropdown/Search - populated from Clients tab)
*   **Installation address:** (Required, Dropdown/Search - populated from Installations tab)
*   **Inspection engineer:** (Dropdown, Pre-filled from Admin)
*   **Assign to engineer (Optional):** (Dropdown)
*   **Created by:** (Read-only, Pre-filled)
*   **Create Button:** (Submits initial details)
*   **Clear form Button:** (Clears the form)

After clicking "Create", a confirmation page appears with an "Open Report" button.

## EVCR Interface Tabs

URL: `https://certificate.electraform.co.uk/evcr/details?guid=...`

### Tab 1: Installation details

#### DETAILS OF THE CLIENT / PERSON ORDERING THE REPORT
*   **Client name:** (Read-only, Pre-filled)
*   **Address:** (Text Input, Pre-filled)
*   **Town:** (Text Input, Pre-filled)
*   **County:** (Text Input, Pre-filled)
*   **Postcode:** (Text Input, Pre-filled)
*   **Telephone:** (Text Input, Pre-filled)
*   **Mobile:** (Text Input, Pre-filled)
*   **Email:** (Text Input, Pre-filled)
*   **+ Add New client Button**

#### REASONS FOR PRODUCING THIS REPORT
*   **Reasons for producing this Visual Condition Report:** (Text Input)
*   **Date inspection carried out:** (Date Input, DD/MM/YYYY)

#### DETAILS OF THE INSTALLATION WHICH IS THE SUBJECT OF THIS INSPECTION
*   **Occupier name:** (Text Input, Pre-filled)
*   **Address:** (Read-only, Pre-filled)
*   **Town:** (Text Input, Pre-filled)
*   **County:** (Text Input, Pre-filled)
*   **Postcode:** (Text Input, Pre-filled)
*   **Telephone:** (Text Input, Pre-filled)
*   **+ Add New installation Button**
*   **Estimated age of installation:** (Text Input + "Years" label)
*   **Previous inspection date known:** (Checkbox: Unknown)
*   **Date of previous inspection:** (Date Input, DD/MM/YYYY)
*   **Previous EICR / EIC no:** (Text Input)
*   **Installation records available:** (Radio Buttons: Yes, No (Regulation 651.1))
*   **Records held by:** (Text Input)
*   **Formal EICR has been carried out in past 5 years:** (Radio Buttons: Yes, No)
*   **Previous EICR remedial action has been addressed:** (Radio Buttons: Yes, No)

#### EXTENT AND LIMITATIONS OF INSPECTION AND TESTING
*   **Extent of the electrical installation covered by this report:** (Dropdown: Select Some Options)
*   (Text Area for additional text, appears after selecting from dropdown)
*   **ADD MORE TEXT Button**



*   **Agreed & Operational limitations including the reasons (See Regulation 653.2):**
    *   (Table with columns: Number, Type, Limitation description)
    *   **+ Button** (Adds a new row to the table)
*   **Agreed with:** (Text Input)

#### DECLARATION
*   **Overall assessment of the installation in terms of its suitability for continued use:** (Dropdown: Satisfactory, Unsatisfactory, -)

#### Inspected and tested by
*   **Name:** (Dropdown, Pre-filled: Kelvin Cushman)
*   **Position:** (Text Input, Pre-filled: QS)
*   **Signature:** (Image Display - likely pre-filled/uploaded elsewhere)
*   **Date:** (Date Input, DD/MM/YYYY)

#### Report authorised for issue by
*   **Name:** (Dropdown, Pre-filled: Kelvin Cushman)
*   **Position:** (Text Input, Pre-filled: QS)
*   **Signature:** (Image Display - likely pre-filled/uploaded elsewhere)
*   **Date:** (Date Input, DD/MM/YYYY)

#### NEXT INSPECTION
*   **I, recommend that this installation is further inspected and tested no later than:** (Text Input + Date Input DD/MM/YYYY)
*   **OR**
*   **I, recommend that this installation is further inspected and tested in:** (Text Input + "months" label)

#### Send for review
*   **Choose recipient then click REVIEW button:** (Dropdown: Choose a recipient, Company email, Administrator email, Kelvin Cushman)
*   **REVIEW Button**

#### Mark certificate as complete
*   **COMPLETE Button**



### Tab 2: Report observations

URL: `https://certificate.electraform.co.uk/evcr/observations?guid=...`

#### SCHEDULE(S)
*   **Export Button** (XLS)
*   **Order Button**
*   **Checkbox:** `schedule(s) of inspection and`
*   **Checkbox:** `schedule(s) of test results are included in this report`
*   **Choose traffic light preferences:** (Toggle: ON/OFF)

#### OBSERVATIONS AND RECOMMENDATIONS
*   Displays counts for codes: C1 (Danger present), C2 (Potentially dangerous), C3 (Improvement recommended), FI (Further investigation), N/A (Not applicable), N/V (Not verified), X.
*   **Radio Buttons:** `No remedial action is required` OR `The following observations and recommendations have been made`
*   **Observations Table:**
    *   Columns: Item no, Inspection schedule item no, Observations and recommendations, Location, DB / Circuit reference, Remedial action, Code.
    *   **+ Button:** Adds a new observation row.
    *   **Order Button:** (Likely for reordering rows).
    *   Trash icon per row (for deletion).

#### SUMMARY OF THE CONDITION OF THE INSTALLATION
*   **General condition of the installation (in terms of electrical safety):** (Textarea)



### Tab 3: System characteristics

URL: `https://certificate.electraform.co.uk/evcr/system?guid=...`

#### DETAILS OF THE COMPANY
*   **Trading title:** (Dropdown, Pre-filled)
*   **Address:** (Text Input, Pre-filled)
*   **Town:** (Text Input, Pre-filled)
*   **County:** (Text Input, Pre-filled)
*   **Postcode:** (Text Input, Pre-filled)
*   **Telephone no:** (Text Input, Pre-filled)
*   **Mobile number:** (Text Input, Pre-filled)
*   **Enrolment no (if app):** (Text Input, Pre-filled)
*   **Company email:** (Text Input, Pre-filled)
*   **Website:** (Text Input, Pre-filled)
*   (Company Logo Display)

#### SUPPLY CHARACTERISTICS AND EARTHING ARRANGEMENTS
*   **Earthing arrangements:** (Checkboxes: TN-S, TN-C-S, TN-C, TT, IT)
*   **Number and type of live conductors:** (Checkboxes: a.c., d.c., 1-phase(2 wire), 1-phase(3 wire), 2 pole, 2-phase(3 wire), 3 pole, 3-phase(3 wire), 3-phase(4 wire), Other)
*   **Supply Protective Device:**
    *   **BS(EN):** (Dropdown with various standards)
    *   **Type:** (Text Input)
    *   **Short circuit capacity (kA):** (Dropdown with numeric values)
    *   **Rated current (A):** (Dropdown with numeric values)

#### PARTICULARS OF INSTALLATION REFERRED TO IN THIS REPORT
*   **Means of earthing:**
    *   **Distributor's facility:** (Checkbox)
    *   **Earth electrode:** (Checkbox)
*   **Details of installation earth electrode (where applicable):**
    *   **Type: eg rod, tape, etc:** (Dropdown: Rod, Tape, Plate, Mat, etc.)
    *   **Location:** (Text Input)
    *   (Text Area for additional details)
*   **Main switch / switch fuse / circuit breaker / RCD:**
    *   **Type BS(EN):** (Dropdown with various standards)
    *   **Voltage rating (V):** (Dropdown with numeric values)
    *   **No of poles:** (Text Input)
    *   **Rated current - In (A):** (Dropdown with numeric values)
    *   **Conductor material:** (Dropdown: Copper, Aluminium, etc.)
    *   **Fuse device setting (A):** (Text Input)
    *   **Conductor csa (mm2):** (Dropdown with numeric values)
    *   **RCD operating current IΔn (mA):** (Dropdown: 10, 30, 100, etc.)
*   **Earthing conductor:**
    *   **Material:** (Dropdown: Copper, Aluminium, etc.)
    *   **csa (mm2):** (Dropdown with numeric values)
*   **Main protective bonding conductors:**
    *   **Material:** (Dropdown: Copper, Aluminium, etc.)
    *   **csa (mm2):** (Dropdown with numeric values)
*   **Bonding of extraneous conductive parts:**
    *   **Buttons:** Water, Gas, Oil, Structural Steel, Lightning Protection, Other
    *   (Table appears upon clicking buttons with columns: Type, Material, csa (mm2))



### Tab 4: Inspection Schedule

URL: `https://certificate.electraform.co.uk/evcr/inspection-1802?guid=...`

*   This tab presents a detailed checklist based on BS 7671 sections.
*   Each item has a corresponding dropdown menu for selecting an outcome code: Pass, C1, C2, C3, FI, N/V, LIM, N/A, NOTE, X, -.
*   Some items might have additional specific inputs (e.g., Yes/No dropdown for item 1.1).
*   The schedule is divided into numbered sections (e.g., 1.0 EXTERNAL CONDITION OF INTAKE EQUIPMENT, 2.0 PRESENCE OF ADEQUATE ARRANGEMENTS FOR OTHER SOURCES, 3.0 EARTHING / BONDING ARRANGEMENTS, etc.).
*   Each section has sub-items with descriptions.
*   There are edit icons (pencil) next to section headers, possibly for adding custom notes or observations related to that section.

*(Note: Due to the length and repetitive nature of the checklist, only the structure and main sections are documented here. A full extraction would list every single item and its corresponding regulation reference.)*

**Sections observed:**
*   1.0 EXTERNAL CONDITION OF INTAKE EQUIPMENT (VISUAL INSPECTION ONLY)
*   2.0 PRESENCE OF ADEQUATE ARRANGEMENTS FOR OTHER SOURCES SUCH AS MICROGENERATORS
*   3.0 EARTHING / BONDING ARRANGEMENTS
*   (Scrolling required to see further sections)



*   4.0 CONSUMER UNIT(S) / DISTRIBUTION BOARD(S)
*   (Scrolling required to see further sections)



*   5.0 FINAL CIRCUITS
*   (Scrolling required to see further sections)



*   6.0 LOCATION(S) CONTAINING A BATH OR SHOWER
*   7.0 OTHER PART 7 SPECIAL INSTALLATIONS OR LOCATIONS
*   **Inspected by:**
    *   **Name (Capitals):** (Dropdown, pre-filled based on user)
    *   **Signature:** (Image/Placeholder for signature)
    *   **Date:** (Date Input, DD/MM/YYYY)



### Tab 5: Boards and circuits

URL: `.../evcr/test-results?guid=...`

*   **Board Management:**
    *   Buttons: "Add Board", "Edit board", "Copy Board", "Move boards"
    *   "Hide board details" checkbox
    *   **DB selector:** Dropdown (e.g., "DB-1")
*   **Board Details (Applies in every case):**
    *   **DB name:** Text Input (e.g., "DB-1")
    *   **Location:** Text Input
    *   **No of ways:** Number Input (e.g., "0")
    *   **No of phases:** Number Input (e.g., "1")
*   **Board Details (Applies when the board is not connected to the origin):**
    *   **Supplied from:** Text Input
*   **SPD Details:**
    *   Checkboxes: "Type T1", "Type T2", "Type T3"
    *   Checkbox: "SPD Operation status confirmed"
*   **Overcurrent protective device for the supply circuit:**
    *   **BS(EN):** Text Input
    *   **Rating (A):** Text Input
    *   **Voltage Rating (V):** Text Input
*   **Circuits:**
    *   Button: "Click here to add circuits for this board"
*   **Tested by:**
    *   **Tested by (Capitals):** Text Input
    *   **Signature:** Image/Placeholder
    *   **Date:** Date Input (DD/MM/YYYY)



### Tab 6: Images

URL: `.../evcr/images?guid=...`

*   Displays the number of available "Image credits".
*   Requires image credits to upload images.
*   Shows a message "Oh no it looks like you don't have any image credits to use!" if credits are zero.
*   Prompts user to log in to their Electraform account to purchase credits.



### Tab 7: Additional Page

URL: `.../evcr/additional-page?guid=...`

*   Provides a large textarea labeled "Additional information" for free-form text.
*   Includes a "Back to Report" link.

