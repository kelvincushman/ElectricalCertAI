# Electrical Installation Certificate (Short) (EICS) Workflow Extraction

This document details the workflow and fields observed for creating and completing an Electrical Installation Certificate (Short) (EICS) BS 7671:2018+A3:2024 on the Electraform platform.

## Initial Certificate Creation

**URL:** `https://admin.electraform.co.uk/home/add-certificate?productid=1`

### Certificate Creation Form Fields:
* **Certificate / report no:** (Required, Text Input, e.g., "test-eics")
* **Job no:** (Optional, Text Input)
* **Work notifiable?** (Toggle, Default: NO)
* **Certificate / Report type:** (Required, Dropdown, Selection: "Electrical Installation Certificate (Short) (EICS) BS 7671:2018+A3:2024")
* **Company:** (Dropdown)
* **Client name:** (Optional at creation, can be added later, Dropdown/Search)
* **Installation address:** (Optional at creation, can be added later, Dropdown/Search)
* **Inspection engineer:** (Dropdown)
* **Assign to engineer:** (Optional, Dropdown)
* **Created by:** (Auto-populated, e.g., "Kelvin Cushman")
* **Action Buttons:** "Create" and "Clear form"

## Certificate Details Page

**URL:** `https://certificate.electraform.co.uk/eics/details?guid=[certificate-guid]`

### Header Information:
* Certificate standard: "2018+A3:2024"
* Assignment information: "Assigned to: [Engineer Name]"
* Certificate number: "CERT NO: EICS-[certificate number]"
* Title: "ELECTRICAL INSTALLATION CERTIFICATE (SHORT)"
* Subtitle: "Requirements for electrical installations (BS 7671 IET Wiring Regulations)"

### Navigation Tabs:
1. **Installation details** (Default view)
2. **System characteristics**
3. **Boards and Circuits**
4. **Images**
5. **Additional Page**
6. **Mobile Mode**
7. **Print preview**
8. **Content checker**
9. **Settings**
10. **Refresh**

### Installation Details Tab Content:

#### DETAILS OF THE CLIENT
* Button: "+ Add New client"
* **Client name:** (Text field/Dropdown)
* **Client Address:** (Multiple text fields)
  * Address line
  * Town
  * County
  * Postcode
  * Telephone
  * Mobile
  * Email

#### DETAILS OF THE INSTALLATION
* Button: "+ Add New installation"
* **Installation Address:** (Text field/Dropdown)
* **Occupier and Address details:** (Multiple text fields)
  * Occupier name
  * Address line
  * Town
  * County
  * Postcode
  * Telephone

#### EXTENT OF INSTALLATION COVERED BY THIS CERTIFICATE
* **Extent of the electrical installation covered by this certificate:** (Text area with character counter - 1000 characters remaining)
* Button: "ADD MORE TEXT"
* **Description of premises:** (Radio buttons: Residential/Commercial/Industrial/Other)
* **Other:** (Text field, appears when "Other" is selected)
* **Installation is:** (Radio buttons: New/An addition to an existing installation/An alteration to an existing installation)

#### FOR THE DESIGN, CONSTRUCTION AND INSPECTION AND TESTING
* **Trading title:** (Dropdown)
* **Address:** (Text field)
* **Town:** (Text field)
* **County:** (Text field)
* **Postcode:** (Text field)
* **Telephone no:** (Text field)
* **Mobile number:** (Text field)
* **Enrolment no (if app):** (Text field)
* **Company email:** (Text field)
* **Website:** (Text field)
* **Details of departures and exceptions from BS7671:** (Text area with character counter - 500 characters remaining)
* Checkbox: "Risk assessment included"
* **COMMENTS ON EXISTING INSTALLATION:** (Text area with character counter - 1000 characters remaining)

#### DECLARATION
* **Inspected and tested by:**
  * **Name:** (Text field)
  * **Position:** (Text field)
  * **Signature:** (Signature field/upload)
  * **Date:** (Date field)
* **Certificate authorised for issue by:**
  * **Name:** (Text field)
  * **Position:** (Text field)
  * **Signature:** (Signature field/upload)
  * **Date:** (Date field)

#### NEXT INSPECTION
* Note: "Please note only **one** of these date / time periods will show on the final printed / PDF version of this certificate"
* Option 1: "I, recommend that this installation is further inspected and tested no later than" (Date field)
* Option 2: "I, recommend that this installation is further inspected and tested in" (Text/Number field)

#### Completion Controls
* Dropdown: "Choose recipient then click REVIEW button"
* Button: "Send for review" (REVIEW)
* Button: "Mark certificate as complete" (COMPLETE)

### System Characteristics Tab Content:

#### SUPPLY CHARACTERISTICS AND EARTHING ARRANGEMENTS
* **Earthing arrangements:** (Radio buttons: TN-S/TN-C-S/TN-C/TT/IT)
* **Number and type of live conductors:** (Multiple checkboxes)
  * a.c./d.c.
  * 1-phase (2 wire)/1-phase (3 wire)/2 pole
  * 2-phase (3 wire)/3 pole
  * 3-phase (3 wire)/3-phase (4 wire)/Other
* **Nature of supply parameters:**
  * **Nominal voltage - U (V):** (Text field)
  * **Uo (V):** (Text field)
  * **Nominal frequency - f (Hz):** (Text field)
  * **No of supplies:** (Dropdown)
  * **PFC - Ipf:** (Text field) kA
  * **Supply polarity confirmed:** (Checkbox)
  * **Earth loop impedance - Ze:** (Text field) Ω
  * **Maximum demand:** (Text field) A

#### SUPPLY PROTECTIVE DEVICE
* **BS(EN):** (Dropdown)
* **Type:** (Text field)
* **Short circuit capacity (kA):** (Dropdown)
* **Rated current (A):** (Dropdown)

#### PARTICULARS OF INSTALLATION REFERRED TO IN THIS REPORT
* **Means of earthing:** (Radio buttons: Distributor's facility/Earth electrode)
* **Details of installation earth electrode (where applicable):**
  * **Type: eg rod, tape, etc:** (Dropdown)
  * **Location:** (Text field with character counter - 45 characters remaining)
  * **Resistance to earth:** (Text field) Ω
  * **Method of measurement:** (Dropdown)

#### MAIN SWITCH / SWITCH FUSE / CIRCUIT BREAKER / RCD
* **Type BS(EN):** (Dropdown)
* **Voltage rating:** (Dropdown)
* **No of poles:** (Text field)
* **Rated current - In (A):** (Dropdown)
* **Conductor material:** (Dropdown)
* **Fuse device setting:** (Text field)
* **Conductor csa (mm2):** (Dropdown)
* **RCD operating current IΔn (mA):** (Dropdown)
* **RCD time delay (ms):** (Text field)
* **RCD operating time IΔn:** (Text field)

#### EARTHING CONDUCTOR
* **Material:** (Dropdown)
* **Csa (mm2):** (Dropdown)
* **Continuity check:** (Dropdown)

#### MAIN PROTECTIVE BONDING CONDUCTORS
* **Material:** (Dropdown)
* **Csa (mm2):** (Dropdown)

#### BONDING OF EXTRANEOUS CONDUCTIVE PARTS
* **Water:** (Dropdown)
* **Gas:** (Dropdown)
* **Oil:** (Dropdown)
* **Steel:** (Dropdown)
* **Lightning:** (Dropdown)
* **Other:** (Dropdown)

* Note: "Bonding locations and measurements can be found on page ADDITIONAL BONDING INFORMATION at the end of this certificate."
* Checkbox: "DO NOT PRINT THIS ADDITIONAL PAGE"

#### LOCATION OF MAIN SWITCH
* (Text field with character counter - 120 characters remaining)

#### SCHEDULE OF INSPECTIONS
* Table with columns: Item No., Description, Outcome
* Pre-populated with standard inspection items (1.0-14.0) covering various aspects of the installation

### Boards and Circuits Tab Content:

#### DB SELECTOR AND DETAILS
* **DB selector:** (Dropdown)
* **DB name:** (Text field)
* **Supplied from:** (Text field)
* **Supply polarity confirmed:** (Checkbox)
* **Location:** (Text field)
* **No of ways:** (Text field)
* **No of phases:** (Text field)
* **Phase sequence confirmed:** (Checkbox)

#### SPD DETAILS
* **Type T1:** (Text field)
* **Type T2:** (Text field)
* **Type T3:** (Text field)
* **SPD Operation status confirmed:** (Checkbox)

#### OVERCURRENT PROTECTIVE DEVICE FOR THE SUPPLY CIRCUIT
* **BS(EN):** (Text field)
* **Rating (A):** (Text field)
* **Voltage Rating (V):** (Text field)

#### MEASUREMENTS AT THIS BOARD
* **Zdb (Ω):** (Text field)
* **Ipf (kA):** (Text field)
* **IΔn (ms):** (Text field)

#### CIRCUITS & TEST RESULTS
* Button: "Add Board"
* Button: "Edit board"
* Button: "Copy Board"
* Button: "Move boards"
* Link: "Click here to add circuits for this board"

#### TEST EQUIPMENT DETAILS
* **Multifunction:** (Text field)
* **Continuity:** (Text field)
* **Insulation resistance:** (Text field)
* **EFLI Tester:** (Text field)
* **RCD tester:** (Text field)

#### TESTING VERIFICATION
* **Tested by (Capitals):** (Text field)
* **Signature:** (Signature field)
* **Date:** (Date field, Format: DD/MM/YYYY)

### Images Tab Content:
* Image upload functionality
* Image credits system
* Message when no image credits are available: "Oh no it looks like you don't have any image credits to use!"

### Additional Page Tab Content:
* **Additional information:** (Text area)
* Note: "Use this page to add additional information about the installation"

### Settings Tab Content (Based on other certificate types):
* Certificate number and color settings
* Job number settings
* Navigation bar display options

## Workflow Process
1. Create new certificate with basic information
2. Complete client and installation details
3. Document extent of installation and premises description
4. Record system characteristics and earthing arrangements
5. Document distribution boards and circuits
6. Add test results for circuits
7. Upload relevant images (if credits available)
8. Add any additional information
9. Review and finalize certificate
10. Mark as complete or send for review

This extraction captures the structure, fields, and workflow of the EICS certificate as implemented in the Electraform system.
