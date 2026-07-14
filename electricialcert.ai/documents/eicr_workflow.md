# Electrical Installation Condition Report (EICR) Workflow Extraction

This document details the workflow and fields observed for creating and completing an Electrical Installation Condition Report (EICR) BS 7671:2018+A3:2024 on the Electraform platform.

## Initial Certificate Creation

**URL:** `https://admin.electraform.co.uk/home/add-certificate?productid=1`

### Certificate Creation Form Fields:
* **Certificate / report no:** (Required, Text Input, e.g., "test-eicr")
* **Job no:** (Optional, Text Input)
* **Work notifiable?** (Toggle, Default: NO)
* **Certificate / Report type:** (Required, Dropdown, Selection: "Electrical Installation Condition Report (EICR) BS 7671:2018+A3:2024")
* **Company:** (Dropdown)
* **Client name:** (Optional at creation, can be added later, Dropdown/Search)
* **Installation address:** (Optional at creation, can be added later, Dropdown/Search)
* **Inspection engineer:** (Dropdown)
* **Assign to engineer:** (Optional, Dropdown)
* **Created by:** (Auto-populated, e.g., "Kelvin Cushman")
* **Action Buttons:** "Create" and "Clear form"

## Certificate Details Page

**URL:** `https://certificate.electraform.co.uk/eicr/details?guid=[certificate-guid]`

### Header Information:
* Certificate standard: "2018+A3:2024"
* Assignment information: "Assigned to: [Engineer Name]"
* Job number: "Job no: [job number]"
* Report number: "REPORT NO: EICR-[certificate number]"
* Title: "ELECTRICAL INSTALLATION CONDITION REPORT"
* Subtitle: "Requirements for electrical installations (BS 7671-2018+A3:2024 IET Wiring Regulations)"

### Navigation Tabs:
1. **Installation details** (Default view)
2. **Report observations**
3. **System characteristics**
4. **Inspection Schedule**
5. **Boards and circuits**
6. **Images**
7. **Additional Page**
8. **Mobile Mode**
9. **Print preview**
10. **Content checker**
11. **Settings**
12. **Refresh**

### Installation Details Tab Content:

#### DETAILS OF THE CLIENT / PERSON ORDERING THE REPORT
* Button: "+ Add New client"
* **Client name:** (Text field/Dropdown)
* **Address:** (Text field)
* **Town:** (Text field)
* **County:** (Text field)
* **Postcode:** (Text field)
* **Telephone:** (Text field)
* **Mobile:** (Text field)
* **Email:** (Text field)

#### REASONS FOR PRODUCING THIS REPORT
* **Reasons for producing this report:** (Text field)
* **Date inspection carried out:** (Date field, Format: DD/MM/YYYY)

#### DETAILS OF THE INSTALLATION WHICH IS THE SUBJECT OF THIS REPORT
* **Occupier name:** (Text field)
* Button: "+ Add New installation"
* **Address:** (Text field/Dropdown)
* **Town:** (Text field)
* **County:** (Text field)
* **Postcode:** (Text field)
* **Telephone:** (Text field)
* **Evidence of additions/alterations:** (Radio buttons: Yes/No/Not apparent)
* **If yes, estimated age:** (Number field) Years
* **Estimated age of the installation:** (Number field) Years
* **Date of previous inspection:** (Checkbox: Unknown)
* **Date of previous inspection:** (Date field, Format: DD/MM/YYYY)
* **Description of premises:** (Radio buttons: Residential/Commercial/Industrial/Other)
* **Other:** (Text field, appears when "Other" is selected)
* **Installation records available:** (Radio buttons: Yes/No) (Regulation 621.1)
* **Records held by:** (Text field)
* **Previous report/certificate no:** (Text field)

#### EXTENT AND LIMITATIONS OF INSPECTION AND TESTING
* **Extent of the electrical installation covered by this report:** (Text area with character counter - 250 characters remaining)
* Button: "ADD MORE TEXT"
* Static text disclaimer about inspection limitations
* **Agreed & Operational limitations including the reasons (See Regulation 653.2):** (Text field)
* **Agreed with:** (Text field)
* Table for limitations with columns: Number, Type, Limitation description

#### DECLARATION
* **Overall assessment of the installation in terms of its suitability for continued use:** (Dropdown)
* **Inspected and tested by:**
  * **Name:** (Text field)
  * **Position:** (Text field)
  * **Signature:** (Signature field/upload)
  * **Date:** (Date field)
* **Report authorised for issue by:**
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

### Additional Tabs (Based on Navigation)

#### Report Observations Tab
* Fields for recording observations and recommendations
* Classification of observations (Code C1, C2, C3, etc.)
* Observation details and locations

#### System Characteristics Tab
* Supply characteristics
* Earthing arrangements
* Circuit details
* Protection methods

#### Inspection Schedule Tab
* Detailed checklist of items to be inspected
* Compliance status for each item
* Comments fields

#### Boards and Circuits Tab
* Distribution board details
* Circuit information
* Test results for each circuit

#### Images Tab
* Image upload functionality
* Image credits system
* Image management

#### Additional Page Tab
* Text area for additional information about the installation

#### Settings Tab
* Certificate number and color settings
* Job number settings
* Navigation bar display options

## Workflow Process
1. Create new certificate with basic information
2. Complete client and installation details
3. Document inspection reasons and extent
4. Record system characteristics
5. Complete inspection schedule
6. Document distribution boards and circuits
7. Add observations and recommendations
8. Upload relevant images
9. Add any additional information
10. Review and finalize certificate
11. Mark as complete or send for review

This extraction captures the structure, fields, and workflow of the EICR certificate as implemented in the Electraform system.
