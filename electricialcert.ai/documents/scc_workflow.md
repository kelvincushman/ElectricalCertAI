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

