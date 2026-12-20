/**
 * Trade guide page content: full data for /trades/:slug-red-seal pages.
 * Add one object per trade that has a live guide. Keeps TradePageTemplate lean.
 */

import { TransWithoutContext } from "react-i18next";

export const TRADE_DATA = {
  "construction-electrician": {
    slug: "construction-electrician",
    name: "Construction Electrician",
    tradeCode: "72200 (309A)",
    apprenticeshipHours: 7200,
    examQuestions: 100,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Plan, install, maintain, and commission electrical systems in residential, commercial, and industrial buildings across Canada.",
    overview:
      "The Construction Electrician Red Seal exam validates your ability to safely plan, install, alter, maintain, and repair electrical systems — from service entrance to branch circuits to complex motor control systems. Holding a Red Seal means your journeyperson certificate is recognized in every province and territory, giving you unrestricted cross-Canada mobility.",
    mwas: [
      {
        id: "A",
        title: "Common Occupational Skills",
        weight: 12,
        items: [
          "Performs safety-related functions",
          "Uses and maintains tools and equipment",
          "Organizes work",
          "Fabricates and installs support components",
          "Commissions and decommissions electrical systems",
          "Communicates and documents",
        ],
      },
      {
        id: "B",
        title: "Generating, Distribution & Service Systems",
        weight: 26,
        items: [
          "Installs consumer/supply services and metering",
          "Installs protection devices",
          "Installs power distribution equipment",
          "Installs power conditioning and UPS systems",
          "Performs bonding, grounding and GFP",
          "Installs power generation and conversion systems",
          "Installs renewable energy systems",
          "Works on high-voltage systems",
          "Installs transformers",
        ],
      },
      {
        id: "C",
        title: "Wiring Systems",
        weight: 34,
        items: [
          "Installs raceways, conductors, cables and enclosures",
          "Installs branch circuitry, devices and lighting",
          "Installs HVAC systems",
          "Installs electric heating systems",
          "Installs exit and emergency lighting",
          "Installs cathodic protection systems",
        ],
      },
      {
        id: "D",
        title: "Motors and Control Systems",
        weight: 18,
        items: [
          "Installs motor starters and controls",
          "Installs drives (VFDs, DC drives)",
          "Installs motors",
          "Installs automated control systems (PLC, SCADA)",
        ],
      },
      {
        id: "E",
        title: "Signalling & Communication Systems",
        weight: 10,
        items: [
          "Installs fire alarm and security systems",
          "Installs VDV, CATV, and communication systems",
          "Installs building automation systems (BAS)",
        ],
      },
    ],
    difficultyRating: 4,
    difficultyNote:
      "The Construction Electrician Red Seal is widely regarded as one of the most technically demanding trades exams in Canada. The five MWAs span dramatically different technical domains — from high-voltage substation grounding to PLC ladder logic to fire alarm Class A wiring — and the heavy calculation component (voltage drop, conduit fill, transformer sizing, motor circuit math) must be solved from memory in under 108 seconds per question.",
    challengePoints: [
      { icon: "🧮", heading: "No formula sheet", body: "All calculations — voltage drop, transformer kVA, motor slip, conduit fill — must be solved from memory under time pressure." },
      { icon: "📚", heading: "Vast CEC scope", body: "Sections 4, 8, 10, 12, 26, and 28 of the Canadian Electrical Code form the backbone of the exam. You need to internalize, not just recognize, the rules." },
      { icon: "🔀", heading: "Five unrelated domains", body: "Fire alarm wiring, VFDs, renewable energy anti-islanding, PLC programming, and HV grounding — all on one 100-question exam." },
      { icon: "⏱", heading: "~90 seconds per question", body: "100 questions in 3 hours. Multi-step calculation questions eat time. Exam stamina and question strategy are as important as knowledge." },
    ],
    sampleQuestions: [
      {
        question: "In a 347/600V three-phase wye system, what is the voltage between any phase conductor and neutral?",
        options: ["208 V", "240 V", "347 V", "600 V"],
        correct: 2,
        explanation: "In a wye system, line-to-neutral voltage = line-to-line voltage ÷ √3. 600 ÷ 1.732 ≈ 347 V. This is the standard industrial voltage used across Canada for 600 V distribution.",
        mwa: "B",
      },
      {
        question: "A circuit supplies a continuous load of 28 A. What is the minimum conductor ampacity required by the CEC?",
        options: ["28 A", "30 A", "35 A", "40 A"],
        correct: 2,
        explanation: "The CEC requires conductors supplying continuous loads (≥ 3 hours) to be rated at 125% of the load: 28 × 1.25 = 35 A. This prevents sustained thermal damage to the insulation.",
        mwa: "C",
      },
      {
        question: "Three #8 AWG conductors (each 43.2 mm² cross-section) are pulled into conduit. What is the minimum required conduit internal area?",
        options: ["130 mm²", "216 mm²", "324 mm²", "432 mm²"],
        correct: 2,
        explanation: "For 3 or more conductors, maximum conduit fill is 40%. Total conductor area = 3 × 43.2 = 129.6 mm². Minimum conduit area = 129.6 ÷ 0.40 = 324 mm².",
        mwa: "C",
      },
      {
        question: "A 4-pole, 60 Hz squirrel-cage induction motor turns at 1,728 RPM at full load. What is the percent slip?",
        options: ["2.0%", "3.5%", "4.0%", "5.0%"],
        correct: 2,
        explanation: "Synchronous speed: Ns = 120 × f ÷ P = 120 × 60 ÷ 4 = 1,800 RPM. Slip = (1,800 − 1,728) ÷ 1,800 × 100% = 4.0%.",
        mwa: "D",
      },
    ],
    studyTips: [
      { icon: "📊", tip: "Weight your time by MWA", body: "MWA C (Wiring Systems) is 34 questions — your single biggest lever. Then MWA B (26 q) and D (18 q). Don't neglect them for A and E." },
      { icon: "🔢", tip: "Drill formulas until automatic", body: "Voltage drop (single and three-phase), transformer kVA, motor slip, conduit fill area — these appear repeatedly. Practice cold, no notes." },
      { icon: "📖", tip: "Master the CEC sections", body: "Internalize Sections 4 (conductors), 8 (load calcs), 10 (grounding), 12 (wiring methods), 26 (equipment), 28 (motors). Understand the why, not just the rule." },
      { icon: "⏲", tip: "Practice timed mock exams", body: "Take at least two full 100-question timed runs before exam day. Flag-and-return is better than getting stuck — a guess scores; a blank never does." },
    ],
    courseSlug: "construction-electrician-309a",
    courseUrl: "/trades/construction-electrician",
    practiceUrl: "/practice-tests/construction-electrician",
  },

  plumber: {
    slug: "plumber",
    name: "Plumber",
    tradeCode: "72300 (306A)",
    apprenticeshipHours: 7200,
    examQuestions: 125,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Install, maintain, and repair sanitary drainage, water distribution, and plumbing systems in buildings across Canada.",
    overview:
      "The Plumber Red Seal exam certifies mastery of drainage, waste and vent systems, water distribution, fixtures, and special piping systems. With a Red Seal, your journeyperson certificate is portable across all provinces and territories — eliminating the need to re-certify when you cross a border.",
    mwas: [
      { id: "A", title: "Common Occupational Skills", weight: 11, items: ["Performs safety-related functions", "Uses and maintains tools", "Organizes work", "Reads blueprints and specifications", "Obtains permits and inspections"] },
      { id: "B", title: "Drainage, Waste and Vent Systems", weight: 24, items: ["Installs sanitary drainage systems", "Installs venting systems", "Installs storm drainage systems", "Installs interceptors and separators"] },
      { id: "C", title: "Water Distribution Systems", weight: 23, items: ["Installs water supply systems", "Installs valves, meters and backflow prevention", "Installs hot water systems", "Installs water treatment equipment"] },
      { id: "D", title: "Fixtures, Appliances and Equipment", weight: 18, items: ["Installs plumbing fixtures", "Installs water heaters and boilers", "Installs pumps and pressure systems"] },
      { id: "E", title: "Piping Systems", weight: 14, items: ["Joins pipe (mechanical, fusion, solder, thread)", "Installs pipe supports and hangers", "Accommodates expansion and contraction"] },
      { id: "F", title: "Special Systems", weight: 10, items: ["Installs medical gas systems", "Installs fire protection piping", "Installs radiant heating systems"] },
    ],
    difficultyRating: 4,
    difficultyNote:
      "With 125 questions and six major work areas, the Plumber Red Seal demands deep knowledge of the National Plumbing Code, hydraulic calculations, and fixture unit sizing — all from memory.",
    challengePoints: [
      { icon: "📐", heading: "NPC table memorization", body: "Fixture unit counts, pipe sizing tables, trap arm lengths — you need these cold, without a reference book." },
      { icon: "🔢", heading: "Hydraulic calculations", body: "Pressure loss, flow velocity, expansion rates for copper vs. plastic — multi-step math under time pressure." },
      { icon: "🌐", heading: "Six work areas", body: "From DWV to medical gas systems — the scope is broader than most other trades." },
      { icon: "⏱", heading: "125 questions in < 4 hours", body: "More questions than almost any other Red Seal trade. Pace and stamina matter." },
    ],
    sampleQuestions: [
      { question: "What is the minimum slope required for a 4-inch horizontal drain pipe per the National Plumbing Code?", options: ["1/16 inch per foot", "1/8 inch per foot", "1/4 inch per foot", "1/2 inch per foot"], correct: 1, explanation: "The NPC requires a minimum slope of 1/8 inch per foot (1%) for 3\" and 4\" drain pipes to maintain self-cleaning velocity.", mwa: "B" },
      { question: "Which trap type is prohibited under the National Plumbing Code?", options: ["P-trap", "Bottle trap", "Running trap", "S-trap"], correct: 3, explanation: "S-traps are prohibited because they self-siphon, destroying the water seal and allowing sewer gases to enter the building.", mwa: "B" },
      { question: "Which backflow preventer offers the absolute highest level of cross-connection protection?", options: ["Vacuum breaker", "Double check valve", "Reduced pressure zone (RPZ) device", "Air gap"], correct: 3, explanation: "An air gap is a complete physical separation of the potable supply from any potential contamination source — no mechanical part can fail. It is the highest protection available.", mwa: "C" },
    ],
    studyTips: [
      { icon: "📊", tip: "DWV + Water = 47% of exam", body: "MWA B (Drainage, Waste & Vent) and MWA C (Water Distribution) together account for nearly half your score. Start here." },
      { icon: "📖", tip: "Memorize NPC tables", body: "Fixture unit values, pipe sizing tables, and trap arm max lengths must be internalized — no reference permitted on exam day." },
      { icon: "🔢", tip: "Practice hydraulic calculations", body: "Pressure loss, expansion rates, flow velocity — know the formulas and solve quickly." },
      { icon: "⏲", tip: "Build stamina for 125 questions", body: "Run at least two full timed practice exams. At 108 seconds per question, fatigue is a real factor." },
    ],
    courseSlug: "plumber-306a",
    courseUrl: "/trades/plumber",
    practiceUrl: "/practice-tests/plumber",
  },

  "automotive-service-technician": {
    slug: "automotive-service-technician",
    name: "Automotive Service Technician",
    tradeCode: "72410 (310S)",
    seoTitle: "Automotive Service Technician Red Seal Exam Guide — 310S Study & Practice",
    seoDescription: "Get exam-ready for the Automotive Service Technician Red Seal exam with 125 questions, detailed study guidance, and practice resources for Trade 310S.",
    seoKeywords: "Automotive Service Technician, 310S, Red Seal exam guide, study guide, practice questions, Ontario trade certification",
    ogImage: "/og-default.png",
    apprenticeshipHours: 7200,
    examQuestions: 125,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Prepare for the Automotive Service Technician certification exam with a focus on engine systems, electrical diagnostics, brakes, suspension, HVAC, and service practices.",
    overview:
      "The Automotive Service Technician certification validates your ability to diagnose, service, and repair modern vehicles across mechanical, electrical, and electronic systems. This guide helps you master the trade-specific exam topics, from OBD diagnostics to braking systems, while building the speed and strategy needed for 125 multiple-choice questions.",
    mwas: [
      { id: "A", title: "Common Occupational Skills", weight: 10, items: ["Applies safety procedures", "Uses tools and test equipment", "Interprets service documents", "Communicates with customers and team members"] },
      { id: "B", title: "Engine Systems", weight: 20, items: ["Diagnoses engine performance", "Services fuel and induction systems", "Inspects ignition and emission systems", "Performs maintenance procedures"] },
      { id: "C", title: "Vehicle Electrical Systems", weight: 15, items: ["Diagnoses charging and starting systems", "Troubleshoots wiring and controls", "Tests sensors and actuators", "Works with multiplexed electronics"] },
      { id: "D", title: "Brakes and Suspension", weight: 15, items: ["Services braking systems", "Inspects suspension components", "Performs wheel alignment principles", "Identifies steering system faults"] },
      { id: "E", title: "Heating, Ventilation & Air Conditioning", weight: 10, items: ["Diagnoses HVAC system issues", "Handles refrigerant safely", "Tests blowers and controls", "Performs cabin comfort service checks"] },
      { id: "F", title: "Diagnosis and Repair", weight: 20, items: ["Uses diagnostic strategies", "Applies fault-finding methodology", "Verifies repairs and road tests", "Resolves intermittent and electronic faults"] },
      { id: "G", title: "Service Practices & Communication", weight: 10, items: ["Documents work clearly", "Follows environmental regulations", "Provides customer service", "Maintains quality standards"] },
    ],
    difficultyRating: 4,
    difficultyNote:
      "The Automotive Service Technician exam combines mechanical, electrical, and electronic systems under time pressure. Mastering fault diagnosis, system integration, and safe service practice is essential for scoring above 70%.",
    challengePoints: [
      { icon: "🔌", heading: "Electronics and diagnostics", body: "Modern vehicles rely heavily on sensors and control modules. You need to understand OBD systems, wiring, and sensor troubleshooting." },
      { icon: "🧰", heading: "Broad mechanical scope", body: "From engine performance to brakes and HVAC, the exam covers many systems. Effective study means connecting the dots across the vehicle." },
      { icon: "🧮", heading: "Problem-solving under pressure", body: "Intermittent faults and diagnostic trees are common. Learn structured fault-finding and avoid guessing." },
      { icon: "⏱", heading: "125 questions in 3h45", body: "Manage your time carefully and practice full-length exams to build confidence and speed." },
    ],
    sampleQuestions: [
      {
        question: "Which instrument is best for verifying the condition of a vehicle battery before a hard start?",
        options: ["Voltmeter", "Hydrometer", "Oscilloscope", "Infrared thermometer"],
        correct: 1,
        explanation: "A hydrometer measures the specific gravity of the battery electrolyte, which directly indicates the battery's state of charge and health. Voltage alone does not reveal the battery's internal condition.",
        mwa: "C",
      },
      {
        question: "A vehicle exhibits rough idle, poor fuel economy, and a persistent misfire code for cylinder 3. Which component should be tested first?",
        options: ["Ignition coil", "O2 sensor", "Mass airflow sensor", "Throttle position sensor"],
        correct: 0,
        explanation: "A single-cylinder misfire code commonly points to an ignition issue such as a faulty coil or spark plug. The ignition coil is the fastest and most likely component to verify first.",
        mwa: "B",
      },
      {
        question: "What is the main purpose of a service technician’s final road test after a repair?",
        options: ["Verify the repair under real conditions", "Confirm the service invoice", "Inspect the vehicle’s cosmetics", "Ensure the battery is fully charged"],
        correct: 0,
        explanation: "The final road test confirms that the repair has resolved the fault under actual driving conditions and that no new issues have appeared. It is the last step in a proper service procedure.",
        mwa: "F",
      },
    ],
    studyTips: [
      { icon: "🔧", tip: "Start with diagnostics", body: "Good diagnostic strategy reduces wasted time. Learn how to isolate faults quickly using symptoms, test data, and service information." },
      { icon: "⚡", tip: "Know electrical fundamentals", body: "Battery, charging, and starting systems appear constantly. Practice voltage, resistance, and current checks with wiring diagrams." },
      { icon: "❄️", tip: "Understand HVAC basics", body: "Refrigerant handling, airflow, and system controls are important for both comfort and safety questions." },
      {
        icon: "📋", tip: "Practice full exam pacing", body: "Run at least one 125-question mock exam. Time management is critical on the Automotive Service Technician exam.",
      },
    ],
    courseSlug: "autoservtech-310s",
    courseUrl: "/trades/autoservtech",
    practiceUrl: "/practice-tests/autoservtech",
  },

  carpenter: {
    slug: "carpenter",
    name: "Carpenter",
    tradeCode: "72310 (403A)",
    apprenticeshipHours: 7200,
    examQuestions: 100,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Construct and repair structural and finish components in residential, commercial, and industrial buildings across Canada.",
    overview:
      "The Carpenter Red Seal exam (403A) certifies your ability to perform layout, concrete work, framing, and interior and exterior finishing. With a Red Seal, your journeyperson certificate is recognized in every province and territory, giving you full mobility to work anywhere in Canada.",
    mwas: [
      { id: "A", title: "Performs Common Occupational Skills", weight: 12, items: ["Safety, tools, work organization", "Temporary access structures", "Site layout and hoarding"] },
      { id: "B", title: "Performs Planning and Layout", weight: 14, items: ["Layout from drawings", "Diagonal check and squaring", "Stud and rafter calculations", "Stair layout"] },
      { id: "C", title: "Performs Concrete Work", weight: 16, items: ["Formwork systems and components", "Lateral pressure and bracing", "Embedded steel and stripping"] },
      { id: "D", title: "Performs Framing", weight: 20, items: ["Floor, wall, and roof framing", "Headers, joists, rafters", "I-joists and trusses"] },
      { id: "E", title: "Performs Exterior Finishing", weight: 14, items: ["Cladding, siding, flashing", "Windows and doors", "Cornice and soffit"] },
      { id: "F", title: "Performs Interior Finishing", weight: 14, items: ["Drywall, flooring, trim", "Stairs and railings", "Demountable walls"] },
      { id: "G", title: "Performs Renovations", weight: 10, items: ["Hazardous materials", "Temporary shoring", "Scribing and joining new to existing"] },
    ],
    difficultyRating: 4,
    difficultyNote:
      "The Carpenter Red Seal covers seven major work activities from safety and layout to concrete, framing, and finishing. Formwork (MWA C) and framing (MWA D) carry the most questions; calculation and code (e.g. NBC stairs) appear throughout.",
    challengePoints: [
      { icon: "📐", heading: "Layout and calculations", body: "Diagonal check, stud count, rafter length, stair rise/run — all from memory under time pressure." },
      { icon: "🪵", heading: "Framing and formwork", body: "MWA D (20%) and MWA C (16%) demand deep knowledge of components, sequencing, and code." },
      { icon: "📋", heading: "Seven MWAs", body: "From safety and PAT certification to interior trim and renovations — broad scope in 100 questions." },
      { icon: "⏱", heading: "3 hours for 100 questions", body: "About 108 seconds per question. Exam strategy and pacing matter as much as knowledge." },
    ],
    sampleQuestions: [
      { question: "When installing floor joists, how should the crown (bow) in the lumber be oriented?", options: ["Crown down", "Crown up", "Crown to the side", "It does not matter"], correct: 1, explanation: "Joists are installed crown-up so that under load the deflection flattens the crown rather than increasing it, reducing bounce and improving floor performance.", mwa: "D" },
      { question: "What is the primary purpose of a bird's mouth cut in a rafter?", options: ["To allow ventilation", "To reduce weight", "To allow the rafter to sit flat on the top plate", "To strengthen the rafter"], correct: 2, explanation: "A bird's mouth consists of a seat cut and plumb cut so the rafter bears properly on the wall plate while maintaining the correct roof slope.", mwa: "D" },
      { question: "According to OHS and best practice, who must perform a field-level risk assessment (FLRA) before a task?", options: ["Only the supervisor", "Only the site safety officer", "The worker(s) performing the task", "The general contractor only"], correct: 2, explanation: "A field-level risk assessment is performed by the workers doing the task, at the point of work, to identify hazards and controls before starting.", mwa: "A" },
    ],
    studyTips: [
      { icon: "📊", tip: "Framing + Concrete = 36%", body: "MWA D (Framing, 20%) and MWA C (Concrete/Formwork, 16%) are your highest-yield areas. Master rafter math and formwork components." },
      { icon: "📐", tip: "Drill layout calculations", body: "Diagonal check, stud count, stair rise/run, and rafter length appear repeatedly. Practice until automatic." },
      { icon: "🛡", tip: "Know safety and PAT rules", body: "LOTO, PPE, ladder/scaffold requirements, and powder-actuated tool certification are tested in MWA A." },
      { icon: "⏲", tip: "Run timed mock exams", body: "Take at least one full 100-question, 3-hour practice exam before test day. Flag and return rather than getting stuck." },
    ],
    courseSlug: "carpenter-403a",
    courseUrl: "/trades/carpenter",
    practiceUrl: "/practice-tests/carpenter",
  },
  hairstylist: {
    slug: "hairstylist",
    name: "Hairstylist",
    tradeCode: "63210 (332A)",
    apprenticeshipHours: 1500,
    examQuestions: 120,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Cut, colour, chemically treat, and style hair while delivering professional client consultations and salon services across Canada.",
    overview:
      "The Hairstylist Red Seal exam (332A) certifies your ability to perform the full range of professional hair services — from precision cuts and chemical texture services to colour correction and salon management. A Red Seal is recognized in every province and territory, giving you the mobility to work anywhere in Canada without re-certifying.",
    mwas: [
      {
        id: "A",
        title: "Common Occupational Skills",
        weight: 12,
        items: [
          "Performs safety-related and hygienic functions",
          "Uses and maintains tools and equipment",
          "Prepares for client services (consultation, analysis)",
          "Uses communication and mentoring techniques",
        ],
      },
      {
        id: "B",
        title: "Hair and Scalp Care",
        weight: 9,
        items: [
          "Analyzes and responds to hair and scalp conditions",
          "Shampoos and conditions hair and scalp",
        ],
      },
      {
        id: "C",
        title: "Cuts Hair",
        weight: 20,
        items: [
          "Cuts diverse hair textures using cutting tools (scissors, clippers, razors)",
          "Cuts facial and nape hair",
        ],
      },
      {
        id: "D",
        title: "Styles Hair",
        weight: 13,
        items: [
          "Prepares and styles wet hair (roller sets, wet wraps, blow-dry)",
          "Styles and finishes dry hair (thermal tools, updos, finishing products)",
        ],
      },
      {
        id: "E",
        title: "Chemical Texture Services",
        weight: 14,
        items: [
          "Chemically waves hair (permanent waving — rod selection, solution application, neutralization)",
          "Chemically relaxes hair (sodium hydroxide, no-lax, thio relaxers)",
        ],
      },
      {
        id: "F",
        title: "Alters Hair Colour",
        weight: 21,
        items: [
          "Colours hair (oxidative colour, semi/demi-permanent, natural colour)",
          "Lightens hair (bleach, high-lift colour, prelightening)",
          "Performs colour correction (colour removal, colour fillers, neutralizing unwanted tones)",
        ],
      },
      {
        id: "G",
        title: "Specialized Services",
        weight: 5,
        items: [
          "Performs services for hair extensions, wigs, and hairpieces",
          "Performs basic services on the face and nape",
        ],
      },
      {
        id: "H",
        title: "Salon Operations",
        weight: 6,
        items: [
          "Performs front desk responsibilities (booking, retail, client records)",
          "Establishes business fundamentals (pricing, inventory, regulations)",
        ],
      },
    ],
    difficultyRating: 3,
    difficultyNote:
      "The Hairstylist Red Seal is broader than many candidates expect. While the practical skills feel familiar from daily work, the exam tests the underlying science — hair structure, chemical reactions, colour theory, and scalp pathology — at a depth that surprises many. MWA F (Colour) alone accounts for 21% of the exam and demands strong knowledge of colour wheel theory, developer volumes, underlying pigment, and correction formulas.",
    challengePoints: [
      { icon: "🧪", heading: "Chemistry, not just technique", body: "Oxidation reactions, pH levels, thio vs. hydroxide chemistry, and the neutralization process — the exam tests why services work, not just how to perform them." },
      { icon: "🎨", heading: "Colour theory depth", body: "With 21% of the exam on colour, you need to know the colour wheel, levels and tones, underlying pigment at each level, and how to formulate corrections — from memory." },
      { icon: "🔬", heading: "Hair and scalp science", body: "The cuticle, cortex, and medulla; porosity and elasticity; scalp conditions (seborrheic dermatitis, alopecia, tinea capitis) — the exam expects clinical-level identification." },
      { icon: "📋", heading: "Eight MWAs to cover", body: "From sanitation protocols to salon business operations, the Hairstylist RSOS covers more distinct domains than most candidates prepare for." },
    ],
    sampleQuestions: [
      {
        question: "A client's hair has been chemically relaxed with a sodium hydroxide (lye) relaxer. Which neutralizing shampoo pH range is most appropriate to use immediately after rinsing?",
        options: ["pH 2.0 – 3.5", "pH 4.5 – 5.5", "pH 6.5 – 7.0", "pH 8.0 – 9.0"],
        correct: 1,
        explanation: "Sodium hydroxide relaxers raise the hair's pH to approximately 12–14 to break disulfide bonds. A neutralizing shampoo with a mildly acidic pH of 4.5–5.5 closes the cuticle, stops the chemical process, and helps restore the hair's natural pH balance (4.5–5.5). Using a shampoo that is too acidic risks over-processing; too alkaline fails to neutralize.",
        mwa: "E",
      },
      {
        question: "A client's natural hair is at level 6 (dark blonde). They want to achieve a level 9 (light blonde) result in one service. What is the minimum volume developer required with a permanent oxidative colour?",
        options: ["10 volume (3%)", "20 volume (6%)", "30 volume (9%)", "40 volume (12%)"],
        correct: 3,
        explanation: "Lifting 3 or more levels in a single service requires 40 volume (12%) developer. 20 volume lifts approximately 1–2 levels; 30 volume lifts 2–3 levels. For a 3-level lift from 6 to 9, 40 volume is the minimum — and prelightening followed by toning may be recommended for optimal results.",
        mwa: "F",
      },
      {
        question: "During a client consultation, you notice circular patches of hair loss with smooth, shiny skin and broken hair shafts at the scalp. Which condition does this most likely indicate?",
        options: ["Alopecia areata", "Tinea capitis (ringworm)", "Traction alopecia", "Androgenetic alopecia"],
        correct: 1,
        explanation: "Tinea capitis is a fungal infection presenting with circular, scaly patches, broken hair shafts ('black dot' pattern), and inflammation. It is contagious and requires medical referral — no chemical or thermal services should be performed. Alopecia areata presents with smooth, coin-shaped bald patches but without broken shafts or scaling.",
        mwa: "B",
      },
      {
        question: "A client wants a permanent wave on hair that tests with low elasticity. What is the most appropriate course of action?",
        options: [
          "Proceed normally — elasticity does not affect perm results",
          "Use a larger rod size only and proceed",
          "Perform a strand test and consider a conditioning treatment before proceeding",
          "Apply the strongest alkaline waving solution available to compensate",
        ],
        correct: 2,
        explanation: "Low elasticity indicates compromised hair structure — the cortex cannot adequately stretch and return. Perming low-elasticity hair without preparation risks breakage during processing. The correct approach is to perform a strand test to assess viability, recommend a conditioning or protein treatment to rebuild strength, and then re-evaluate. Using a stronger solution would worsen damage.",
        mwa: "E",
      },
      {
        question: "Which cutting technique removes bulk and weight from the interior of a section without changing the perimeter length?",
        options: ["Blunt cutting", "Slide cutting", "Point cutting", "Slicing / notching"],
        correct: 3,
        explanation: "Slicing (also called notching) involves inserting the open shears into the interior of a subsection and sliding them down the strand, removing internal bulk while leaving the perimeter length intact. Blunt cutting creates a solid, defined perimeter line. Point cutting removes bulk at the ends. Slide cutting removes bulk while adding movement along the length.",
        mwa: "C",
      },
    ],
    studyTips: [
      { icon: "🎨", tip: "Colour is 21% — make it your priority", body: "MWA F is the largest single section. Master the colour wheel, the 10-level system, underlying pigment at each level, developer volumes, and the formulation logic behind colour correction." },
      { icon: "🧪", tip: "Learn the chemistry, not just the steps", body: "The exam asks why. Know the oxidation reaction in permanent colour, the difference between thio and hydroxide relaxers, pH's role in cuticle opening and closing, and how neutralization stops chemical services." },
      { icon: "✂️", tip: "Cuts + Colour = 41% together", body: "MWA C (Cuts, 20%) and MWA F (Colour, 21%) make up nearly half the exam. Solid knowledge of cutting techniques — elevation, overdirection, sectioning — and colour theory will carry your score." },
      { icon: "🔬", tip: "Study scalp and hair pathology", body: "MWA B includes contraindicated conditions (tinea capitis, psoriasis, impetigo) that require service refusal and referral. Know the visual presentation, cause, and correct action for each." },
      { icon: "📋", tip: "Don't skip Salon Operations", body: "MWA H (Salon Operations, 6%) is often under-studied. Questions on WHMIS, sanitation levels (sterilization, disinfection, sanitization), provincial regulations, and basic business math appear regularly." },
    ],
    courseSlug: "hairstylist-332a",
    courseUrl: "/trades/hairstylist",
    practiceUrl: "/practice-tests/hairstylist",
  },

  "refrigeration-air-conditioning-mechanic": {
    slug: "refrigeration-air-conditioning-mechanic",
    name: "Refrigeration & Air Conditioning Mechanic",
    tradeCode: "72402 (313A)",
    apprenticeshipHours: 9000,
    examQuestions: 125,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Install, commission, and maintain refrigeration and air conditioning systems in residential, commercial, and industrial buildings across Canada.",
    overview:
      "The Refrigeration and Air Conditioning Systems Mechanic (313A) certification validates your ability to plan, install, commission, and maintain HVAC/R systems — from residential split systems to commercial refrigeration and building automation. Skilled Trades Ontario 313A is recognized across the province; combined with Red Seal alignment, strong preparation supports both provincial and interprovincial mobility.",
    mwas: [
      { id: "A", title: "Common Occupational Skills", weight: 8, items: ["Performs safety-related functions", "Uses and maintains tools and equipment", "Organizes work", "Reads drawings and specifications", "Communicates and documents"] },
      { id: "B", title: "Routine Trade Activities", weight: 16, items: ["Performs trade-specific layout and assembly", "Handles refrigerants and materials", "Uses and maintains trade equipment", "Performs routine servicing and diagnostics"] },
      { id: "C", title: "Plans Installation", weight: 13, items: ["Plans system layout from drawings", "Selects equipment and materials", "Coordinates with other trades", "Obtains permits and inspections"] },
      { id: "D", title: "Performs Installation", weight: 21, items: ["Installs refrigeration and AC systems", "Installs ductwork and air distribution", "Installs controls and electrical connections", "Performs startup and basic commissioning"] },
      { id: "E", title: "Performs Commissioning", weight: 17, items: ["Verifies system performance", "Balances air and water systems", "Documents commissioning results", "Hands over to owner"] },
      { id: "F", title: "Performs Maintenance and Service", weight: 25, items: ["Diagnoses faults and performs repairs", "Performs preventive maintenance", "Handles refrigerant recovery and charging", "Optimizes system operation"] },
    ],
    difficultyRating: 4,
    difficultyNote:
      "The 313A exam spans six major work activities from safety and planning to installation, commissioning, and maintenance. MWA F (Maintenance and Service) at 25% and MWA D (Installation) at 21% dominate the exam. Thermodynamics, refrigerant handling, electrical and control systems, and code (CSA B52, B149, CEC) must be applied from memory under time pressure.",
    challengePoints: [
      { icon: "📐", heading: "P-H diagram and thermodynamics", body: "Superheat, subcooling, compression ratio, and system diagnosis require a solid mental model of the pressure-enthalpy diagram and refrigerant cycle." },
      { icon: "📚", heading: "Multiple code references", body: "CSA B52 (refrigeration), B149 (gas), ASHRAE standards, WHMIS, and CEC — you need to know where to apply each and typical requirements." },
      { icon: "🔢", heading: "Calculations under time pressure", body: "125 questions in 4 hours. Capacity, airflow, refrigerant charge, and electrical sizing appear repeatedly — practice until automatic." },
      { icon: "⏱", heading: "4-hour exam stamina", body: "Longer than many Red Seal exams. Flag-and-return and pacing are essential; avoid getting stuck on single questions." },
    ],
    sampleQuestions: [
      { question: "Before working on a system with a variable frequency drive (VFD), what must be done after lock-out?", options: ["Immediately discharge capacitors with a grounded screwdriver", "Wait the manufacturer-specified time for capacitors to discharge, then verify zero voltage with a calibrated multimeter", "Short the DC bus to chassis with a jumper", "Verify with a non-contact voltage tester only"], correct: 1, explanation: "VFDs store lethal DC charge in bus capacitors. You must wait the specified time (often 5–10 minutes) and then verify with a calibrated, rated multimeter — not a non-contact tester.", mwa: "A" },
      { question: "A micron gauge levels off at 2,000 microns and holds after the pump is isolated. What does this most likely indicate?", options: ["A leak in the system", "Moisture in the system", "The system is adequately evacuated", "The vacuum pump is faulty"], correct: 0, explanation: "If the pressure rises or holds above target (e.g. 500 microns) after pump isolation, the system has a leak or outgassing. A tight system would hold low micron reading.", mwa: "F" },
      { question: "Evaporator superheat is typically set to what range for comfort cooling?", options: ["2–4°F", "8–12°F", "15–20°F", "25–30°F"], correct: 1, explanation: "Evaporator superheat at the evaporator outlet is typically set to 8–12°F for comfort cooling to ensure no liquid slugging while maximizing capacity.", mwa: "F" },
    ],
    studyTips: [
      { icon: "📊", tip: "MWA F + D = 46% of exam", body: "Maintenance/Service (25%) and Installation (21%) are the two largest areas. Prioritize diagnostics, refrigerant cycle, and installation procedures." },
      { icon: "📐", tip: "Master the P-H diagram", body: "For thermodynamic and troubleshooting questions, mentally trace how symptoms shift operating points on a pressure-enthalpy diagram." },
      { icon: "📖", tip: "Know CSA B52 and B149", body: "Refrigerant classifications, machinery room ventilation, and gas appliance requirements appear throughout. Internalize key tables and limits." },
      { icon: "⏲", tip: "Practice full 4-hour mocks", body: "Run at least one full 125-question, 4-hour timed exam. Build stamina and a flag-and-return strategy." },
    ],
    courseSlug: "refrigeration-air-conditioning-mechanic-313a",
    courseUrl: "/trades/refrigeration-air-conditioning-mechanic",
    practiceUrl: "/practice-tests/refrigeration-air-conditioning-mechanic",
  },
  welder: {
    slug: "welder",
    name: "Welder",
    tradeCode: "72106 (456A)",
    apprenticeshipHours: 5400,
    examQuestions: 125,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Fabricate, fit, weld, cut, and repair metal components for structural, industrial, and pressure applications across Canada.",
    overview:
      "The Welder Red Seal exam certifies your ability to perform safe, code-compliant fabrication, thermal cutting and gouging, and welding across major processes used in Canada. It covers planning and layout, drawings and symbols, WPS/WPDS interpretation, fit-up and distortion control, and quality verification. Earning a Red Seal supports interprovincial mobility and demonstrates national-level trade competency.",
    mwas: [
      { id: "A", title: "Performs Common Occupational Skills", weight: 16, items: ["Performs safety-related functions", "Uses and maintains tools and equipment", "Organizes work", "Interprets documents and communicates work requirements"] },
      { id: "B", title: "Performs Fabricating Activities", weight: 38, items: ["Interprets drawings and welding symbols", "Measures, marks, lays out, and prepares material", "Fits and assembles components", "Controls distortion and verifies dimensions"] },
      { id: "C", title: "Performs Thermal Cutting and Gouging Activities", weight: 18, items: ["Performs oxy-fuel cutting", "Performs plasma arc cutting", "Performs air carbon arc gouging", "Selects process and parameters for material/position"] },
      { id: "D", title: "Performs Welding Activities", weight: 28, items: ["Performs SMAW/GMAW/FCAW/GTAW/SAW as required", "Applies WPS/WPDS variables", "Controls weld quality and discontinuities", "Completes welds to acceptance criteria"] },
    ],
    difficultyRating: 4,
    difficultyNote:
      "The Welder exam is broad and heavily practical in its decision-making. Candidates must combine safety, code literacy, process knowledge, and fabrication math under time pressure. MWA B (Fabricating Activities) carries the highest weighting, and process-specific welding parameters are tested throughout.",
    challengePoints: [
      { icon: "📐", heading: "Heavy fabrication weighting", body: "MWA B is 38% of the exam, requiring strong layout, drawing interpretation, and fit-up judgment." },
      { icon: "🔥", heading: "Multiple thermal processes", body: "OFC, PAC, and CAC-A selection and setup are tested by scenario, not just definitions." },
      { icon: "⚙️", heading: "Procedure compliance", body: "You must apply WPS/WPDS variables correctly (amperage, voltage, travel speed, preheat, polarity) to remain code-compliant." },
      { icon: "⏱", heading: "125 questions in 3 hours", body: "About 86 seconds per question means pacing and exam strategy matter alongside technical knowledge." },
    ],
    sampleQuestions: [
      { question: "Which MWA carries the highest weighting on the Welder Red Seal exam?", options: ["MWA A", "MWA B", "MWA C", "MWA D"], correct: 1, explanation: "MWA B (Performs Fabricating Activities) is the largest section at 38% of the exam.", mwa: "B" },
      { question: "A WPS specifies maximum heat input. Which variables are required to calculate heat input?", options: ["Amperage, voltage, and travel speed", "Wire diameter, stick-out, and gas flow", "Preheat temperature, interpass temperature, and polarity", "Electrode classification and joint angle"], correct: 0, explanation: "Heat input is calculated from amperage, voltage, and travel speed using the standard kJ/mm formula.", mwa: "D" },
      { question: "Which process is commonly used to remove defective weld metal before repair?", options: ["GTAW", "PAC", "CAC-A", "SAW"], correct: 2, explanation: "Air carbon arc gouging (CAC-A) is commonly used to remove weld defects prior to re-welding.", mwa: "C" },
    ],
    studyTips: [
      { icon: "📊", tip: "Prioritize MWA B first", body: "At 38% of the exam, fabrication activities are your highest-yield study area." },
      { icon: "📖", tip: "Master WPS/WPDS interpretation", body: "Practice reading essential variables, limitations, and acceptance requirements quickly." },
      { icon: "🔢", tip: "Drill core calculations", body: "Heat input, conversions, and layout math should be automatic by exam day." },
      { icon: "⏲", tip: "Run full timed sets", body: "Train for 125 questions in a single sitting to build pace and focus endurance." },
    ],
    courseSlug: "welder-456a",
    courseUrl: "/trades/welder",
    practiceUrl: "/practice-tests/welder",
  },
  cook: {
    slug: "cook",
    name: "Cook",
    tradeCode: "63200 (415A)",
    apprenticeshipHours: 5400,
    examQuestions: 150,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Prepare, cook, and present soups, sauces, meats, fish, vegetables, baked goods, and more safely and consistently in commercial kitchens across Canada.",
    overview:
      "The Cook Red Seal exam certifies your ability to work safely and efficiently across a professional kitchen. It covers hygiene, sanitation and food safety, ordering and storage, recipes and costing, and the preparation of produce, stocks and soups, sauces, dairy and eggs, pastas, grains and alternative proteins, meats and poultry, fish and seafood, salads and sandwiches, specialty items, and baked goods. Earning a Red Seal supports interprovincial mobility and demonstrates national-level trade competency.",
    mwas: [
      { id: "A", title: "Performs Hygiene, Sanitation and Safety Functions", weight: 8.7, items: ["Maintains personal hygiene and workplace safety", "Cleans and sanitizes tools, equipment and work areas", "Applies food safety procedures and temperature control", "Prevents cross-contamination and cross-contact"] },
      { id: "B", title: "Performs Common Occupational Skills", weight: 7.3, items: ["Organizes work and manages information", "Orders, receives, stores and inventories products", "Uses recipes, portions and costs dishes", "Accommodates dietary requirements and mentors others"] },
      { id: "C", title: "Prepares Produce", weight: 8, items: ["Selects and prepares herbs and spices", "Selects, cuts and cooks vegetables", "Selects, prepares and cooks fruit", "Stores produce and controls quality"] },
      { id: "D", title: "Prepares Stocks, Broths and Soups", weight: 8, items: ["Prepares stocks and broths", "Prepares clear and thickened soups", "Cools, stores and reheats safely", "Adjusts seasoning, consistency and presentation"] },
      { id: "E", title: "Prepares Sauces", weight: 8.7, items: ["Prepares thickening and binding agents", "Prepares mother sauces and derivatives", "Prepares butter sauces, emulsions and pan sauces", "Finishes, holds and serves sauces safely"] },
      { id: "F", title: "Prepares Cheese, Dairy, Plant-Based Dairy Alternatives, Eggs and Egg Products", weight: 6.7, items: ["Selects and handles cheese and dairy", "Uses plant-based dairy alternatives", "Cooks eggs and egg-based dishes", "Stores and handles dairy and eggs safely"] },
      { id: "G", title: "Prepares Pastas, Noodles, Stuffed Pastas and Dumplings", weight: 6.7, items: ["Prepares and cooks pasta and noodles", "Prepares dough, fillings and stuffed pastas", "Prepares and cooks dumplings", "Holds, finishes and serves pasta dishes"] },
      { id: "H", title: "Prepares Grains, Pulses, Seeds, Nuts and Alternative Proteins", weight: 7.3, items: ["Selects and cooks grains and pulses", "Prepares seeds and nuts", "Prepares alternative proteins", "Manages allergens and cross-contact"] },
      { id: "I", title: "Prepares Meats, Game Meats, Poultry, Game Birds and Variety Meats", weight: 10.7, items: ["Selects meats and game meats", "Processes and portions meats and poultry", "Cooks and finishes meats, poultry and game", "Prepares variety meats"] },
      { id: "J", title: "Prepares Fish and Seafood", weight: 10, items: ["Selects fin fish and seafood", "Processes fin fish and shellfish", "Cooks and finishes fin fish", "Cooks and finishes seafood"] },
      { id: "K", title: "Prepares Salads and Sandwiches", weight: 6, items: ["Prepares hot and cold sandwiches", "Prepares salads", "Prepares dressings and condiments", "Prepares preserves and pickled products"] },
      { id: "L", title: "Prepares Specialty Items", weight: 5.3, items: ["Prepares hors d oeuvres and finger foods", "Prepares charcuterie and cured products", "Prepares gels and glazes", "Prepares marinades, rubs and brines"] },
      { id: "M", title: "Prepares Sweet and Savoury Baked Goods and Desserts", weight: 6.7, items: ["Prepares dough-based and batter-based products", "Prepares creams, mousses, frozen desserts and icings", "Assembles and finishes cakes and pastries", "Works with chocolate and sugar"] },
    ],
    difficultyRating: 3,
    difficultyNote:
      "The Cook exam is wide rather than deep. Thirteen Major Work Activities cover nearly every station in a kitchen, and most questions ask you to apply a procedure, temperature or calculation to a realistic scenario. Meats and poultry (MWA I) and fish and seafood (MWA J) carry the most questions, and food safety principles appear in almost every section.",
    challengePoints: [
      { icon: "📚", heading: "Thirteen MWAs to cover", body: "No single section is above 11% of the exam, so gaps in any area cost marks. Steady coverage matters more than deep focus on one topic." },
      { icon: "🌡️", heading: "Temperatures and times", body: "Danger zone limits, cooking and holding temperatures, and cooling times appear across every MWA, not only in hygiene." },
      { icon: "🧮", heading: "Costing and yield calculations", body: "Yield percentage, edible portion cost, recipe conversion, food cost percentage and portioning are tested as short calculation questions." },
      { icon: "⏱️", heading: "150 questions in 4 hours", body: "About 96 seconds per question means pacing matters, especially on calculation and scenario questions." },
    ],
    sampleQuestions: [
      { question: "Which MWA carries the most questions on the Cook Red Seal exam?", options: ["MWA E — Sauces", "MWA I — Meats, Game Meats, Poultry, Game Birds and Variety Meats", "MWA J — Fish and Seafood", "MWA B — Common Occupational Skills"], correct: 1, explanation: "MWA I has 16 of the 150 questions, which is about 10.7% of the exam. MWA J follows with 15 questions.", mwa: "I" },
      { question: "Which temperature range is known as the danger zone, where bacteria grow most quickly in potentially hazardous food?", options: ["0 °C to 40 °C", "4 °C to 60 °C", "10 °C to 74 °C", "-18 °C to 4 °C"], correct: 1, explanation: "The danger zone is 4 °C to 60 °C. Cold food is kept at 4 °C or below and hot food at 60 °C or above.", mwa: "A" },
      { question: "A 10 kg case of an item costs $80 and has an 80% yield. What is the cost per kilogram of edible portion?", options: ["$8.00", "$10.00", "$6.40", "$12.50"], correct: 1, explanation: "The edible portion is 10 × 0.80 = 8 kg, so the cost is $80 ÷ 8 kg = $10.00 per kg. $8.00 ignores the trim loss.", mwa: "B" },
    ],
    studyTips: [
      { icon: "🌡️", tip: "Memorize the key temperatures", body: "Danger zone, cooling stages, reheating, hot holding and safe cooking temperatures for meat, poultry, fish and eggs should be automatic." },
      { icon: "🧮", tip: "Drill yield and costing math", body: "Practise yield percentage, edible portion cost, recipe conversion and selling price from food cost percentage until you can do them quickly." },
      { icon: "🥩", tip: "Give extra time to MWA I and J", body: "Meats, poultry, fish and seafood together make up about 21% of the exam." },
      { icon: "⏲️", tip: "Run full timed sets", body: "Train for 150 questions in a single sitting to build pace and focus endurance." },
    ],
    courseSlug: "cook-415a",
    courseUrl: "/trades/cook",
    practiceUrl: "/practice-tests/cook",
  },
  // Trade-page data block for the Steamfitter/Pipefitter course (same shape as the Cook block).
  // Paste inside the trades data object.
  steamfitter: {
    slug: 'steamfitter',
    name: 'Steamfitter/Pipefitter',
    tradeCode: '307A',
    // Red Seal figure is the main value; Ontario figures are in the note.
    apprenticeshipHours: 7200,
    apprenticeshipLevels: 4,
    apprenticeshipNote: '7,200 hours over 4 levels (Red Seal). Ontario: 9,000 hours over 3 levels.',
    examQuestions: 130,
    examDuration: '4 hours',
    passingScore: 70,
    examFormat: 'Multiple choice, 4 options, 1 correct answer',
    questionTypes: {
      knowledgeRecall: '35 to 45%',
      proceduralApplication: '45 to 55%',
      criticalThinking: 'Less than 10%'
    },
    overviewShort:
      "Layout, fabricate, install, test and commission steam, hydronic, process, fuel, compressed air and other piping systems safely in industrial, commercial and institutional settings across Canada.",
    overview:
      "The Steamfitter/Pipefitter Red Seal exam certifies your ability to install, test, maintain and commission piping systems safely and to code. It covers common occupational skills and safety, layout, fabrication and piping installation, rigging and hoisting, low and high pressure steam and condensate systems, heating, cooling and process piping systems, renewable energy systems, and commissioning, start-up and turnover. Earning a Red Seal supports interprovincial mobility and demonstrates national-level trade competency.",
    mwas: [
      { id: "A", title: "Performs Common Occupational Skills", weight: 12.3, items: ["Applies safety practices, lock-out and workplace procedures", "Selects, uses and maintains tools and equipment", "Interprets drawings, plans and specifications and prepares templates", "Handles materials, controls quality and communicates on the job"] },
      { id: "B", title: "Performs Layout, Fabrication and Piping Installation", weight: 22.3, items: ["Measures, lays out and calculates offsets", "Fabricates piping components and installs supports, hangers and anchors", "Installs copper, plastic, carbon steel, stainless steel and specialty piping", "Installs and maintains valves and heat tracing systems"] },
      { id: "C", title: "Performs Rigging, Hoisting, Lifting and Positioning", weight: 11.5, items: ["Determines the load and plans the lift", "Selects and inspects rigging equipment", "Calculates sling angles and working load limits", "Performs common, complex and critical lifts"] },
      { id: "D", title: "Installs, Tests, Maintains and Repairs Low and High Pressure Steam and Condensate Systems", weight: 18.5, items: ["Applies steam fundamentals and identifies system types", "Installs steam and condensate equipment", "Installs steam and condensate piping", "Tests, maintains, troubleshoots and repairs steam systems"] },
      { id: "E", title: "Installs, Tests, Maintains and Repairs Heating, Cooling and Process Piping Systems", weight: 20.8, items: ["Installs hydronic heating and cooling and process piping systems", "Works on water and waste treatment, hydraulic and HVACR systems", "Works on fuel, compressed air and medical gas systems", "Works on fire protection systems and tests, maintains and repairs systems"] },
      { id: "F", title: "Installs and Maintains Renewable Energy Systems", weight: 6.2, items: ["Installs and maintains geo-exchange and geothermal systems", "Installs and maintains solar heating systems", "Installs and maintains heat recovery systems", "Tests and troubleshoots renewable energy systems"] },
      { id: "G", title: "Performs Commissioning, Start-Up and Turnover", weight: 8.5, items: ["Flushes and chemically treats systems", "Pre-checks the system and commissioning equipment", "Starts up and commissions systems", "Completes documentation and turns the system over"] },
    ],

    difficultyRating: 4,
    challengePoints: [
      { icon: "📐", heading: "Layout and offset calculations", body: "Travel, set, rolling offsets and fitting take-out are tested as short calculation questions, and small arithmetic slips cost full marks." },
      { icon: "🏗️", heading: "Sling angles and load limits", body: "Rigging questions ask you to work out sling tension, working load limits and load weight, and the angle of the sling changes the answer." },
      { icon: "♨️", heading: "Many system types", body: "Steam, hydronic, hydraulic, HVACR, fuel, compressed air and medical gas systems each have their own materials, components and test rules, and they are easy to mix up." },
      { icon: "🔒", heading: "Testing and lock-out sequences", body: "Zero energy confirmation, test pressures, elevation effects and the order of pre-check, isolate, test and reinstate appear across several MWAs." },
      { icon: "🔧", heading: "Steam traps, pitch and water hammer", body: "Trap types, failure symptoms, drip legs and correct pitch are common scenario questions in the steam and condensate MWA." },
      { icon: "🧰", heading: "Wide range of materials and joints", body: "Copper, carbon steel, stainless steel, plastic, fibreglass and HDPE each have different joining methods, supports and expansion behaviour." },
    ],
    studyTips: [
      { icon: "📐", tip: "Drill the core calculations", body: "Practise offsets, travel, sling angles, thermal expansion and heat load until you can do them quickly with the provided constants." },
      { icon: "🔒", tip: "Learn one test sequence", body: "Pre-check, isolate, lock out, confirm zero energy, test, document and reinstate. Apply the same order to every system." },
      { icon: "♨️", tip: "Know steam basics cold", body: "Traps, pitch, drip legs, water hammer, boiler trim and condensate return come up often in MWA D scenarios." },
      { icon: "🔧", tip: "Give extra time to MWA B and E", body: "Layout, fabrication and installation plus heating, cooling and process piping make up about 43% of the exam." },
      { icon: "🗂️", tip: "Compare systems side by side", body: "Build a simple table of materials, joints, test methods and common faults for each system type to avoid mixing them up." },
      { icon: "⏲️", tip: "Run full timed sets", body: "Train for 130 questions in a single sitting to build pace and focus endurance." },
    ],



    sampleQuestions: [
      {
        question: 'A line must be offset 300 mm using two 45-degree elbows. What is the travel (centre to centre of the diagonal section)?',
        options: ['300.0 mm', '346.5 mm', '424.2 mm', '600.0 mm'],
        correctIndex: 2,
        explanation: 'Travel for a 45-degree offset is the set multiplied by 1.414: 300 x 1.414 = 424.2 mm.'
      },
      {
        question: 'A steam heat exchanger is cold and its condensate piping is backed up with water. Which cause is most likely?',
        options: ['Steam trap failed open', 'Steam trap failed closed or strainer plugged', 'Safety valve set too high', 'Pitch of the main is too steep'],
        correctIndex: 1,
        explanation: 'A trap that has failed closed, or a plugged strainer, holds condensate back, so the exchanger fills with water and cools. A trap failed open would blow steam through.'
      },
      {
        question: 'Which step must be completed before work begins on an isolated piping system?',
        options: ['Confirm the zero energy state', 'Remove the lock and tag', 'Raise pressure to the test value', 'Open the relief valve to atmosphere'],
        correctIndex: 0,
        explanation: 'After lock-out and isolation, zero energy must be confirmed: valves and drains open and clear, gauges at zero and equipment inoperable.'
      }
    ],
    courseSlug: 'steamfitter-307a',
    courseUrl: '/trades/steamfitter',
    practiceUrl: '/practice-tests/steamfitter'
  },
  machinist: {
    slug: "machinist",
    name: "Machinist",
    tradeCode: "72100 (429A)",
    apprenticeshipHours: 7200,
    examQuestions: 135,
    examDuration: "4 hours",
    passingScore: 70,
    overviewShort:
      "Set up and operate lathes, milling machines, drill presses, saws, grinders and CNC machines to make precise metal parts and tools in machine shops across Canada.",
    overview:
      "The Machinist Red Seal exam certifies your ability to produce accurate parts safely and efficiently. It covers common occupational skills such as safety, drawings and measurement, benchwork, power saws, drill presses, conventional lathes, conventional milling machines, precision grinding machines, and CNC programming, setup and operation. Earning a Red Seal supports interprovincial mobility and demonstrates national-level trade competency.",
    mwas: [
      { id: "A", title: "Performs Common Occupational Skills", weight: 9.6, items: ["Maintains safe work practices and uses tools and equipment", "Interprets drawings and uses measuring and layout tools", "Organizes work, communicates and mentors others", "Processes workpiece material and maintains tooling and inspection equipment"] },
      { id: "B", title: "Performs Benchwork", weight: 8.1, items: ["Lays out, saws and files workpieces", "Makes holes, cuts threads and installs thread inserts", "Broaches, presses, forms and finishes components", "Refurbishes components"] },
      { id: "C", title: "Machines Using Power Saws", weight: 5.9, items: ["Selects and plans sawing operations", "Sets up the saw and installs blades", "Sets speeds and feeds and secures the workpiece", "Operates the saw for straight, angle and irregular cuts"] },
      { id: "D", title: "Machines Using Drill Presses", weight: 6.7, items: ["Selects and plans drilling operations", "Calculates speeds and feeds", "Sets up work holding and tooling", "Drills, countersinks, counterbores, taps and finishes holes"] },
      { id: "E", title: "Machines Using Conventional Lathes", weight: 20.7, items: ["Selects and plans lathe operations", "Sets up work holding, tooling and accessories", "Sets speeds and feeds for each operation", "Faces, turns, drills, bores, threads and forms workpieces"] },
      { id: "F", title: "Machines Using Conventional Milling Machines", weight: 20.7, items: ["Selects and plans milling operations", "Sets up work holding, cutters and accessories", "Sets speeds and feeds for each operation", "Machines surfaces, profiles, pockets, holes and indexed features"] },
      { id: "G", title: "Machines Using Precision Grinding Machines", weight: 8.1, items: ["Selects and plans grinding operations", "Selects, mounts, balances and dresses grinding wheels", "Sets up work holding and sets speeds and feeds", "Grinds flat surfaces, profiles, cylindrical work and cutting tools"] },
      { id: "H", title: "Machines Using CNC Machines", weight: 20, items: ["Programs with G-code, M-code and CAD/CAM", "Transfers, verifies and optimizes programs", "Sets up work holding, tools and work and tool offsets", "Operates the machine, adjusts offsets and troubleshoots faults"] },
    ],
    difficultyRating: 4,
    difficultyNote:
      "The Machinist exam is calculation and decision heavy. Critical thinking questions make up 25 to 35% of the exam, and three MWAs (lathes, milling machines and CNC machines) carry about 61% of the questions. Expect speeds and feeds, taper and thread calculations, and troubleshooting scenarios in which you must find the cause of a bad part.",
    challengePoints: [
      { icon: "📐", heading: "Heavy on calculations", body: "Speeds and feeds, taper per foot, sine bar heights, thread depths, tap drill sizes and indexing are tested as multi-step problems, with pi given as 3.1416." },
      { icon: "🧠", heading: "Critical thinking is 25 to 35%", body: "Many questions give a symptom, such as taper, chatter or a size error, and ask for the most likely cause and the correct fix." },
      { icon: "🖥️", heading: "CNC carries 27 questions", body: "You need to read G-code and M-code, understand work and tool offsets, and know how to prove a first run and correct sizes with wear offsets." },
      { icon: "⏱️", heading: "135 questions in 4 hours", body: "About 107 seconds per question means pacing matters, especially on calculation and scenario questions." },
    ],
    sampleQuestions: [
      { question: "What spindle speed should be used to turn 2 inch diameter steel at a cutting speed of 100 ft/min?", options: ["Approximately 95 RPM", "Approximately 191 RPM", "Approximately 382 RPM", "Approximately 764 RPM"], correct: 1, explanation: "RPM = cutting speed × 3.82 ÷ diameter = 100 × 3.82 ÷ 2 = 191 RPM. 382 RPM forgets to divide by the diameter.", mwa: "E" },
      { question: "A shaft diameter has a tolerance of 1.250 inch plus or minus 0.002 inch. Which measured size is within tolerance?", options: ["1.247 inch", "1.2475 inch", "1.249 inch", "1.253 inch"], correct: 2, explanation: "The limits are 1.248 and 1.252 inch, so only 1.249 inch is acceptable. The other sizes fall outside the limits.", mwa: "A" },
      { question: "A CNC milled slot measures 0.998 inch where 1.000 inch is required. Which correction is appropriate?", options: ["Increase the D radius offset by 0.001", "Decrease the D radius offset by 0.001", "Increase the spindle speed", "Change the Z work offset"], correct: 1, explanation: "Each wall is 0.001 too close to the slot centre. Decreasing the D offset moves the tool centre closer to each wall, so more material is removed on each side.", mwa: "H" },
    ],
    studyTips: [
      { icon: "🧮", tip: "Drill the core formulas", body: "Practise RPM, feed rate, taper per foot, sine bar height, tap drill size and indexing until you can do them quickly." },
      { icon: "🎯", tip: "Focus on MWA E, F and H", body: "Lathes, milling machines and CNC machines together make up about 61% of the exam, or 83 of 135 questions." },
      { icon: "🔍", tip: "Practise cause and effect", body: "For every defect, such as taper, chatter, burn marks or oversize parts, know the likely causes and the correct adjustments." },
      { icon: "⏲️", tip: "Run full timed sets", body: "Train for 135 questions in a single sitting to build pace and focus endurance." },
    ],
    courseSlug: "machinist-429a",
    courseUrl: "/trades/machinist",
    practiceUrl: "/practice-tests/machinist",
  }
};

/** Get trade guide data by slug, or null if not found */
export function getTradeBySlug(slug) {
  if (!slug) return null;
  const direct = TRADE_DATA[slug];
  if (direct) return direct;

  // Accept course slugs too (e.g. autoservtech-310s -> autoservtech)
  const base = slug.split('-')[0];
  if (TRADE_DATA[base]) return TRADE_DATA[base];

  // Known alias mappings for guide slugs to trade data keys
  const aliasMap = {
    autoservtech: 'automotive-service-technician',
  };
  const alias = aliasMap[base];
  if (alias && TRADE_DATA[alias]) return TRADE_DATA[alias];

  return null;
}

/**
 * Parse exam duration string to total minutes (e.g. "3 hours" -> 180, "3 hours 45 min" -> 225).
 * Used for mock exam timer.
 */
export function examDurationMinutes(trade) {
  if (!trade?.examDuration) return 180;
  const s = String(trade.examDuration).toLowerCase();
  let minutes = 0;
  const hoursMatch = s.match(/(\d+)\s*h/);
  if (hoursMatch) minutes += parseInt(hoursMatch[1], 10) * 60;
  const minMatch = s.match(/(\d+)\s*m/);
  if (minMatch) minutes += parseInt(minMatch[1], 10);
  return minutes > 0 ? minutes : 180;
}

/**
 * Master list of all Red Seal trades for /trades page.
 * live: true = has a guide in TRADE_DATA and tradeGuideContent.
 */
export const ALL_TRADES = [
  { name: "Agricultural Equipment Technician", code: "421A", slug: "agricultural-equipment-technician", live: false },
  { name: "Appliance Service Technician", code: "445A", slug: "appliance-service-technician", live: false },
  { name: "Auto Body & Collision Technician", code: "310B", slug: "auto-body-collision-technician", live: false },
  { name: "Automotive Refinishing Technician", code: "310J", slug: "automotive-refinishing-technician", live: false },
  { name: "Automotive Service Technician", code: "310S", slug: "automotive-service-technician", live: true },
  { name: "Baker", code: "312D", slug: "baker", live: false },
  { name: "Boilermaker", code: "428A", slug: "boilermaker", live: false },
  { name: "Bricklayer", code: "402A", slug: "bricklayer", live: false },
  { name: "Cabinetmaker", code: "438A", slug: "cabinetmaker", live: false },
  { name: "Carpenter", code: "403A", slug: "carpenter", live: true },
  { name: "Concrete Finisher", code: "409A", slug: "concrete-finisher", live: false },
  { name: "Construction Craft Worker", code: "300A", slug: "construction-craft-worker", live: false },
  { name: "Construction Electrician", code: "309A", slug: "construction-electrician", live: true },
  { name: "Cook", code: "415A", slug: "cook", live: true },
  { name: "Drywall Finisher & Plasterer", code: "453A", slug: "drywall-finisher-plasterer", live: false },
  { name: "Floorcovering Installer", code: "424A", slug: "floorcovering-installer", live: false },
  { name: "Gasfitter — Class A", code: "442A", slug: "gasfitter-class-a", live: false },
  { name: "Gasfitter — Class B", code: "443A", slug: "gasfitter-class-b", live: false },
  { name: "Glazier", code: "408A", slug: "glazier", live: false },
  { name: "Hairstylist", code: "332A", slug: "hairstylist", live: true },
  { name: "Heavy Duty Equipment Technician", code: "421A", slug: "heavy-duty-equipment-technician", live: false },
  { name: "Heavy Equipment Operator (Dozer)", code: "306A", slug: "heo-dozer", live: false },
  { name: "Heavy Equipment Operator (Excavator)", code: "306B", slug: "heo-excavator", live: false },
  { name: "Heavy Equipment Operator (TLB)", code: "306C", slug: "heo-tlb", live: false },
  { name: "Industrial Electrician", code: "442A", slug: "industrial-electrician", live: false },
  { name: "Industrial Mechanic (Millwright)", code: "433A", slug: "industrial-mechanic-millwright", live: false },
  { name: "Instrumentation & Control Technician", code: "447A", slug: "instrumentation-control-technician", live: false },
  { name: "Insulator (Heat and Frost)", code: "456A", slug: "insulator-heat-frost", live: false },
  { name: "Ironworker (Generalist)", code: "420A", slug: "ironworker-generalist", live: false },
  { name: "Ironworker (Reinforcing)", code: "420B", slug: "ironworker-reinforcing", live: false },
  { name: "Ironworker (Structural/Ornamental)", code: "420C", slug: "ironworker-structural-ornamental", live: false },
  { name: "Landscape Horticulturist", code: "334A", slug: "landscape-horticulturist", live: false },
  { name: "Lather (Interior Systems Mechanic)", code: "455A", slug: "lather-interior-systems-mechanic", live: false },
  { name: "Machinist", code: "429A", slug: "machinist", live: true },
  { name: "Metal Fabricator (Fitter)", code: "430A", slug: "metal-fabricator-fitter", live: false },
  { name: "Mobile Crane Operator", code: "339A", slug: "mobile-crane-operator", live: false },
  { name: "Motorcycle Technician", code: "310G", slug: "motorcycle-technician", live: false },
  { name: "Oil Heat System Technician", code: "313D", slug: "oil-heat-system-technician", live: false },
  { name: "Painter and Decorator", code: "404A", slug: "painter-decorator", live: false },
  { name: "Parts Technician", code: "311A", slug: "parts-technician", live: false },
  { name: "Plumber", code: "306A", slug: "plumber", live: true },
  { name: "Powerline Technician", code: "442B", slug: "powerline-technician", live: false },
  { name: "Recreation Vehicle Service Technician", code: "625A", slug: "recreation-vehicle-service-technician", live: false },
  { name: "Refrigeration & Air Conditioning Mechanic", code: "313A", slug: "refrigeration-air-conditioning-mechanic", live: true },
  { name: "Roofer", code: "403B", slug: "roofer", live: false },
  { name: "Sheet Metal Worker", code: "308A", slug: "sheet-metal-worker", live: false },
  { name: "Sprinkler Fitter", code: "443B", slug: "sprinkler-fitter", live: false },
  { name: "Steamfitter / Pipefitter", code: "307A", slug: "steamfitter", live: true },
  { name: "Tilesetter", code: "456B", slug: "tilesetter", live: false },
  { name: "Tool and Die Maker", code: "430B", slug: "tool-die-maker", live: false },
  { name: "Tower Crane Operator", code: "339B", slug: "tower-crane-operator", live: false },
  { name: "Transport Trailer Technician", code: "310T", slug: "transport-trailer-technician", live: false },
  { name: "Truck and Transport Mechanic", code: "310T", slug: "truck-transport-mechanic", live: false },
  { name: "Welder", code: "456A", slug: "welder", live: true },
];
