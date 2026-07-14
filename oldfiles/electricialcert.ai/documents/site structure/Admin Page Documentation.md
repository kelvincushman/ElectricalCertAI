# Admin Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/
**Title:** electraform | Admin
**Purpose:** Main dashboard for managing certificates, accessing administrative functions, and navigating the system.

## Navigation Elements

### Top Navigation Bar
- **Help!** - Access to help resources
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Expands to show administrative sub-options:
  - **Company** - Manage company information
  - **Engineers** - Manage engineer accounts and information
  - **Equipment** - Manage equipment inventory
  - **Managers** - Manage manager accounts
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

### Dashboard Tabs
- **Certificates (34)** - View active certificates
- **Templates (1)** - View available templates
- **Archive (8)** - View archived certificates
- **Logbooks (0)** - View logbooks
- **All (43)** - View all items

## Certificate List
The main content area displays a list of certificates with the following information:
- Certificate ID (e.g., EDN-test-edn, EVCR-test-vcr)
- Creation date and time
- Modification date and time
- Inspector name
- Client name
- Installation address
- Status
- Assignment information
- Last modified date

## Action Buttons
Each certificate entry has several action buttons:
- View/Edit
- Duplicate
- Print
- Email
- Delete
- Export to PDF

## Certificate Types Displayed
- EDN (Electrical Danger Notice)
- EVCR (Visual Condition Report)
- SCC (Single Circuit Certificate)
- MW3 (Minor Works - multi item)
- MW (Minor Works)
- EICS (Electrical Installation Certificate)
- EICR (Electrical Installation Condition Report)
- PATFORM (PAT Testing Form)

## Functional Elements
- **New** button - Creates a new certificate
- Search functionality (implied but not visible in screenshot)
- Sorting and filtering options (implied but not visible in screenshot)
- Assignment functionality
- PDF export functionality

## Visual Elements
- Color-coded status indicators
- Certificate type prefixes in IDs
- Organized tabular layout for certificate listing
- Expandable navigation menu for Admin section


---


# Company List Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/admin/company
**Title:** electraform | Company List
**Purpose:** Manage company information and settings for the electrical certificate system.

## Navigation Elements

### Top Navigation Bar
- **Help!** - Access to help resources
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Currently selected, showing administrative sub-options
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Action Buttons
- **New** - Create a new company entry
- **Refresh ↻** - Refresh the company list

### Company Information Display
The page displays company information in a list format with the following details:
- Company name (BIRMINGHAM ELECTRICAL INSTALLATIONS LTD)
- Address (28 Villiars Avenue, Bilston, WV146AU)
- Contact phone (07910192697)
- Contact email (Kelvin@birmingham-electrical.com)
- Default company status
- CPS Enrolment Number (NAPI71225)
- Administrator email (kelvin@birmingham-electrical.com)

### Default Company Selection
- Checkbox to mark a company as the default company
- Only one company can be set as default

## Functional Elements
- Company editing (implied but not visible in screenshot)
- Company creation via New button
- List refresh functionality
- Default company selection

## Visual Elements
- Clean tabular layout for company information
- Highlighted default company
- Action buttons prominently displayed at top
- Consistent navigation with other pages


---


# Installations Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/installation/details
**Title:** electraform | Installations
**Purpose:** View and manage installation locations for electrical certificates.

## Navigation Elements

### Top Navigation Bar
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Currently selected
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Action Buttons
- **New** - Create a new installation entry
- **Refresh ↻** - Refresh the installations list
- Edit buttons (pencil icon) for each installation
- Copy buttons (duplicate icon) for each installation with tooltip "Click to copy this installation"

### Installation Information Display
The page displays installation information in a list format with the following details for each entry:
- Installation address (street, city, postal code)
- Client/tenant name
- Contact information (phone, email)
- Main contact person
- Customer supply number
- Date added
- Date last modified (when applicable)

### Search Functionality
- Search feature mentioned in the header: "Displaying 16 of 16 Installations - use the search feature to find what you are looking for"

## Functional Elements
- Installation editing via edit buttons
- Installation duplication via copy buttons
- Installation creation via New button
- List refresh functionality
- Search functionality (implied but not visible in screenshot)

## Visual Elements
- Clean tabular layout for installation information
- Alternating display format showing both compact and detailed views of each installation
- Action buttons for each installation entry
- Consistent navigation with other pages
- Information hierarchy with address prominently displayed


---


# Certificate Types Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/support/certificate-types
**Title:** electraform | All Certificate types
**Purpose:** Provides a comprehensive catalog of all available certificate types with descriptions and visual previews.

## Navigation Elements

### Top Navigation Bar
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - Currently selected
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Certificate Categories
The page organizes certificates into multiple categories:
- **BS 7671:2018+A2:2022 Electrical** - Standard electrical certificates
- **Fire Alarm - BS 5839-6:2019+A1:2020 (Grade A)** - Fire alarm certificates for Grade A systems
- **Fire Alarm - BS 5839-1:2017** - Fire alarm certificates for other systems
- **Emergency lighting BS5266:2016** - Emergency lighting certificates
- **Smoke alarm CO alarm - domestic premises** - Smoke and CO alarm certificates
- **Highway electrical to BS 7671:2018** - Highway electrical certificates
- **CCTV - all premises** - CCTV installation certificates
- **Lightning Protection System BS EN:62305-3** - Lightning protection certificates
- **PAT Testing** - Portable appliance testing certificates
- **Fire Compliance** - Fire compliance certificates
- **Electric Vehicle Charging Certificate** - EV charging certificates
- **Ventilation** - Ventilation certificates
- **Legionella Risk Assessment** - Legionella certificates
- **Air Conditioning** - Air conditioning certificates

### Certificate Type Listings
Each category contains multiple certificate types with:
- Certificate code (e.g., EICR, EICS, MW)
- Certificate full name
- Brief description of purpose and usage
- Thumbnail previews of certificate pages
- "Back to top" navigation links

### Visual Elements
- Certificate thumbnails showing sample pages
- Color options notification: "Watermarks are not present on Completed Certificates/Reports and a variety of colours can be chosen"
- Organized hierarchical layout with clear category headings
- Preview images of certificate formats

## Detailed Certificate Types
The page provides detailed information for over 60 different certificate types, including:

1. **Electrical Certificates**:
   - Condition Report (EICR)
   - Installation certificate - short (EICS)
   - Installation certificate - multi signature (EICM)
   - Minor Works certificate (MW)
   - Minor Works multi-item certificate (MW3)
   - Single circuit certificate (SCC)
   - Danger Notification (EDN)
   - Isolation certificate (ISOL)
   - Earthing - Bonding certificate (BOND)
   - Various inspection certificates

2. **Fire Alarm Certificates** for different grades and standards

3. **Emergency Lighting Certificates** for various installation sizes

4. **Specialized Certificates** for smoke alarms, highway electrical, CCTV, lightning protection, PAT testing, EV charging, ventilation, legionella, and air conditioning

## Functional Elements
- Certificate preview functionality
- Category navigation
- "Back to top" quick navigation
- Visual preview of certificate formats and layouts

## Purpose
This page serves as a comprehensive reference catalog for all certificate types available in the system, helping users understand which certificate to use for specific situations and providing visual previews of the certificate formats.


---


# Settings Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/settings/
**Title:** electraform | Settings
**Purpose:** Configure system-wide and user-specific settings for the Electraform platform.

## Navigation Elements

### Top Navigation Bar
- **Help!** - Access to help resources
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Currently selected
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Action Buttons
- **Back to home screen** - Returns to the main dashboard
- Multiple setting-specific toggle buttons for various configuration options

### Settings Categories

#### Certificate Appearance Settings
- **Electrical Certificate Colour settings** - Change the color scheme for certificates
- **Include front cover** - Toggle option to include front covers on certificates
- **Front cover Satisfactory** - Option to display a green "Satisfactory" box on certificate front covers

#### Certificate Content Settings
- **Exclude engineer name from circuit charts** - Option to hide engineer names from public-facing charts
- **Additional circuit options** - Configure extra options for circuits including:
  - RCD type options
  - R1+Rn test result
  - RCD ramp test result

#### Certificate Management Settings
- **Certificate preference list** - Create a custom list of frequently used certificate types
- **Certificate Review Email address** - Configure who receives certificate review notifications

#### PAT Testing Settings
- **PAT appliance re-test periods** - Set retest durations for different appliance categories:
  - IT appliances
  - Portable appliances
  - Stationary appliances
  - Moveable appliances
  - Handheld appliances
  - Fixed appliances

#### Other Settings
- **Inspection schedule auto-update** - Allow observation selections to automatically update inspection schedules

### Certificate Type Selection
- Comprehensive list of all available certificate types with checkboxes to include in custom preference list
- Option to apply settings to different user types:
  - Admin only
  - Admin and engineers
  - Engineers only
- "Use standard list" option to reset to default certificate list

## Functional Elements
- Color scheme preview and selection
- Certificate type filtering and customization
- Email notification configuration
- Toggle switches for various display and content options
- Appliance category retest period configuration

## Visual Elements
- Color scheme preview
- Organized sections with clear headings
- Toggle buttons for binary options
- Checkbox lists for multi-select options
- Radio buttons for mutually exclusive options


---


# Support Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/support/
**Title:** electraform | Support
**Purpose:** Provide access to help resources, tutorials, and support options for Electraform users.

## Navigation Elements

### Top Navigation Bar
- **Help!** - Access to help resources
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Currently selected, showing support sub-options
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Support Sub-Navigation
- **What's new?** - Information about recent updates and new features
- **Site forms** - Access to downloadable forms
- **Tutorial videos** - Access to instructional videos
- **FAQ** - Frequently asked questions
- **Certificate status** - Check certificate status
- **Content checker** - Tool to verify certificate content
- **Contact Us** - Contact information for support
- **Cookie policy** - Information about cookie usage

### Action Buttons
- **Back to home screen** - Returns to the main dashboard

### Support Content
The main content area displays support resources and options based on the selected sub-navigation item.

## Functional Elements
- Sub-navigation for different support resources
- Access to tutorial videos and documentation
- FAQ section for common questions
- Certificate status checking functionality
- Content checker tool for certificate validation
- Contact information for direct support

## Visual Elements
- Organized sub-navigation menu
- Consistent layout with other pages
- Clear categorization of support resources
- Action buttons for navigation


---


# What's New Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/support/whats-new
**Title:** electraform | New stuff from electraform
**Purpose:** Provides information about recent updates, new features, and improvements to the Electraform platform.

## Navigation Elements

### Top Navigation Bar
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Parent section for this page
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Content Structure
- Chronologically ordered updates with newest at the top
- Each update includes:
  - Date of update
  - Type of update (New feature, Improvement, New certificate, etc.)
  - Detailed description of the update
  - Screenshots or visual examples where applicable
  - Numbered lists of features or changes

### Recent Updates Featured
1. **BS7671 2018+A2:2022 Update** (September 29, 2021)
   - Updates to all relevant certificates and reports
   - Changes to inspection schedules, coding, and RCD testing

2. **Emergency Lighting Logbook** (September 29, 2021)
   - New product for emergency lighting management
   - Features for tracking luminaires, key switches, and maintenance history

3. **Copied Certificate Information** (August 3, 2021)
   - New icon to identify copied certificates
   - Hover functionality to see original certificate details

4. **RCD Testing Record** (July 31, 2021)
   - New certificate for recording RCD tests
   - Separate sections for RCDs and RCD sockets

5. **Electric Vehicle Charging Certificate Range** (July 16, 2021)
   - Expanded range of EV charging certificates for different settings
   - Based on Code of Practice for Electric Vehicle Charging Equipment

6. **USB Socket Testing Record** (June 23, 2021)
   - New form for recording USB socket outlet port tests
   - Tracking of port locations, ratings, and measurements

7. **Permit to Work - General Use** (June 10, 2021)
   - New form for general work permits
   - Options for time validity, extensions, and risk assessment

8. **Ventilation Test Certificate** (May 28, 2021)
   - For use in domestic premises per Building Regulations
   - Records fan details and extract rates

9. **Upload Image Facility** (May 25, 2021)
   - New feature for uploading images to reports and certificates
   - Option to link images to observations
   - Image credit system

10. **BS 5839-6:2019 Update** (January 29, 2021)
    - Update to BS 5839-6+A1:2020
    - Updates to all related certificates

11. **Custom Certificate List** (January 14, 2021)
    - Feature to create personalized certificate type lists
    - User role-specific settings

12. **Client Email Auto-Update** (December 18, 2020)
    - Automatic status update when emailing certificates to clients

## Functional Elements
- Chronological navigation of updates
- Visual examples with screenshots
- Detailed explanations of new features and changes

## Visual Elements
- Screenshots demonstrating new features
- Update categorization (New feature, Improvement, etc.)
- Date stamps for each update
- Visual examples of certificate layouts and new functionality


---


# Clients Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/client/details
**Title:** electraform | Clients
**Purpose:** View and manage client information and contact details.

## Navigation Elements

### Top Navigation Bar
- **Help!** - Access to help resources
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Currently selected
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Action Buttons
- **New** - Create a new client entry
- **Refresh ↻** - Refresh the client list
- Edit buttons (pencil icon) for each client
- Copy buttons (duplicate icon) for each client

### Client Information Display
The page displays client information in a list format with the following details for each entry:
- Client name
- Address (street, city, postal code)
- Contact information (phone, email when available)
- Primary contact person
- Date added

### Client Entry Format
Each client entry is displayed in two formats:
1. **Compact view** - Shows basic client information in a single line
2. **Expanded view** - Shows detailed client information including contact details

## Functional Elements
- Client creation via New button
- Client editing via edit buttons
- Client duplication via copy buttons
- List refresh functionality
- Implicit search functionality (mentioned in other pages)

## Visual Elements
- Clean tabular layout for client information
- Alternating display format showing both compact and detailed views of each client
- Action buttons for each client entry
- Consistent navigation with other pages
- Information hierarchy with client name and address prominently displayed


---


# My Account / Invoices Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/user/account
**Title:** electraform | My account
**Purpose:** Manage account details, view credit balances, and access invoice history.

## Navigation Elements

### Top Navigation Bar
- **Help!** - Access to help resources
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Purchase additional certificate credits
- **Buy image credits** - Purchase additional image credits

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Currently selected

## Page-Specific Elements

### Account Information Section
- **User Details**
  - Name
  - Email address
  - Contact information (telephone, mobile)
  - Account opening date

- **Company/Address Details**
  - Company name
  - Full address (street, town, county, postcode, country)
  - "Update account details" button for editing information

### Credit Information Section
- **Certificate Credits**
  - Credits purchased
  - Credits available
  - Credits used
  - Certificates hidden

- **Logbooks**
  - Logbooks used
  - Logbook credits used (including additional years)

- **Image Credits**
  - Credits available
  - Credits used
  - Credits purchased

### Order History Section
- **Transaction Table** with columns:
  - Date
  - Transaction ID
  - Credit type
  - Number of credits
  - Total cost
  - View invoice link

- **Invoice Links** for accessing individual transaction invoices

## Functional Elements
- Account details updating functionality
- Invoice viewing and downloading
- Credit usage tracking and monitoring
- Purchase history display

## Visual Elements
- Organized sections with clear headings
- Tabular layout for transaction history
- Action buttons for account management
- Credit status displays
- Invoice access links


---


# Buy Credits Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/purchase/buy-credits
**Title:** electraform | Buy credits
**Purpose:** Allow users to purchase certificate or image credits for use within the system.

## Navigation Elements

### Top Navigation Bar
- **Log-out** - Signs out the current user
- **Buy certificate credits** - Currently selected
- **Buy image credits** - Alternative credit purchase option

### Main Navigation Menu
- **Home** - Returns to the main dashboard
- **Admin** - Access administrative functions
- **Clients** - Access client management
- **Installations** - Access installation management
- **Certificate types** - View and manage certificate types
- **Settings** - Access system settings
- **Support** - Access support resources
- **My account / Invoices** - Access account information and invoices

## Page-Specific Elements

### Credit Purchase Options
- **Certificate Credit Packages** displayed in a grid layout:
  - 10 Credits package
  - 25 Credits package
  - 50 Credits package
  - 100 Credits package

- Each package displays:
  - Number of credits
  - Price per package
  - "Buy now" button

### Visual Elements
- Grid layout for credit package options
- Consistent styling with the rest of the application
- Clear pricing information
- Prominent call-to-action buttons for purchases

## Functional Elements
- Direct purchase functionality via "Buy now" buttons
- Seamless integration with payment processing
- Credit balance updates after successful purchase
- Transaction recording for invoice generation


---


# Login Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/user/login
**Title:** electraform | Log-in
**Purpose:** Authenticate users and provide access to the Electraform platform.

## Navigation Elements

### Top Navigation Bar
- **Sign-up** - Create a new account
- **Log-in** - Currently selected

## Page-Specific Elements

### Authentication Form
- **Enter email address** - Input field for user email
- **Enter password** - Secure input field for password
- **Remember me** - Checkbox to maintain login session
- **Login button** - Submit button to authenticate

### Additional Links
- **Forgot your password** - Password recovery link
- **Create a new electraform account** - Registration link for new users

## Visual Elements
- Clean, focused login interface
- Electraform branding and welcome message
- Minimal distractions to focus on authentication
- Form validation indicators (not visible in current state)

## Functional Elements
- User authentication
- Session management via remember me option
- Password recovery workflow
- New account creation pathway
- Form validation and error handling


---


# Sign-up Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/user/signup
**Title:** electraform | Sign-up
**Purpose:** Allow new users to register for an account on the Electraform platform.

## Navigation Elements

### Top Navigation Bar
- **Sign-up** - Currently selected
- **Log-in** - Navigate to login page for existing users

## Page-Specific Elements

### Registration Form
- **Please enter your email address** - Input field for new user email
- **Submit button** - Button to proceed with registration
- **Company information** - Electraform Ltd company details and registration number

### Visual Elements
- Clean, focused registration interface
- Electraform branding and welcome message
- Minimal design focusing on the email input
- Form validation indicators (not visible in current state)

## Functional Elements
- Email validation
- Registration workflow initiation
- Seamless transition to account setup process
- Form validation and error handling
- Navigation between signup and login pages

## Process Flow
1. User enters email address
2. System validates email format
3. User submits the form
4. System sends verification email or proceeds to next registration step
5. User completes additional registration steps (not visible in current view)


---


# Forgot Password Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/user/forgot-password
**Title:** electraform | Forgot password
**Purpose:** Allow users to reset their password when they cannot remember it.

## Navigation Elements

### Top Navigation Bar
- **Sign-up** - Navigate to account creation page
- **Log-in** - Return to login page

## Page-Specific Elements

### Password Reset Form
- **Please enter your email address** - Input field for account email
- **Send reset email** - Button to submit the password reset request

### Visual Elements
- Clean, focused interface
- Minimal design focusing on the email input
- Consistent styling with other authentication pages
- Form validation indicators (not visible in current state)

## Functional Elements
- Email validation
- Password reset workflow initiation
- Email delivery system for reset instructions
- Form validation and error handling
- Navigation between authentication pages

## Process Flow
1. User enters registered email address
2. System validates email format and existence in database
3. User submits the form via "Send reset email" button
4. System generates password reset token and sends email
5. User receives email with instructions to complete password reset
6. User follows link in email to create new password (not visible in current view)


---


# Update Account Modal Documentation

## Modal Overview
**Purpose:** Allow users to update their account information and contact details.

## Modal Elements

### Form Fields
- **First name** - Input field for user's first name
- **Last name** - Input field for user's last name
- **Company name** - Input field for company name
- **Address** - Input field for street address
- **Town** - Input field for town/city
- **County** - Input field for county/state/province
- **Postcode** - Input field for postal/zip code
- **Telephone number** - Input field for landline telephone
- **Mobile number** - Input field for mobile/cell phone
- **Country** - Dropdown selection for country
- **Main contact** - Input field for primary contact person

### Action Buttons
- **Update account** - Submit button to save changes
- **×** - Close button to dismiss the modal without saving

## Functional Elements
- Form validation for required fields
- Country selection from comprehensive dropdown list
- Modal overlay that focuses attention on the form

## Visual Elements
- Clean form layout with labeled fields
- Consistent styling with the rest of the application
- Modal overlay that dims the background content
- Organized input fields grouped by information type


---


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


---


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


---


# Minor Works Certificate (MW) Workflow Extraction - Electraform

This document details the fields and structure observed during the creation of a Minor Works Certificate (MW) BS 7671:2018+A3:2024 on certificate.electraform.co.uk.

**Certificate Number:** `test-mwc` (Example)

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

URL: `.../mw/details?guid=...`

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

*   **Comments on the existing installation (Reg 644.1.2) - Details of departures and permitted exceptions from BS 7671:2018+A3:2024 for the altered or extended circuit (Regs 120.3, 133.1.3, 133.5):** (Textarea)
*   **Checkbox:** `Risk assessment included.`

*(Note: Scrolling required to see the rest of this tab)*



### CIRCUIT DETAILS & ESSENTIAL TESTS

*   **SPD functionality confirmed:** (Select Dropdown, Options: ` `, `YES`, `NO`, `LIM`, `N/A`, `-`)
*   **Wiring type:** (Input, Text, with help icon)
*   **Reference method:** (Input, Text, with help icon)
*   **Necessary inspections carried out:** (Select Dropdown, Options: ` `, `YES`, `NO`, `LIM`, `N/A`, `-`)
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

### DETAILS OF THE COMPANY
*(Pre-filled from Admin settings)*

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

### DECLARATION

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

### Actions (Likely at bottom of page, not fully visible)

*   **Send for review:** (Button: `REVIEW` + Recipient Dropdown)
*   **Mark certificate as complete:** (Button: `COMPLETE`)

*(End of Tab 1: Installation Details)*



## Tab 2: Images

URL: `.../mw/images?guid=...`

*   **Button:** `Add image`
*   **Table/List:** (Displays uploaded images, likely with options to view/delete)
    *   Image thumbnail
    *   Image name/description
    *   Actions (e.g., Delete)

*(Note: This tab allows users to upload and manage images associated with the certificate. Structure appears identical to EICR/EICS image tabs.)*

*(End of Tab 2: Images)*



## Tab 3: Additional Page

URL: `.../mw/additional-page?guid=...`

*   **Rich Text Editor:** (Likely a large text area with formatting options for adding supplementary notes, diagrams, or information not covered in the standard fields.)
*   **Button:** `Save` (or similar, to save the content of the additional page)

*(Note: This tab provides a free-form area for extra details. Structure appears identical to EICR/EICS additional page tabs.)*

*(End of Tab 3: Additional Page)*



## Other Actions/Buttons

*   **Mobile Mode (Button 4):** Likely toggles a view optimized for smaller screens.
*   **Print preview (Button 5):** Opens a preview of the certificate as it would be printed or saved as a PDF.
*   **Content Checker (Button 6):** Probably runs validation checks on the entered data against BS 7671 requirements or checks for completeness.
*   **Settings (Button 7):** May open a modal or panel with certificate-specific settings (e.g., display options, default values).
*   **Refresh (Button 8):** Reloads the certificate data.

*(End of Minor Works Certificate Workflow Extraction)*



---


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



---


# Single Circuit Certificate (SCC) Workflow Extraction

This document outlines the workflow and fields observed for creating a Single Circuit Certificate (SCC) BS 7671:2018+A3:2024 on the Electraform platform.

## Initial Creation Step

URL: `https://admin.electraform.co.uk/home/add-certificate?productid=1`

Fields:
*   Certificate / report no: * required (Text Input)
*   Job no: (Text Input)
*   Work notifiable? (Dropdown/Button - Default: NO)
*   Certificate / Report type * required (Dropdown - Selected: Single Circuit Certificate (SCC) BS 7671:2018+A3:2024)
*   Company (Dropdown - Pre-filled)
*   Client name * can be added at any time (Dropdown/Search - Pre-filled)
*   Installation address * can be added at any time (Dropdown/Search - Pre-filled)
*   Inspection engineer (Dropdown - Pre-filled)
*   Assign to engineer (Optional) (Dropdown/Checkbox - Pre-filled)
*   Created by (Display Only - Pre-filled)
*   Buttons: Create, Clear form

Action: Clicked 'Create', then 'Open Certificate'.

## Main Certificate Interface

URL: `https://certificate.electraform.co.uk/scc/details?guid=...`

Header Info:
*   Certificate Type: SINGLE CIRCUIT CERTIFICATE
*   Certificate No: SCC-20250504200056
*   Assigned to: Kelvin Cushman

Tabs:
1.  Installation details
2.  System characteristics
3.  Images
4.  Additional Page

Other Buttons/Links:
*   Mobile Mode
*   Print preview
*   Content checker
*   Settings
*   Refresh

### Tab 1: Installation details

URL: `.../scc/details?guid=...`

#### DETAILS OF THE CLIENT
*   Add New client (Button)
*   Client name (Display - Pre-filled: Arjun Bains)
*   Client Address (Text Inputs - Pre-filled: Apt 5, Brindley Point Apartments 20 Sheepcote Street, Birmingham, B16 8AE, 07932548639, arjun@bains.co.uk)

#### DETAILS OF THE INSTALLATION
*   Add New installation (Button)
*   Installation Address (Display - Pre-filled: 38 colonial Rd Bordesley green)
*   Occupier and Address details (Text Inputs - Pre-filled: Khalil Bashir, 38 colonial Rd Bordesley green, Birmingham, WEST MIDLANDS, B9 5NG)

#### DESCRIPTION AND LOCATION OF CIRCUIT - EXTENT OF THE INSTALLATION COVERED BY THIS CERTIFICATE
*   Description of the work covered by this certificate (Textarea)
*   Description of premises (Radio Buttons: Residential, Commercial, Industrial, Other + Text Input for Other)
*   Installation is (Radio Buttons: New, An addition to an existing installation, An alteration to an existing installation)

#### DETAILS OF DEPARTURES AND EXCEPTIONS FROM BS7671
*   Details of departures and exceptions from BS7671 (Regulations 120.3, 133.1.3, 133.5, 411.3.3) (Textarea)
*   Risk assessment included (Checkbox)

#### COMMENTS ON EXISTING INSTALLATION (in the case of an addition or alteration see Regulation 644.1.2)
*   (Textarea)



### Tab 2: System characteristics

URL: `.../scc/system?guid=...`

#### DETAILS OF THE COMPANY
*   Trading title (Dropdown - Pre-filled: BIRMINGHAM ELECTRICAL INSTALLATIONS LTD)
*   Address (Text Input - Pre-filled: 28 Villiars Avenue)
*   Town (Text Input - Pre-filled: Bilston)
*   County (Text Input - Pre-filled: West Midlands)
*   Postcode (Text Input - Pre-filled: WV146AU)
*   Telephone no (Text Input - Pre-filled: 07910192697)
*   Mobile number (Text Input - Pre-filled: 07910192697)
*   Enrolment no (if app) (Text Input - Pre-filled: NAPI71225)
*   Company email (Text Input - Pre-filled: Kelvin@birmingham-electrical.com)
*   Website (Text Input - Pre-filled: www.birmingham-electrical.com)
*   Company Logo (Image Display)

#### SUPPLY CHARACTERISTICS AND EARTHING ARRANGEMENTS
*   Earthing arrangements (Radio Buttons: TN-S, TN-C-S, TN-C, TT, IT)
*   Number and type of live conductors (Checkboxes: a.c., d.c., 1-ph (2 wire), 1-ph (3 wire), 2-ph (3 wire), 3-ph (3 wire), 3-ph (4 wire), Other + Text Input)
*   Nature of supply parameters:
    *   Nominal voltage - U (V) (Text Input)
    *   Uo (V) (Text Input)
    *   Nominal frequency - f (Hz) (Text Input)
    *   No of supplies (Dropdown: 1-6, -)
    *   PFC - Ipf (Text Input + kA label)
    *   Supply polarity confirmed (Dropdown: ✓, ✗, LIM, N/A, -)
    *   Earth loop impedance - Ze (Text Input + Ω label)
    *   Maximum demand (Text Input + A label)
*   Supply Protective Device:
    *   BS(EN) (Dropdown: 1361-I, 1361-II, 88, 88-2, ..., 61009-B (S), etc.)
    *   Type (Text Input)
    *   Short circuit capacity (kA) (Dropdown: 1, 1.5, ..., 22, etc.)
    *   Rated current (A) (Dropdown: 0.16, 0.25, ..., 15, etc.)

#### PARTICULARS OF INSTALLATION REFERRED TO IN THIS REPORT
*   Means of earthing:
    *   Distributor's facility (Checkbox)
    *   Earth electrode (Checkbox)
*   Details of installation earth electrode (where applicable):
    *   Type: eg rod, tape, etc (Dropdown: Rod, Tape, Plate, Mat, Building structure, etc.)
    *   Location (Text Input)
    *   Resistance to earth (Text Input + Ω label)
    *   Method of measurement (Dropdown: 2 wire high current test, 2 wire no trip test, etc.)
*   Main switch / switch fuse / circuit breaker / RCD:
    *   Type BS(EN) (Dropdown: 60947-2, 60947-3, ..., 62305-SPD, etc.)
    *   Voltage rating (Dropdown: 230, 240, ..., 110, -)
    *   No of poles (Text Input)
    *   Rated current - In (A) (Dropdown: 0.16, 0.25, ..., 6300, LIM, UNKNOWN, -)
    *   Fuse device setting (Text Input)
    *   RCD operating current IΔn (mA) (Dropdown: 10, 30, 100, 300, 500, 1...)
*   Earthing conductor:
    *   Material (Dropdown: Copper, Aluminium, Steel, Other, N/A, LIM, Copper/Aluminium, -)
    *   Conductor csa (mm²) (Dropdown: 0.5, 0.75, ..., 1800, SWA, MECH, CON, MICC, LIM, etc.)
*   Main protective bonding conductors:
    *   Material (Dropdown: Copper, Aluminium, Steel, Other, N/A, LIM, Copper/Aluminium, -)
    *   Conductor csa (mm²) (Dropdown: 0.5, 0.75, ..., 1800, SWA, MECH, CON, MICC, LIM, etc.)
*   Bonding of extraneous conductive parts:
    *   Water (Checkbox)
    *   Gas (Checkbox)
    *   Oil (Checkbox)
    *   Structural Steel (Checkbox)
    *   Lightning Protection (Checkbox)
    *   Other (Checkbox + Text Input)



### Tab 3: Images

URL: `.../scc/images?guid=...`

*   Displays image credits available.
*   Shows a message if no image credits are available, prompting the user to purchase more.
*   (Presumably allows image uploads if credits are available - functionality not tested due to lack of credits).



### Tab 4: Additional Page

URL: `.../scc/additional-page?guid=...`

*   Provides a large textarea labeled "Additional information" for free-form text.
*   Includes a "Back to Certificate" link.



---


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



---


# Electrical Danger Notice (EDN) Workflow Extraction

## Certificate Details Page (Initial View)

**URL:** https://certificate.electraform.co.uk/edn/details?guid=c3542dc1ffc740bb8a7dda9bfe4fe2b6

**Header:**
*   Notification No: EDN-test-edn
*   ELECTRICAL DANGER NOTIFICATION
*   Issued in accordance with (BS 7671 IET Wiring Regulations)
*   Assigned to: Kelvin Cushman

**Top Tabs/Buttons:**
*   [1] Installation details (Active Tab)
*   [2] Images (0 Images)
*   [3] Additional Page
*   [4] Print preview
*   [5] Content checker
*   [6] Settings
*   [7] Refresh

**Main Content Area:**

### DETAILS OF THE CLIENT
*   Button: "+ Add New client"
*   Label: [8] Client name
*   Value: [9] Arjun Bains (Link)
*   Label: [10] Client Address
*   Input Fields (presumably address lines, postcode, phone, email based on previous extractions):
    *   [11] Input (Value: Arjun Bains)
    *   [12] Input (Value: Apt 5, Brindley Point Apartments 20 Sheepcote Street)
    *   [13] Input (Value: Birmingham)
    *   [14] Input (Value: B16 8AE)
    *   [15] Input (Value: -)
    *   [16] Input (Value: 07932548639)
    *   [17] Input (Value: arjun@bains.co.uk)
    *   [18] Input (Value: )

### DETAILS OF THE INSTALLATION
*   Button: "+ Add New installation"
*   Label: [19] Installation Address
*   Value: [20] 38 colonial Rd Bordesley green (Link)
*   Label: [21] Occupier and Address details
*   Input Fields (presumably occupier name, address lines, postcode, phone, email):
    *   [22] Input (Value: Khalil Bashir)
    *   [23] Input (Value: 38 colonial Rd Bordesley green)
    *   [24] Input (Value: Birmingham)
    *   [25] Input (Value: WEST MIDLANDS)
    *   [26] Input (Value: B9 5NG)
    *   [27] Input (Value: -)
    *   [28] Input (Value: )
    *   [29] Input (Value: )

### DETAILS OF THE DANGEROUS CONDITION - ACTION TAKEN AND ACTION RECOMMENDED
*   Label: [30] Dangerous condition description
*   Text Area: [31] (1000 characters remaining)
*   Button: [32] ADD MORE TEXT
*   Checkboxes/Labels for Nature of Danger:
    *   [33] Checkbox - Electric shock
    *   [34] Checkbox - Burns from hot surfaces
    *   [35] Checkbox - Mechanical movement of electrically-actuated equipment
    *   [36] Checkbox - Arcing or burning, excessive pressure and/or toxic gases
    *   [37] Checkbox - Fire
    *   [38] Checkbox - Burns from the passage of electric current
    *   [39] Checkbox - Explosion
    *   [40] Checkbox - Power supply interruptions and/or safety services
*   Label: [41] Immediate action taken
*   Text Area: [42]



*   Label: [11] Further urgent action recommended
*   Text Area: [12] (1000 characters remaining)

### DETAILS OF THE COMPANY
*   Label: [13] Trading title
*   Dropdown: [14] (Selected: BIRMINGHAM ELECTRICAL INSTALLATIONS LTD)
*   Label: [15] Address
*   Input: [16] (Value: 28 Villiars Avenue,)
*   Label: [17] Town
*   Input: [18] (Value: Bilston)
*   Label: [19] County
*   Input: [20] (Value: West Midlands)
*   Label: [21] Postcode
*   Input: [22] (Value: WV146AU)
*   Label: [23] Telephone no
*   Input: [24] (Value: 07910192697)
*   Label: [25] Mobile number
*   Input: [26] (Value: 07910192697)
*   Label: [27] Enrolment no (if app)
*   Input: [28] (Value: NAPI71225)
*   Label: [29] Company email
*   Input: [30] (Value: Kelvin@birmingham-electrical.com)
*   Label: [31] Website
*   Input: [32] (Value: www.birmingham-electrical.com)
*   Image: Birmingham Electrical Logo

### Notification issued by
*   Label: [33] Notification issued by
*   Label: [34] Name
*   Dropdown: [35] (Selected: Kelvin Cushman)
*   Label: [36] Position
*   Input: [37] (Value: QS)
*   Label: [38] Signature
*   Image: (Signature image present)
*   Label: [39] Date
*   Input: [40] (Placeholder: DD/MM/YYYY)

### Received by
*   Label: [41] Received by
*   Label: [42] Name
*   Input: [43]
*   Label: [44] Date
*   Input: [45] (Placeholder: DD/MM/YYYY)
*   Label: [46] No one present
*   Checkbox: [47]
*   Label: [48] Signature
*   Link: [49] Click to sign

### Completion
*   Label: [50] Mark notification as complete
*   Button: [51] COMPLETE

**Bottom Tabs/Buttons (Duplicate of Top):**
*   [52] Installation details
*   [53] Images (0 Images)
*   [54] Additional Page
*   [55] Print preview
*   [56] Content checker
*   [57] Settings
*   [58] Refresh




## Additional Page Tab

**URL:** https://certificate.electraform.co.uk/edn/additional-page?guid=c3542dc1ffc740bb8a7dda9bfe4fe2b6

**Header:**
*   EDN-test-edn
*   2018+A3:2024

**Top Bar:**
*   Link: [1] Back to Notification
*   Text: Use this page to add additional information about the installation

**Main Content:**
*   Label: [2] Additional information
*   Text Area: [3]




## Images Tab

**URL:** https://certificate.electraform.co.uk/edn/images?guid=c3542dc1ffc740bb8a7dda9bfe4fe2b6

**Header:**
*   NOTIFICATION: EDN-test-edn
*   Image credits 0

**Main Content:**
*   Message: "Oh no it looks like you don't have any image credits to use! Log in to your electraform account and purchase image credits"
*   (No specific fields or controls for image upload/management visible without credits)




## Settings Tab

**URL:** https://certificate.electraform.co.uk/edn/settings?guid=c3542dc1ffc740bb8a7dda9bfe4fe2b6

**Header:**
*   Notification settings
*   Notification No: test-edn

**Main Content:**
*   Button/Section: [8] Certificate number and colour settings (Appears expandable/clickable)
*   Button/Section: [9] Add job no (Appears expandable/clickable)
*   Button/Section: [10] Hide navigation bar from bottom of page (Appears expandable/clickable)



---


