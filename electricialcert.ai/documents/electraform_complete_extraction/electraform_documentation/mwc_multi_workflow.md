# Minor Works Certificate - Multi item (MW3) Workflow Extraction - Electraform

This document details the fields and structure observed during the creation of a Minor Works Certificate - Multi item (MW3) BS 7671:2018+A3:2024 on certificate.electraform.co.uk.

**Certificate Number:** `test-mwc-multi` (Example)

## Tabs Overview

1.  Installation Details (Current)
2.  Images
3.  Additional Page
4.  Mobile Mode (Button)
5.  Print preview (Button)
6.  Content Checker (Button)
7.  Settings (Button)
8.  Refresh (Button)

## Tab 1: Installation Details

URL: `.../mw3/details?guid=...`

*(Note: This tab appears almost identical to the standard Minor Works Certificate (MW) Installation Details tab.)*

### DETAILS OF THE CLIENT

*   **Button:** `+ Add New client`
*   **Client name:** (Label, Pre-filled) `Arjun Bains`
*   **Client Address:** (Multiple Input fields, Pre-filled)
    *   `Arjun Bains`
    *   `Apt 5, Brindley Point Apartments 20 Sheepcote Street`
    *   `Birmingham`
    *   (Empty field)
    *   `B16 8AE`
    *   `07932548639`
    *   `arjun@bains.co.uk`

### DETAILS OF THE INSTALLATION

*   **Button:** `+ Add New installation`
*   **Installation Address:** (Label, Pre-filled) `38 colonial Rd Bordesley green`
*   **Occupier and Address details:** (Multiple Input fields, Pre-filled)
    *   `Khalil Bashir`
    *   `38 colonial Rd Bordesley green`
    *   `Birmingham`
    *   `WEST MIDLANDS`
    *   `B9 5NG`
    *   (Empty field)
    *   (Empty field)

### DESCRIPTION OF THE MINOR WORKS

*   **Description of the Minor Works:** (Textarea)
*   **Button:** `ADD MORE TEXT`
*   **System type:** (Checkboxes: `TN-C-S`, `TN-S`, `TN-C`, `TT`, `IT`)
*   **Ze/Zdb (Ω):** (Input, Text)
*   **PFC at DB (kA):** (Input, Text)
*   **Method of protection:** (Select Dropdown, Options: ` `, `ADS`, `Use of Class II equipment`, `Non conducting location`, `Earth free local bonding`, `Electrical separation`, `-`)

### COMMENTS - DEPARTURES AND PERMITTED EXCEPTIONS

*   **Comments on the existing installation (Reg 644.1.2) - Details of departures and permitted exceptions from BS 7671:2018+A3:2024 (18th Edition) for the altered or extended circuit (Regs 120.3, 133.1.3, 133.5):** (Textarea)
*   **Checkbox:** `Risk assessment included.`

*(Note: Scrolling required to see the rest of this tab)*



### BOARD - CIRCUIT DETAILS & ESSENTIAL TESTS

*(Note: This section appears different from the standard MW certificate. It seems designed for multiple circuits/items.)*

*   **SPD functionality confirmed:** (Select Dropdown, Options: ` `, `YES`, `NO`, `LIM`, `N/A`, `-`)
*   **Earthing conductor:** (Select Dropdown, Options: ` `, `YES`, `NO`, `LIM`, `N/A`, `-`)
*   **Bonding conductors:** (Checkboxes: `Water`, `Gas`, `Oil`, `Structural steel`, `Other` + Input Text)

*   **DB Designation:** (Input, Text)
*   **Circuit Details Table:**
    *   Columns: `Cct No`, `Circuit Designation`, `Conductors (Live mm², cpc mm², Dis Time)`, `Overcurrent device (BSEN, Rating A, Fault current)`, `RCD (IΔn mA, Type)`, `Max Zs`, `Ring final impedances (r1 Ω, rn Ω, r2 Ω)`, `At least one column to be completed (R1+R2 Ω, R2 Ω)`, `Insulation resistance (L/L MΩ, L/E MΩ)`, `Polarity`, `RCD (IΔn ms, test button)`, `AFDD (test button)`
    *   Likely dynamic rows added via a button (e.g., `+` or `Add Circuit` - not visible in current view, but implied by table structure).

### TEST INSTRUMENTS
*(Note: Text indicates these depend on the inspection engineer selected)*

*   **Multifunction:** (Input, Text, Pre-filled: `37251`)
*   **Continuity:** (Input, Text)
*   **Insulation resistance:** (Input, Text)
*   **Earth loop impedance:** (Input, Text)
*   **RCD tester:** (Input, Text)

### DECLARATION
*(Identical to standard MW certificate)*

*   **Trading title:** (Select Dropdown, Pre-filled) `BIRMINGHAM ELECTRICAL INSTALLATIONS LTD`
*   **Address:** (Input, Text, Pre-filled) `28 Villiars Avenue,`
*   **Town:** (Input, Text, Pre-filled) `Bilston`
*   **County:** (Input, Text, Pre-filled) `West Midlands`
*   **Postcode:** (Input, Text, Pre-filled) `WV146AU`
*   **Telephone no:** (Input, Text, Pre-filled) `07910192697`
*   **Mobile number:** (Input, Text, Pre-filled) `07910192697`
*   **Enrolment no (if app):** (Input, Text, Pre-filled) `NAPI71225`
*   **Company email:** (Input, Text, Pre-filled) `Kelvin@birmingham-electrical.com`
*   **Website:** (Input, Text, Pre-filled) `www.birmingham-electrical.com`
*   **Company Logo:** (Image Display)

*   **Inspected and tested by:**
    *   **Name:** (Select Dropdown, Pre-filled) `Kelvin Cushman`
    *   **Position:** (Input, Text, Pre-filled) `QS`
    *   **Signature:** (Signature Pad/Image)
    *   **Date:** (Input, Date `DD/MM/YYYY`)
*   **Certificate authorised by:**
    *   **Name:** (Select Dropdown, Options: ` `, `Kelvin Cushman`)
    *   **Position:** (Input, Text)
    *   **Signature:** (Signature Pad/Image)
    *   **Date:** (Input, Date `DD/MM/YYYY`)

### Actions

*   **Send for review:** (Button: `REVIEW` + Recipient Dropdown)
*   **Mark certificate as complete:** (Button: `COMPLETE`)

*(End of Tab 1: Installation Details)*



## Tab 2: Images

URL: `.../mw3/images?guid=...`

*   **Button:** `Add image`
*   **Table/List:** (Displays uploaded images, likely with options to view/delete)
    *   Image thumbnail
    *   Image name/description
    *   Actions (e.g., Delete)

*(Note: This tab allows users to upload and manage images associated with the certificate. Structure appears identical to other certificate image tabs.)*

*(End of Tab 2: Images)*



## Tab 3: Additional Page

URL: `.../mw3/additional-page?guid=...`

*   **Rich Text Editor:** (Likely a large text area with formatting options for adding supplementary notes, diagrams, or information not covered in the standard fields.)
*   **Button:** `Save` (or similar, to save the content of the additional page)

*(Note: This tab provides a free-form area for extra details. Structure appears identical to other certificate additional page tabs.)*

*(End of Tab 3: Additional Page)*



## Other Actions/Buttons

*   **Mobile Mode (Button 4):** Toggles a view optimized for smaller screens.
*   **Print preview (Button 5):** Opens a preview of the certificate as it would be printed or saved as a PDF.
*   **Content Checker (Button 6):** Runs validation checks on the entered data against BS 7671 requirements or checks for completeness.
*   **Settings (Button 7):** Opens a modal or panel with certificate-specific settings.
*   **Refresh (Button 8):** Reloads the certificate data.

*(End of Minor Works Certificate - Multi item (MW3) Workflow Extraction)*

