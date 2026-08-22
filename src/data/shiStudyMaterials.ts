import { StudyMaterial } from '../types';

export const SHI_STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat_shi_policy_framework',
    title: 'HCoI Institutional Structure, MoMA Governance & Quota Policy (हज धोरण व हज समिती रचना)',
    description: 'Comprehensive analysis of the Haj Committee of India (HCoI), Ministry of Minority Affairs (MoMA) mandate, Bilateral Haj Agreement quota (1,75,025), and 70:30 quota distribution between HCoI and HGOs.',
    exam_id: 'exam_shi',
    subject_id: 'sub_shi_haj_policy',
    topic_id: 'topic_shi_hcoi_moma',
    type: 'notes',
    content_body: `### State Haj Inspector (SHI) Study Notes: Haj Policy & HCoI Framework

#### 1. Statutory & Administrative Framework
* **Haj Committee Act, 2002**: Established the **Haj Committee of India (HCoI)**, headquartered at Haj House, Mumbai.
* **Nodal Ministry**: On **1st October 2016**, the administrative control of Haj affairs in India was transferred from the Ministry of External Affairs (MEA) to the **Ministry of Minority Affairs (MoMA)**.
* **Coordination with CGI Jeddah**: HCoI liaises directly with the **Consulate General of India (CGI), Jeddah** and the Saudi Ministry of Hajj & Umrah for all on-ground logistical, medical, and accommodation arrangements in Makkah, Madinah, Mina, Arafat, and Muzdalifah.

#### 2. Quota Allotment & Distribution Rules
* **Bilateral Haj Agreement Quota**: India is allocated a total national quota of **1,75,025 pilgrims**.
* **Quota Split (70:30 Ratio)**:
  * **70% of total quota** is reserved for the **Haj Committee of India (HCoI)**.
  * **30% of total quota** is distributed to **Haj Group Organizers (HGOs / Private Tour Operators)** who meet strict Saudi licensing standards.
* **State Quota Allotment Formula**: HCoI distributes its 70% quota to respective State/UT Haj Committees proportionally based on their Muslim population census figures.

#### 3. Core HCoI Operational Lifecycle
1. **Action Plan & Policy Release**: MoMA & HCoI announce the annual guidelines and online registration window.
2. **Digital Application Submission**: 100% paperless registration via **hajcommittee.gov.in** or the **Haj Suvidha App** with zero upfront registration fees.
3. **Computerized Qurrah (Digital Lottery)**: Conducted transparently at State Haj Committee headquarters for states where received applications exceed quota.
4. **Health Screening & Mandatory Vaccination**: Meningococcal Meningitis (Quadrivalent ACYW135), Oral Polio Vaccine (OPV), and Seasonal Influenza.
5. **Direct Air Charters**: Managed in coordination with the Ministry of Civil Aviation (MoCA) from designated Embarkation Points (EPs).
`,
    language: 'en',
    is_free: true,
    status: 'published',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mat_shi_cover_companion_rules',
    title: 'Haj Application Rules: Cover Norms, 65+ Seniors & LWM Guidelines (कव्हर रचना, ६५+ व विना मेहरम नियम)',
    description: 'Detailed guide on Cover formation (max 5 adults + 2 infants), 65+ Senior Citizen mandatory companion rules (18-60 age), Ladies Without Mehram (LWM 45+), and passport validity parameters.',
    exam_id: 'exam_shi',
    subject_id: 'sub_shi_categories_companion',
    topic_id: 'topic_shi_senior_companion',
    type: 'notes',
    content_body: `### State Haj Inspector (SHI) Study Notes: Cover Formation & Special Categories

#### 1. Cover Formation Rules (कव्हर नियमावली)
* **Definition of Cover**: A Cover is the primary group registration unit for families/relatives applying together. All members in a Cover share the same fate in the Qurrah (either all selected or none).
* **Maximum Size of Cover**:
  * Up to **5 Adult members**
  * Up to **2 Infants** (children under 2 years of age on return flight date)
* **Head of Cover**: One adult member is designated as the 'Head of Cover' responsible for communications. If the Head of Cover cancels, the group must formally nominate another eligible adult member from within the cover.

#### 2. 65+ Senior Citizens Category & Companion Rules
* **Eligibility**: Pilgrims aged **65 years and above** on the notified cutoff date.
* **Mandatory Companion Rule**:
  * Every 65+ pilgrim **must be accompanied by an eligible companion**.
  * **Companion Age Window**: **18 to 60 years**.
  * **Relationship**: Must be an immediate close relative (spouse, son, daughter, brother, sister, grandson, granddaughter, etc.).
  * **Repeater Relaxation**: An eligible companion who has previously performed Haj can be permitted as a repeater solely to accompany a 65+ senior if no other first-timer relative is available.

#### 3. Ladies Without Mehram (LWM) Guidelines
* **Age Requirement**: Muslim women aged **45 years and above**.
* **Group Protocol**: Can apply in designated female covers (grouped into cohorts of 4 or more women) without a male Mehram.
* **Maslak Declaration**: Applicants must confirm that their respective school of Islamic jurisprudence (Maslak) allows travel in trustworthy female company.
* **Companion for 65+ LWM**: If an LWM applicant is aged 65+, her female companion must be between **45 to 60 years** of age (meeting both LWM and companion criteria).

#### 4. Passport & Document Mandates
* **Passport Type**: Valid **Machine-Readable Indian International Passport**.
* **Validity Horizon**: Must be valid well into the subsequent year (e.g. valid through Jan/Feb 2026 for Haj 2025; Jan/Feb 2027 for Haj 2026) with at least 2 adjacent blank pages.
* **Application Uploads**: Scanned first page (Bio-data) and last page (Address), white-background photograph, and bank passbook/cancelled cheque copy.
`,
    language: 'en',
    is_free: true,
    status: 'published',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mat_shi_suvidha_health',
    title: 'Haj Suvidha App, Digital Services & Saudi Health Protocols (हज सुविधा ॲप व आरोग्य मार्गदर्शक तत्त्वे)',
    description: 'Overview of the digital Haj Suvidha ecosystem, GPS accommodation finding, SOS emergency response, grievance redressal, disqualifying medical conditions, and mandatory Saudi vaccinations.',
    exam_id: 'exam_shi',
    subject_id: 'sub_shi_digital_suvidha',
    topic_id: 'topic_shi_suvidha_app',
    type: 'notes',
    content_body: `### State Haj Inspector (SHI) Study Notes: Digital Suvidha & Health Guidelines

#### 1. Haj Suvidha Mobile Ecosystem
* **Core Functions**:
  * **Real-time Flight Tracking**: Informs pilgrims and family of chartered flight timings, gate numbers, and luggage status.
  * **GPS Building & Tent Navigation**: Pinpoints exact hotel buildings in Makkah (Aziziyah/Central Area), Madinah, and camp locations in Mina and Arafat to prevent pilgrims from getting lost.
  * **24x7 Emergency SOS**: One-touch connection to the Indian Haj Mission Control Room in Jeddah, ambulance services, and local State Haj Inspectors (SHIs).
  * **Grievance Redressal**: Direct lodging of complaints regarding food, sanitation, transport delays, or room amenities with photo attachment and SLA tracking.
  * **Digital Health Card & E-Visa**: Displays verified vaccination records and Saudi e-Haj visa QR code.

#### 2. Medical Eligibility & Disqualifying Conditions
* **Disqualifying Medical Conditions (Strictly Ineligible)**:
  * Terminal cancer and patients undergoing intensive chemotherapy/radiotherapy.
  * Advanced congestive cardiac failure, recent heart attack within 3 months, or unstable angina.
  * End-stage chronic renal failure on frequent hemodialysis (unless explicitly cleared for special mobile dialysis quota).
  * Severe neurological disorders, advanced dementia, or psychiatric conditions requiring constant institutionalization.
  * Active contagious infectious diseases (open pulmonary tuberculosis).
  * High-risk or advanced pregnancy (exceeding 6 months of gestation).
* **Mandatory Vaccinations**:
  * **Meningococcal Meningitis**: Quadrivalent (ACYW135) conjugate vaccine administered within 3 years and at least 10 days before departure.
  * **Oral Polio Vaccine (OPV)**: 1 dose at least 4 weeks prior to departure.
  * **Seasonal Influenza Vaccine**: Quadrivalent influenza shot for tropical strains.
`,
    language: 'en',
    is_free: true,
    status: 'published',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mat_shi_inspector_roles_duties',
    title: 'Duties, Reporting Protocols & Lost Pilgrim Management for SHIs (राज्य हज निरीक्षक कर्तव्ये व कार्यपद्धती)',
    description: 'Complete operational manual for State Haj Inspectors (SHIs) and Khadim-ul-Hujjaj covering 1:150 deputation ratio, airport coordination, hospital assistance, 24x7 Lost & Found handling, and death/burial protocol in KSA.',
    exam_id: 'exam_shi',
    subject_id: 'sub_shi_inspectors_duties',
    topic_id: 'topic_shi_roles_duties',
    type: 'notes',
    content_body: `### State Haj Inspector (SHI) / Khadim-ul-Hujjaj Field Manual

#### 1. Administrative Status & Deputation
* **Benchmark Deputation Ratio**: **1 State Haj Inspector (SHI) / Khadim-ul-Hujjaj for every 150 pilgrims** allocated to the State/UT quota.
* **Command Structure in KSA**:
  * Administratively subordinate to the **Consulate General of India (CGI), Jeddah** (Haj Consul & Regional Coordinators).
  * Functionally coordinates with respective **State/UT Haj Committee Executive Officers (EOs)** via daily situational logs.
* **Core Motto**: *Khidmat-e-Hujjaj* (Selfless service to the guests of Allah), embodying *Sabr* (Patience), empathy, accessibility, and 24x7 readiness.

#### 2. Pre-Departure, Embarkation & Flight Coordination
* **Pre-departure Orientation**: Assisting State Haj Committees during training camps at district and state levels.
* **At Embarkation Points (EPs)**:
  * Verifying pilgrim documents, original passports with visas, and ACYW135 vaccination booklets.
  * Ensuring baggage compliance (2 x 20kg check-in + 7kg hand luggage) and distribution of durable metal wristbands and SIM cards.
  * Assisting elderly, illiterate, and unaccompanied women through security and boarding gates.

#### 3. On-Ground Operations in Makkah, Madinah & Holy Sites
* **Accommodation & Room Allotment**:
  * Ensuring pilgrims are checked into allocated hotel rooms in Aziziyah / Central Area (Makkah) and Markaziah (Madinah).
  * Inspecting electrical fixtures, water supply, air conditioning, and functioning of elevators.
* **Digital Grievance Management**:
  * Escalating building maintenance faults immediately through the **Haj Suvidha Grievance Redressal Module** and CGI Branch Desks.
* **Lost & Found Protocols**:
  * Scanning missing pilgrims' **Metal Wristbands** or **Nusuk QR codes** via the mobile app.
  * Cross-referencing building IDs in the HCoI Central Portal and safely escorting pilgrims back to their rooms.
* **Emergency Medical Support**:
  * Accompanying critically ill pilgrims to Indian Haj Medical Mission clinics or Saudi Tertiary Hospitals (Al Noor, King Faisal, King Abdulaziz).
  * Mobilizing Saudi Red Crescent ambulances (**997**) or Unified Emergency (**911**).
* **Death & Burial Protocol**:
  * Coordinating with CGI Jeddah Death Cell, securing hospital death certificate and police clearance.
  * Obtaining formal consent from Next-of-Kin (NOK) in India, facilitating Janaza prayers at Masjid al-Haram/Masjid an-Nabawi, and dignified burial in holy cemeteries (*Jannat al-Mu'alla* or *Jannat al-Baqi*).
`,
    language: 'en',
    is_free: true,
    status: 'published',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mat_shi_makkah_madinah_mashair',
    title: 'Makkah, Madinah & Masha’er Logistics: Maktabs, Trains & Sacrificial Vouchers (मक्का, मदिना व मशाइर लॉजिस्टिक्स)',
    description: 'Detailed operational breakdown of Maktab allocations, Masha’er core 5 days sequence (Mina, Arafat, Muzdalifah), Haramain Bullet Train, Mashair Metro, IsDB Adahi sacrifice vouchers, and Customs limits.',
    exam_id: 'exam_shi',
    subject_id: 'sub_shi_makkah_madinah',
    topic_id: 'topic_shi_makkah_madinah_logistics',
    type: 'notes',
    content_body: `### State Haj Inspector (SHI) Study Notes: Saudi Ground Logistics & Mashair Protocol

#### 1. Maktab (Tawafa Establishment) System
* **Definition**: Specialized Saudi service companies licensed to manage field logistics, Mina air-conditioned tent complexes, catering, and bus transportation for designated pilgrim cohorts (typically 3,000 to 5,000 pilgrims per Maktab).
* **Mina Camp Zones**: Indian pilgrim tents are grouped into **Traditional Mina Camp** zones and the **Muaisim (Mina Extension)** sector.

#### 2. Sacred Haj Chronology (8th to 12th/13th Dhul Hijjah)
1. **8th Dhul Hijjah (*Yawm at-Tarwiyah*)**: Pilgrims don Ihram and move from Makkah to Mina tents.
2. **9th Dhul Hijjah (*Yawm Arafah*)**:
   * Pilgrims proceed to the Plains of Arafat for **Wuquf** (the core pinnacle of Haj from Zuhr to sunset).
   * After Maghrib sunset, move without praying Maghrib to **Muzdalifah**.
3. **Night of 9th-10th Dhul Hijjah (*Muzdalifah*)**:
   * Combined Maghrib & Isha prayers at Muzdalifah; night under open sky; collection of pebbles for Rami.
4. **10th Dhul Hijjah (*Yawm an-Nahr / Eid al-Adha*)**:
   * Return to Mina; perform *Rami al-Jamarat* (throwing 7 pebbles at Jamarat al-Aqaba).
   * Perform *Qurbani / Hady* (via authorized IsDB Adahi vouchers).
   * Perform *Halq* (shaving) or *Taqseer* (trimming hair), exiting primary Ihram state (*Tahallul al-Asghar*).
   * Proceed to Makkah for *Tawaf al-Ifadah / Ziyarah* and *Sa’i*.
5. **11th, 12th (& optional 13th) Dhul Hijjah (*Ayyam at-Tashreeq*)**:
   * Stay in Mina; pelt all three Jamarat (Ula, Wusta, Aqaba) each afternoon with 7 pebbles each; perform *Tawaf al-Wada* before departure.

#### 3. Modern Transport Infrastructure
* **Haramain High-Speed Railway (HHR)**:
  * 300 km/h electric bullet train linking Makkah, Jeddah Airport (KAIA), KAEC (Rabigh), and Madinah in ~2 hours 20 minutes.
* **Al Mashaaer Al Mugaddassah Metro (Mashair Train)**:
  * Elevated urban metro system connecting 9 stations across Mina (1, 2, 3), Muzdalifah (1, 2, 3), and Arafat (1, 2, 3) using specialized passenger wristbands.

#### 4. Qurbani (Adahi) & Customs Regulations
* **Authorized Qurbani**: Handled exclusively through the **Islamic Development Bank (IsDB) / Adahi Project** coupons to ensure hygiene, sharia compliance, and international food relief charity.
* **Foreign Currency & Customs**:
  * Indian cash permissible: up to **₹25,000 INR**.
  * Saudi Riyal (SAR) forex cash or international Forex Cards per RBI/FEMA norms.
  * **Strictly Prohibited Baggage Items**: Narcotics, alcohol, weapons, khaskhas (poppy seeds), gutkha, and unauthorized commercial foodstuffs.
* **Zamzam Distribution**: 5-litre factory-sealed cans transported by airlines and distributed to pilgrims upon landing at Indian Embarkation airports.
`,
    language: 'en',
    is_free: true,
    status: 'published',
    created_at: new Date().toISOString(),
  },
];

