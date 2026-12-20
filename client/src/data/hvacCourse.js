export const hvacCourse = {
  id: 'refrigeration-air-conditioning-mechanic-313a',
  slug: 'refrigeration-air-conditioning-mechanic-313a',
  title: 'Refrigeration & Air Conditioning Mechanic Certification Exam Prep',
  description: 'Prepare for the Refrigeration & Air Conditioning Mechanic Red Seal exam with targeted study content, glossary support, and a robust mock exam for Trade 313A.',
  seoTitle: 'Refrigeration & Air Conditioning Mechanic Red Seal Exam Prep — 313A Study Guide',
  seoDescription: 'Master the Refrigeration & Air Conditioning Mechanic Red Seal exam with detailed study modules and practice resources for Trade 313A.',
  seoKeywords: 'Refrigeration and Air Conditioning Mechanic, 313A, 313A practice exam, Refrigeration and Air Conditioning Mechanic Red Seal exam, 313A exam prep, HVAC Red Seal practice test, HVAC certification Canada, HVAC apprenticeship exam, HVAC study guide, HVAC practice questions, HVAC mock exam, Red Seal HVAC exam, Red Seal exam preparation, Red Seal practice exam, Red Seal practice questions, Red Seal certification, Canada trade certification, Trade exam prep, Apprenticeship exam preparation, Red Seal study guide, Red Seal mock exam, Pass your Red Seal exam',
  ogImage: '/course-images/og/hvac.png',
  subtitle: 'Complete Study Guide — Skilled Trades Ontario Trade 313A',
  trade: 'Refrigeration & Air Conditioning Mechanic',
  tradeCode: '72402 (313A)',
  price: 4999,
  currency: 'CAD',
  totalChapters: 22,
  totalQuestions: 400, // Questions moved to server/scripts/seedPracticeQuestions.js (practice API)
  passingMark: 70,
  examFormat: 'Multiple-choice, paper-based or electronic (Skilled Trades Ontario)',
  features: [
    '22 exam-aligned chapters covering all 6 MWAs',
    '200+ practice questions with detailed explanations',
    'Full-coverage glossary for every part of the trade',
    'Mock exam with annotated answer key',
    'Exam strategy guide and timing tips',
    'Covers CSA B52, B149, ASHRAE, WHMIS, and CEC references'
  ],


  meta: {
    trade: 'Refrigeration & Air Conditioning Mechanic',
    redSealCode: '313A',
    seoTitle: 'Refrigeration & Air Conditioning Mechanic Red Seal Exam Prep — 313A Study Guide',
    seoDescription: 'Master the Refrigeration & Air Conditioning Mechanic Red Seal exam with detailed study modules and practice resources for Trade 313A.',
    seoKeywords: 'Refrigeration and Air Conditioning Mechanic, 313A, 313A practice exam, Refrigeration and Air Conditioning Mechanic Red Seal exam, 313A exam prep, HVAC Red Seal practice test, HVAC certification Canada, HVAC apprenticeship exam, HVAC study guide, HVAC practice questions, HVAC mock exam, Red Seal HVAC exam, Red Seal exam preparation, Red Seal practice exam, Red Seal practice questions, Red Seal certification, Canada trade certification, Trade exam prep, Apprenticeship exam preparation, Red Seal study guide, Red Seal mock exam, Pass your Red Seal exam',
    ogImage: '/course-images/og/hvac.png',
    totalExamQuestions: 125,
    apprenticeshipLevels: 3,
    totalHours: 9000,
    version: '2024',
    lastUpdated: '2026',
  },

  parts: [

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 1
    // Based on: RSOS 2024 (MWA A: Performs Common Occupational Skills)
    // ============================================================

    {
      id: 'part-1',
      number: 1,
      title: 'Common Occupational Skills',
      description: 'The regulatory, safety, and professional foundations of the trade.',
      weight: '10 questions (8% of Total Exam)',

      chapters: [

        // ============================================================
        // CHAPTER 1: TRADE GLOSSARY — COMMON OCCUPATIONAL SKILLS
        // ============================================================
        {
          id: 'ch-1',
          number: 1,
          title: 'Master Glossary',
          subtitle: 'Trade terms and acronyms from the Red Seal standard',
          isFree: true,
          estimatedMinutes: 30,
          sections: [
            {
              id: 'ch1-s1',
              title: '1.1 Glossary of Trade Terms',
              content: [
                { type: "text", text: "These are the terms in the glossary of the Red Seal Occupational Standard for this trade, explained in plain language." },
                { type: "keyTerm", term: "Absorption system", definition: "Cooling in which refrigerant is taken up by an absorbent, then released by heat and condensed." },
                { type: "keyTerm", term: "Accessories", definition: "Optional items added to equipment or a system." },
                { type: "keyTerm", term: "Access equipment", definition: "Ladders, scaffolds, lifts and similar equipment used to reach the work." },
                { type: "keyTerm", term: "Accumulator", definition: "Suction line vessel that holds liquid refrigerant so it can boil off before reaching the compressor." },
                { type: "keyTerm", term: "Adsorption system", definition: "Cooling that relies on a solid material holding gas or solution molecules on its surface, with water evaporating and condensing as the main process." },
                { type: "keyTerm", term: "Analog controls", definition: "Controls whose signal varies continuously between two points." },
                { type: "keyTerm", term: "Building envelope", definition: "Walls, roof, windows, doors and other parts that separate indoors from outdoors." },
                { type: "keyTerm", term: "Commission", definition: "Carry out final start-up and confirm the system meets design specifications and client needs." },
                { type: "keyTerm", term: "Component", definition: "A part that a system requires." },
                { type: "keyTerm", term: "Compressor", definition: "Component that creates the pressure difference that moves refrigerant." },
                { type: "keyTerm", term: "Computer room air conditioning (CRAC) unit", definition: "Unit that controls temperature, humidity and airflow in server and data rooms, with stronger filtration than typical air conditioning." },
                { type: "keyTerm", term: "Condenser", definition: "Heat rejecting component where refrigerant changes from vapour to liquid." },
                { type: "keyTerm", term: "Control system", definition: "Electrical, electronic, mechanical and pneumatic parts and wiring that operate and protect a system." },
                { type: "keyTerm", term: "Digital controls", definition: "Controls that work on on and off signals." },
                { type: "keyTerm", term: "Distribution", definition: "Ducts, pipes, wires and related equipment that carry energy or substances from the source to where they are used." },
                { type: "keyTerm", term: "District heating and cooling system", definition: "A central plant serving many buildings in an area, in place of equipment in each one." },
                { type: "keyTerm", term: "Energy recovery ventilator (ERV)", definition: "Ventilator that transfers both heat and moisture between air streams." },
                { type: "keyTerm", term: "Evacuation", definition: "Removing air, moisture and non-condensable gases from a refrigeration system." },
                { type: "keyTerm", term: "Evaporative cooling", definition: "Cooling air by evaporating water into it." },
                { type: "keyTerm", term: "Evaporator", definition: "Heat absorbing component where refrigerant changes from liquid to vapour." },
                { type: "keyTerm", term: "Field wiring", definition: "Wiring installed on site." },
                { type: "keyTerm", term: "Flow control", definition: "Device that regulates primary or secondary refrigerant flow, such as a pressure regulator or solenoid valve." },
                { type: "keyTerm", term: "Fluid cooler", definition: "Device that cools a secondary heat transfer fluid." },
                { type: "keyTerm", term: "Heat exchanger", definition: "Device that moves heat from one medium to another." },
                { type: "keyTerm", term: "Heat pump system", definition: "System that can move heat in either direction to heat or cool, using air or water as the source." },
                { type: "keyTerm", term: "Heat reclaim equipment", definition: "Equipment that reuses heat from internal sources, for example for space or water heating." },
                { type: "keyTerm", term: "Heat recovery ventilator (HRV)", definition: "Ventilator that transfers heat between exhaust air and incoming fresh air, in heating or cooling season." },
                { type: "keyTerm", term: "Holding charge", definition: "Temporary or partial refrigerant charge that protects a system until commissioning." },
                { type: "keyTerm", term: "Humidifier", definition: "Device that adds water vapour to raise humidity." },
                { type: "keyTerm", term: "Humidity", definition: "The amount of moisture in air." },
                { type: "keyTerm", term: "Internal wiring", definition: "Wiring within the equipment, both factory fitted and optional." },
                { type: "keyTerm", term: "Isolation", definition: "Separating items or areas, usually with a disconnect, valve, damper or separate system." },
                { type: "keyTerm", term: "Lock-out", definition: "Securing an energy source so equipment cannot run." },
                { type: "keyTerm", term: "Maintain", definition: "Do work that prevents early wear and breakdown." },
                { type: "keyTerm", term: "Material take-off", definition: "List of the materials and components a project needs, taken from design documents." },
                { type: "keyTerm", term: "Metering device", definition: "Device that controls liquid refrigerant flow into the evaporator." },
                { type: "keyTerm", term: "Oil separator", definition: "Device that removes oil from refrigerant." },
                { type: "keyTerm", term: "Predictive maintenance", definition: "Monitoring and analyzing system data to anticipate problems and prevent downtime." },
                { type: "keyTerm", term: "Pressure control", definition: "Pressure actuated safety or operating control." },
                { type: "keyTerm", term: "Psychrometric", definition: "Relating to the study of air and its thermodynamic properties, especially moisture content." },
                { type: "keyTerm", term: "Receiver", definition: "Storage vessel for liquid refrigerant." },
                { type: "keyTerm", term: "Refrigerant", definition: "Heat transfer fluid used in refrigeration systems." },
                { type: "keyTerm", term: "Refrigeration", definition: "Moving heat from where it is not wanted to where it can be used or tolerated." },
                { type: "keyTerm", term: "Regulator", definition: "Device that controls voltage, or the pressure of a liquid or gas." },
                { type: "keyTerm", term: "Repair", definition: "Fix a system by repairing or replacing parts or accessories." },
                { type: "keyTerm", term: "Replace", definition: "Exchange one component for another." },
                { type: "keyTerm", term: "Retrofit", definition: "Upgrade equipment, components, refrigerant or a whole system to improve performance or meet current standards." },
                { type: "keyTerm", term: "Sensory inspection", definition: "Inspection without tools, using sight, smell, touch and hearing." },
                { type: "keyTerm", term: "Service", definition: "Troubleshoot and repair a system." },
                { type: "keyTerm", term: "Solenoid valve", definition: "Electrically operated valve that opens or closes the flow of liquid or gas." },
                { type: "keyTerm", term: "Tag-out", definition: "Attaching an information tag to a system, always done together with lock-out." },
                { type: "keyTerm", term: "Terminate", definition: "Make the final wiring or tubing connection to a device." },
                { type: "keyTerm", term: "Trade standards", definition: "Accepted procedures based on codes, regulations, manufacturer advice and best practice." },
                { type: "keyTerm", term: "Transducer", definition: "Electronic device that sends a digital or analog signal to a control board." },
                { type: "keyTerm", term: "Troubleshoot", definition: "Diagnose system failures and malfunctions." },
                { type: "keyTerm", term: "Utilities", definition: "Services such as electricity, water, gas and drainage supplied by a municipality or utility company." },
                { type: "keyTerm", term: "Variable refrigerant flow (VRF)", definition: "Direct expansion multi-split system with a variable capacity compressor serving several indoor units, each with its own zone control." }
              ]
            },
            {
              id: 'ch1-s2',
              title: '1.2 Trade Acronyms',
              content: [
                { type: "text", text: "These are the acronyms listed on the Red Seal exam information page for this trade." },
                { type: "acronym", term: "A", definition: "ampere" },
                { type: "acronym", term: "AB", definition: "alkylbenzene" },
                { type: "acronym", term: "AC", definition: "alternating current" },
                { type: "acronym", term: "A/C", definition: "air conditioning or air conditioner" },
                { type: "acronym", term: "AHJ", definition: "authority having jurisdiction" },
                { type: "acronym", term: "ANT.", definition: "anticipator" },
                { type: "acronym", term: "ASHRAE", definition: "American Society of Heating, Refrigerating and Air-Conditioning Engineers" },
                { type: "acronym", term: "BTU", definition: "British thermal unit" },
                { type: "acronym", term: "BTU/lb", definition: "British thermal units per pound" },
                { type: "acronym", term: "Btuh", definition: "British thermal units per hour" },
                { type: "acronym", term: "°C", definition: "degrees Celsius" },
                { type: "acronym", term: "C.E.C.", definition: "Canadian Electrical Code" },
                { type: "acronym", term: "CFH", definition: "cubic feet per hour" },
                { type: "acronym", term: "CFM", definition: "cubic feet per minute" },
                { type: "acronym", term: "cm", definition: "centimetre" },
                { type: "acronym", term: "COP", definition: "coefficient of performance" },
                { type: "acronym", term: "CPR", definition: "crankcase pressure regulator" },
                { type: "acronym", term: "CRAC", definition: "computer room air conditioning" },
                { type: "acronym", term: "CSA", definition: "Canadian Standards Association" },
                { type: "acronym", term: "CSIR", definition: "capacitor start, induction run rotor" },
                { type: "acronym", term: "dBA", definition: "A-weighted decibel" },
                { type: "acronym", term: "DHUM", definition: "dehumidifier" },
                { type: "acronym", term: "DIP", definition: "dual in-line package" },
                { type: "acronym", term: "DPDT", definition: "double-pole, double-throw" },
                { type: "acronym", term: "DTFD", definition: "defrost terminate fan delay" },
                { type: "acronym", term: "DX", definition: "direct expansion" },
                { type: "acronym", term: "ECM", definition: "electronic control module" },
                { type: "acronym", term: "EEV", definition: "electronic expansion valve" },
                { type: "acronym", term: "EPR", definition: "evaporator pressure regulator" },
                { type: "acronym", term: "ERV", definition: "energy recovery ventilation" },
                { type: "acronym", term: "EXV", definition: "electric expansion valve" },
                { type: "acronym", term: "°F", definition: "degrees Fahrenheit" },
                { type: "acronym", term: "FLA", definition: "full load amperage" },
                { type: "acronym", term: "fpm", definition: "feet per minute" },
                { type: "acronym", term: "ft.", definition: "foot" },
                { type: "acronym", term: "GFCI", definition: "ground fault circuit interrupter" },
                { type: "acronym", term: "GND", definition: "ground" },
                { type: "acronym", term: "Hg", definition: "mercury" },
                { type: "acronym", term: "hp", definition: "horsepower" },
                { type: "acronym", term: "HRV", definition: "heat recovery ventilator" },
                { type: "acronym", term: "HVAC", definition: "heating, ventilation and air conditioning" },
                { type: "acronym", term: "HVAC/R", definition: "heating, ventilation, air conditioning and refrigeration" },
                { type: "acronym", term: "Hz", definition: "hertz" },
                { type: "acronym", term: "ID", definition: "inside diameter" },
                { type: "acronym", term: "IMDG", definition: "International Maritime Dangerous Goods" },
                { type: "acronym", term: "in²", definition: "square inch" },
                { type: "acronym", term: "inHg", definition: "inches of mercury" },
                { type: "acronym", term: "inHg vac", definition: "inches of mercury vacuum" },
                { type: "acronym", term: "IR", definition: "infrared" },
                { type: "acronym", term: "ISO", definition: "International Organization for Standardization" },
                { type: "acronym", term: "JOHSC", definition: "Joint Occupational Health and Safety Committee" },
                { type: "acronym", term: "kPaG", definition: "kilopascal gauge" },
                { type: "acronym", term: "lb.", definition: "pound" },
                { type: "acronym", term: "LED", definition: "light-emitting diode" },
                { type: "acronym", term: "LLSV", definition: "liquid line solenoid valve" },
                { type: "acronym", term: "LOTO", definition: "lock-out and tag-out" },
                { type: "acronym", term: "LPS", definition: "low pressure switch" },
                { type: "acronym", term: "LR", definition: "long radius" },
                { type: "acronym", term: "mm", definition: "millimetre" },
                { type: "acronym", term: "MO", definition: "mineral oil" },
                { type: "acronym", term: "NC", definition: "normally closed" },
                { type: "acronym", term: "NO", definition: "normally open" },
                { type: "acronym", term: "NTC", definition: "negative temperature coefficient" },
                { type: "acronym", term: "OAT", definition: "outside air temperature" },
                { type: "acronym", term: "OD", definition: "outside diameter" },
                { type: "acronym", term: "OFC", definition: "oil failure control" },
                { type: "acronym", term: "OFM", definition: "outdoor fan motor" },
                { type: "acronym", term: "OHS", definition: "Occupational Health and Safety" },
                { type: "acronym", term: "ORD", definition: "open on rise of differential" },
                { type: "acronym", term: "ORI", definition: "open on rise of inlet" },
                { type: "acronym", term: "ORO", definition: "open on rise of outlet" },
                { type: "acronym", term: "P/E", definition: "pressure enthalpy" },
                { type: "acronym", term: "P/T", definition: "pressure temperature" },
                { type: "acronym", term: "POE", definition: "polyolester" },
                { type: "acronym", term: "PPE", definition: "personal protective equipment" },
                { type: "acronym", term: "PSC", definition: "permanent split capacitor" },
                { type: "acronym", term: "psi", definition: "pounds per square inch" },
                { type: "acronym", term: "psia", definition: "pounds per square inch absolute" },
                { type: "acronym", term: "psig", definition: "pounds per square inch gauge" },
                { type: "acronym", term: "PTAC", definition: "packaged terminal air conditioner" },
                { type: "acronym", term: "PTC", definition: "positive temperature coefficient" },
                { type: "acronym", term: "R / °R", definition: "Rankine scale" },
                { type: "acronym", term: "R.H.", definition: "relative humidity" },
                { type: "acronym", term: "rpm", definition: "revolutions per minute" },
                { type: "acronym", term: "RTU", definition: "rooftop unit" },
                { type: "acronym", term: "SCBA", definition: "self-contained breathing apparatus" },
                { type: "acronym", term: "SDS", definition: "safety data sheet" },
                { type: "acronym", term: "SPDT", definition: "single-pole, double-throw" },
                { type: "acronym", term: "SPST", definition: "single-pole, single-throw" },
                { type: "acronym", term: "SST", definition: "saturated suction temperature" },
                { type: "acronym", term: "t", definition: "imperial ton" },
                { type: "acronym", term: "TDG", definition: "transportation of dangerous goods" },
                { type: "acronym", term: "TDR", definition: "time delay relay" },
                { type: "acronym", term: "TEV", definition: "thermostatic expansion valve" },
                { type: "acronym", term: "TXV", definition: "thermostatic expansion valve" },
                { type: "acronym", term: "USG", definition: "United States gallons" },
                { type: "acronym", term: "USGPM", definition: "United States gallons per minute" },
                { type: "acronym", term: "UV", definition: "ultraviolet" },
                { type: "acronym", term: "V", definition: "volt" },
                { type: "acronym", term: "VA", definition: "volt-ampere" },
                { type: "acronym", term: "VAC", definition: "volts alternating current" },
                { type: "acronym", term: "VAV", definition: "variable air volume" },
                { type: "acronym", term: "VDC", definition: "volts direct current" },
                { type: "acronym", term: "VFD", definition: "variable frequency drive" },
                { type: "acronym", term: "VRF", definition: "variable refrigerant flow" },
                { type: "acronym", term: "W", definition: "watt" },
                { type: "acronym", term: "w.c.", definition: "water column" },
                { type: "acronym", term: "WHMIS", definition: "Workplace Hazardous Materials Information System" }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 2: SAFETY AND HEALTHY WORKPLACE (Task A-1)
        // Exam Weight: 81% of MWA A
        // ============================================================
        {
          id: 'ch-2',
          number: 2,
          title: 'Safety on the Job',
          subtitle: 'Legal duties, lock-out, PPE, refrigerant hazards, hot work, heights and confined spaces',
          isFree: true,
          estimatedMinutes: 30,
          sections: [
            {
              id: 'ch2-s1',
              title: '2.1 Maintaining a Safe Work Environment (A-1.01)',
              content: [
                { type: "text", text: "Safety is Task A-1 of the Red Seal standard, with about 8 of the 125 exam questions. Safety thinking also appears inside questions from other tasks, especially those that ask what a mechanic should do first. This chapter uses Ontario rules; other provinces have their own legislation with similar principles." },
                { type: "table", headers: ["Law or code", "What it covers for this trade"], rows: [
                  ["Occupational Health and Safety Act (OHSA)", "Duties of employers, supervisors and workers; worker rights"],
                  ["O. Reg. 213/91 (Construction Projects)", "Fall protection, ladders, scaffolds, hoisting and electrical work on construction sites"],
                  ["O. Reg. 851 (Industrial Establishments)", "Safety requirements in plants and other industrial workplaces"],
                  ["O. Reg. 632/05 (Confined Spaces)", "Program, plan, permit, testing, attendant and rescue"],
                  ["WHMIS", "Labels, safety data sheets and training for hazardous products"],
                  ["TDG (federal)", "Transporting dangerous goods, including refrigerant and fuel gas cylinders"],
                  ["CSA B52", "Mechanical refrigeration safety, including machinery rooms"]
                ] },
                { type: "list", title: "Three Worker Rights", items: [
                  "**Right to know**: about hazards in the workplace and how to control them.",
                  "**Right to participate**: in health and safety, for example through a health and safety representative or joint committee.",
                  "**Right to refuse**: work you have reason to believe is dangerous. Report it to your supervisor or employer right away and stay available while it is investigated."
                ] },
                { type: "list", title: "Who Does What", items: [
                  "**Employer**: provides equipment, information, instruction and supervision, and takes every reasonable precaution.",
                  "**Supervisor**: makes sure workers work safely, use required protection and know about hazards.",
                  "**Worker**: works to the law, uses required PPE, reports hazards and defects, and never removes or defeats a protective device."
                ] },
                { type: "list", title: "Hazard Assessment: Before Any Task", items: [
                  "**Identify** the hazards: electrical, pressure, refrigerant, fire, height, moving parts, weather, other trades.",
                  "**Assess** how likely each one is and how severe the harm would be.",
                  "**Control** them using the hierarchy of controls below.",
                  "**Review** when conditions change: a new trade arrives, the weather turns or the job scope grows."
                ] },
                { type: "table", headers: ["Hierarchy (most to least effective)", "HVAC/R example"], rows: [
                  ["1. Elimination", "Assemble a component at ground level instead of on the roof"],
                  ["2. Substitution", "Use a press fitting instead of brazing near combustibles"],
                  ["3. Engineering controls", "Ventilation, refrigerant detectors, guardrails, fan guards"],
                  ["4. Administrative controls", "Permits, procedures, training, rotating workers in heat"],
                  ["5. PPE", "Goggles, gloves, harness, hearing protection"]
                ] },
                { type: "list", title: "After an Incident", items: [
                  "Make the scene safe without putting yourself at risk, then call emergency services and give first aid within your training.",
                  "Report to your supervisor immediately, including near misses.",
                  "For a critical injury or death, the employer must notify the Ministry and others immediately and file a written report within 48 hours. Do not disturb the scene except to save life, relieve suffering or prevent further damage."
                ] },
                { type: "callout", style: "exam-tip", text: "When a question asks what to do FIRST, look for the answer that assesses or removes the hazard before work begins. PPE is rarely the best answer when the hazard can be eliminated or isolated." }
              ]
            },
            {
              id: 'ch2-s2',
              title: '2.2 Lock-out, Tag-out and Isolation (A-1.02)',
              content: [
                { type: "text", text: "Lock-out keeps energy from reaching equipment while you work on it. Switching off a thermostat or a control circuit is not isolation: the equipment can restart, and line voltage is still present." },
                { type: "table", headers: ["Energy source", "Where you find it", "How to control it"], rows: [
                  ["Electrical", "Disconnects, control circuits fed from a separate source", "Open and lock every supply, then test"],
                  ["Stored electrical", "Run and start capacitors, VFD DC bus", "Wait the specified time, discharge by an approved method, verify"],
                  ["Pressure", "Refrigerant, nitrogen, water, steam", "Close and lock valves; recover, drain or bleed"],
                  ["Mechanical", "Fans that windmill, belts, damper springs", "Block, restrain or release the tension"],
                  ["Thermal", "Discharge lines, heaters, steam coils", "Allow to cool; insulate or guard"],
                  ["Gravity", "Suspended units, access panels, raised parts", "Block, crib or support"]
                ] },
                { type: "list", title: "Procedure", items: [
                  "Plan the job and identify every energy source from drawings, labels and a walk-down.",
                  "Notify the people affected.",
                  "Shut the equipment down using its normal stopping method.",
                  "Open disconnects and close valves to isolate each source.",
                  "Apply your own lock and tag to every isolation point. With several workers, each applies a personal lock (a multi-lock hasp or lock box).",
                  "Release or restrain stored energy.",
                  "Verify zero energy: try to start the equipment, then test with a meter."
                ] },
                { type: "list", title: "Test Before Touch: Live, Dead, Live", items: [
                  "**Live**: prove the meter works on a known energized source.",
                  "**Dead**: test the circuit phase to phase and each phase to ground.",
                  "**Live**: prove the meter again on the known source. A dead reading from a failed meter can kill."
                ] },
                { type: "list", title: "Restoring Power", items: [
                  "Remove tools, reinstall guards and panels, and check that everyone is clear.",
                  "Each worker removes only their own lock.",
                  "Notify affected people before re-energizing."
                ] },
                { type: "callout", style: "warning", text: "A variable frequency drive can hold a dangerous charge after the disconnect is open. Follow the manufacturer's discharge time and confirm with a meter. Some units also have more than one supply, so read the wiring diagram and labels." },
                { type: "callout", style: "exam-tip", text: "Opening the disconnect is not the last step. The job starts only after locking, tagging and verifying. If a question lists verification as an option, check whether the lock is already applied." }
              ]
            },
            {
              id: 'ch2-s3',
              title: '2.3 Personal Protective and Safety Equipment (A-1.03)',
              content: [
                { type: "text", text: "Choose PPE from the hazard assessment, inspect it before use and replace it when damaged." },
                { type: "table", headers: ["Protection", "Use", "Check"], rows: [
                  ["Hard hat", "Construction sites and overhead hazards", "Cracks, damaged suspension, expiry per manufacturer"],
                  ["Safety glasses or goggles", "Drilling, cutting; sealed goggles for refrigerant and chemicals", "Side protection, scratches, fit"],
                  ["Face shield", "Splash, grinding, arc flash (rated type)", "Worn with glasses or goggles, not instead of them"],
                  ["Tinted brazing eyewear", "Oxy-fuel and air-acetylene brazing", "Correct shade"],
                  ["Gloves", "Insulating, cut-resistant, chemical or cold-rated, matched to the task", "No single glove covers every hazard"],
                  ["Footwear", "CSA Grade 1 (green triangle) for construction; electrical-rated where needed", "Sole and toe condition"],
                  ["Hearing protection", "Noise at or above 85 dBA averaged over a shift", "Fit; double protection in very loud areas"],
                  ["Fall protection", "Work at heights where guardrails are not practical", "Full-body harness, lanyard, anchor"],
                  ["Respirator", "Specific airborne hazards", "Fit test, seal check, correct type"]
                ] },
                { type: "list", title: "Electrical Protection", items: [
                  "Prefer to work de-energized. Live work is restricted to specific cases and needs qualified workers and a procedure.",
                  "For testing and troubleshooting on energized equipment, use insulated gloves and tools rated for the voltage, and arc-rated clothing and face protection as the arc flash assessment requires (see CSA Z462).",
                  "Use meters with the right category (CAT) and voltage rating, and remove metal jewellery."
                ] },
                { type: "callout", style: "warning", text: "A cartridge respirator does not supply oxygen. In a refrigerant release or an oxygen-deficient space, leave, ventilate and monitor. Entry requires SCBA or supplied air and trained personnel." }
              ]
            },
            {
              id: 'ch2-s4',
              title: '2.4 Refrigerant, Gas and Chemical Hazards (A-1.01)',
              content: [
                { type: "text", text: "Refrigerants can harm you in four ways: they displace oxygen, freeze skin, burn or decompose, and in some cases poison. Read the safety data sheet (SDS) before using a product." },
                { type: "table", headers: ["Refrigerant", "Safety class", "Main hazards"], rows: [
                  ["R-134a, R-410A, R-404A", "A1", "Asphyxiation, frostbite, high pressure; toxic decomposition products in flame"],
                  ["R-32, R-454B, R-1234yf", "A2L", "The above, plus mild flammability"],
                  ["R-290 (propane)", "A3", "Highly flammable; heavier than air, collects low"],
                  ["R-717 (ammonia)", "B2L", "Toxic and corrosive, mildly flammable; lighter than air; sharp odour"],
                  ["R-744 (CO2)", "A1", "Very high pressure; toxic at high concentration; heavier than air; no odour"]
                ] },
                { type: "list", title: "Responding to a Release", items: [
                  "Leave the area and warn others.",
                  "Ventilate from a safe location and remove ignition sources if the gas is flammable.",
                  "Do not re-enter until monitoring shows it is safe.",
                  "For frostbite, warm the area gently with lukewarm water, do not rub, and get medical attention. For eyes, flush with water and get medical attention."
                ] },
                { type: "list", title: "Cylinder Handling and Transport", items: [
                  "Store and transport cylinders upright and secured, with valve protection in place.",
                  "Keep them away from heat. Never apply a torch to a cylinder, and do not let it exceed the temperature limit on its SDS (often about 52°C).",
                  "Never fill a recovery cylinder beyond 80% of its capacity; fill by weight.",
                  "Do not carry gas cylinders in an unventilated, enclosed space, and follow TDG labelling and documentation rules.",
                  "Never use oxygen or compressed air to pressure test a refrigeration system: with oil present, it can explode. Use dry nitrogen through a regulator, with a pressure relief device."
                ] },
                { type: "list", title: "WHMIS", items: [
                  "**Supplier label**: identifies the product, hazard pictograms, signal word and precautions.",
                  "**Workplace label**: needed when a product is moved into another container.",
                  "**SDS**: 16 sections, including hazards, first aid, handling, exposure controls and disposal."
                ] },
                { type: "callout", style: "warning", text: "Never heat or braze a line that still holds refrigerant. Pressure rises quickly, and flame can break refrigerants down into hydrogen fluoride and, for chlorinated types, phosgene. Recover the charge first." }
              ]
            },
            {
              id: 'ch2-s5',
              title: '2.5 Hot Work, Heights, Lifting and Confined Spaces (A-1.01)',
              content: [
                { type: "list", title: "Brazing and Hot Work", items: [
                  "Obtain a hot work permit where the site requires one.",
                  "Remove or shield combustibles, and check behind walls and above ceilings.",
                  "Keep a suitable fire extinguisher at hand, and maintain a fire watch during the work and for the required period after it.",
                  "Fit flashback arresters and inspect hoses, regulators and torch before use.",
                  "Keep oil and grease away from oxygen equipment: they can ignite violently.",
                  "Do not use free acetylene above 15 psig (about 103 kPa); it becomes unstable."
                ] },
                { type: "list", title: "Ladders and Heights", items: [
                  "In Ontario construction, fall protection is generally required where a worker could fall more than 3 m, and in certain lower situations, such as above machinery or hazardous substances.",
                  "Guardrails come first. If they are not practical, use travel restraint, then fall arrest.",
                  "Construction workers who use fall protection need approved Working at Heights training, valid for three years.",
                  "Set a straight ladder about 1 m out for every 4 m up, extend it about 0.9 m above the landing and keep three points of contact. Use a non-conductive ladder near electrical equipment."
                ] },
                { type: "list", title: "Lifting and Hoisting", items: [
                  "Get help or use equipment for heavy or awkward loads. Lift with your legs, keep the load close and do not twist.",
                  "Know the load weight and the rigging's working load limit, inspect slings and shackles, and never stand under a suspended load."
                ] },
                { type: "text", text: "A confined space is fully or partly enclosed, not designed for people to occupy continuously, and may have atmospheric hazards. Pits, tanks, crawl spaces and some plenums can qualify. Under O. Reg. 632/05, entry needs a written program, assessment, plan and entry permit, trained workers, rescue procedures and an attendant outside." },
                { type: "table", headers: ["Atmospheric test", "Ontario limit"], rows: [
                  ["Oxygen", "19.5% to 23% by volume"],
                  ["Flammable gas, inspection work only", "Less than 25% of LEL"],
                  ["Flammable gas, cold work", "Less than 10% of LEL"],
                  ["Flammable gas, hot work", "Less than 5% of LEL, with continuous monitoring and other controls"],
                  ["Toxic gases", "Within the applicable exposure limits"]
                ] },
                { type: "callout", style: "warning", text: "The attendant never enters the space to rescue. Many confined space deaths are would-be rescuers who went in without breathing apparatus. Call for trained rescue." }
              ]
            },
            {
              id: 'ch2-s6',
              title: '2.6 Healthy and Respectful Workplace (A-1.04)',
              content: [
                { type: "list", items: [
                  "**Harassment, discrimination and violence**: not permitted. OHSA requires employers to have policies and programs, and the Human Rights Code protects against discrimination.",
                  "**Reporting**: follow the employer's procedure. Reprisal for raising a safety concern is prohibited.",
                  "**Fitness for work**: fatigue, alcohol, cannabis and some medications slow judgment. Tell your supervisor if you are not fit to work safely.",
                  "**Heat and cold stress**: rooftops and freezers both carry risk. Hydrate, take breaks and watch co-workers. Confusion or fainting in heat is an emergency: call 911 and start cooling.",
                  "**Support**: an employee assistance program or a health professional can help with stress and mental health."
                ] }
              ]
            },
            {
              id: 'ch2-s7',
              title: '2.7 Work Scenarios',
              content: [
                { type: "text", text: "Work through each situation before reading the recommended action." },
                { type: "list", title: "Rooftop condenser fan motor", items: [
                  "**Situation**: the thermostat is off and you need to change the motor.",
                  "**Action**: assess the roof edge and weather, lock out the unit disconnect, verify zero voltage, discharge the capacitor and restrain the blade.",
                  "**Why**: a thermostat does not isolate power, and wind can turn the fan."
                ] },
                { type: "list", title: "Mechanical room alarm", items: [
                  "**Situation**: the refrigerant detector is alarming as you arrive.",
                  "**Action**: do not enter. Warn others, ventilate from outside and follow the site emergency plan.",
                  "**Why**: you cannot judge oxygen levels by sight or smell."
                ] },
                { type: "list", title: "Brazing near a wood frame", items: [
                  "**Situation**: a repair joint sits against wooden framing.",
                  "**Action**: recover refrigerant from the section, shield the wood, flow nitrogen, keep an extinguisher ready and complete the fire watch.",
                  "**Why**: hidden smouldering can start a fire after you leave."
                ] }
              ]
            },
            {
              id: 'ch2-s8',
              title: '2.8 Chapter Summary',
              content: [
                { type: "list", items: [
                  "Assess hazards before starting, and again when conditions change.",
                  "Prefer elimination and engineering controls over PPE.",
                  "Lock, tag, release stored energy and verify with live-dead-live.",
                  "Never heat a charged line, and never pressure test with oxygen or air.",
                  "Ventilate and monitor after a release; do not enter without proper protection.",
                  "Confined spaces need a permit, testing, an attendant and a rescue plan."
                ] }
              ]
            }
          ]
        },

        {
          id: 'ch-6',
          number: 3,
          title: 'Tools and Equipment',
          subtitle: 'Task B-4: hand, power, piping, refrigerant, evacuation, diagnostic, electrical, access, rigging and digital tools',
          isFree: true,
          estimatedMinutes: 40,
          sections: [
            {
              id: 'ch6-s1',
              title: '3.1 Hand Tools (B-4.01)',
              content: [
                { type: "text", text: "Task B-4, Uses tools and equipment, has ten sub-tasks and about 5 exam questions. Questions usually ask which tool fits a job, how to check it, or why a reading or joint went wrong." },
                { type: "table", headers: ["Tool", "Use", "What goes wrong"], rows: [
                  ["Tubing cutter", "Square cut on copper", "Tightening too fast crushes or deforms the tube; a dull wheel raises a heavy burr"],
                  ["Reamer or deburring tool", "Removes the inside burr", "Chips left in the line reach metering devices and the compressor"],
                  ["Flaring tool", "45 degree flare for flare nuts", "Split, thin or off-centre flares leak"],
                  ["Swaging tool", "Expands a tube end to make a socket joint", "Work-hardened tube can crack"],
                  ["Tube bender", "Smooth bends without fittings", "Wrong size causes kinks and flattening"],
                  ["Service valve wrench", "Operates square valve stems", "An adjustable wrench rounds the stem"],
                  ["Torque wrench", "Tightens flare nuts and terminals to specification", "Under-tight leaks; over-tight cracks the flare or strips the thread"],
                  ["Levels, hex keys, fin comb", "Setting equipment, set screws, straightening fins", "An unlevel unit drains poorly"]
                ] },
                { type: "list", title: "Good Flare Workflow", items: [
                  "Cut square and ream, holding the tube end down so chips fall out.",
                  "Slide the flare nut on before flaring.",
                  "Flare, then inspect for splits, burrs, uneven width and correct diameter.",
                  "Assemble clean and tighten to the specified torque, using two wrenches.",
                  "Leak test the joint."
                ] },
                { type: "text", text: "Inspect tools before use, keep them clean and dry, and tag and remove defective tools from service." }
              ]
            },
            {
              id: 'ch6-s4',
              title: '3.2 Portable and Stationary Power Tools (B-4.02)',
              content: [
                { type: "table", headers: ["Power source", "Examples", "Pre-use check"], rows: [
                  ["Electric (corded)", "Drills, rotary hammer, band saw, grinder", "Cord, plug and ground pin; GFCI protection"],
                  ["Battery", "Drills, press tool, saws", "Battery condition, charger, contacts"],
                  ["Pneumatic", "Nailers, drills", "Hose, couplings, pressure setting"],
                  ["Hydraulic", "Knockout punch, benders, jacks", "Fluid level and leaks"],
                  ["Gas powered", "Generators, core drills", "Fuel, oil, exhaust; never run in an enclosed space"]
                ] },
                { type: "callout", style: "warning", text: "Keep guards in place, disconnect power before changing blades or bits, and locate hidden wires and pipes before drilling or cutting. Do not run a gas-powered generator indoors: carbon monoxide can kill." }
              ]
            },
            {
              id: 'ch6-s2',
              title: '3.3 Piping and Tubing Connection Equipment (B-4.03)',
              content: [
                { type: "table", headers: ["Method", "Equipment", "Key points"], rows: [
                  ["Brazing", "Oxy-acetylene or air-acetylene torch, nitrogen regulator with flowmeter", "Flow nitrogen; heat the joint evenly and let the base metal melt the alloy"],
                  ["Soldering", "Air-fuel torch, solder and flux", "Condensate and water lines; not a substitute for brazing on refrigerant lines"],
                  ["Press or crimp", "Press tool, matched jaws, depth gauge", "Fitting must be approved for the refrigerant and pressure"],
                  ["Threading", "Pipe threader, cutting oil, reamer", "Steel gas and water piping; ream and clean"],
                  ["Welding", "Welding machine and related equipment", "Follow the required certification and procedure"]
                ] },
                { type: "list", title: "Torch Set Inspection", items: [
                  "Cylinders in good condition, within certification, upright and secured.",
                  "Regulators, gauges, hoses and valves undamaged; flashback arresters and check valves fitted.",
                  "Leak test connections with an approved soap solution, never a flame.",
                  "Close cylinder valves and bleed the lines when finished."
                ] },
                { type: "list", title: "Press Joint Workflow", items: [
                  "Cut square, deburr and clean the tube end.",
                  "Mark the insertion depth and seat the tube fully.",
                  "Use the jaw that matches the fitting and size.",
                  "Complete the full press cycle, then check the witness mark and pressure test."
                ] },
                { type: "callout", style: "warning", text: "Do not braze close to a finished press or flare joint without protecting it. Heat damages seals and can loosen the joint." }
              ]
            },
            {
              id: 'ch6-s5',
              title: '3.4 Recovery, Recycling and Charging Equipment (B-4.04)',
              content: [
                { type: "keyTerm", term: "Recovery", definition: "Removing refrigerant from a system and storing it in an external cylinder." },
                { type: "keyTerm", term: "Recycling", definition: "Cleaning recovered refrigerant on site, mainly by oil separation and filtering, for reuse as permitted." },
                { type: "keyTerm", term: "Reclaiming", definition: "Reprocessing refrigerant to a purity specification, verified by analysis." },
                { type: "table", headers: ["Equipment", "Use", "Check"], rows: [
                  ["Manifold gauge set", "Reads pressures and controls flow; blue is low side, red is high side, yellow is service", "Zero the gauges, inspect seals, rating suits the refrigerant"],
                  ["Hoses with low-loss fittings", "Connections with minimal release", "Cracks, gaskets, depressors"],
                  ["Recovery unit", "Draws out refrigerant", "Rated for the refrigerant (including A2L where needed), filter condition"],
                  ["Recovery cylinder", "Stores recovered refrigerant", "Requalification date, one refrigerant per cylinder, label"],
                  ["Weigh scale", "Charging and fill control", "Level surface, zero, battery"],
                  ["Filter-drier", "Protects equipment and system", "Replace as specified"],
                  ["Tube piercing tool", "Temporary access to a system without a port", "Remove afterwards and repair permanently"]
                ] },
                { type: "list", title: "Recovery Workflow", items: [
                  "Identify the refrigerant from the nameplate and verify it.",
                  "Choose a compatible unit and cylinder, and weigh the cylinder.",
                  "Purge hoses as the procedure allows, connect and open valves in order.",
                  "Recover liquid first where possible, then vapour, until the required pressure level is reached.",
                  "Wait and watch for a pressure rise: refrigerant boiling out of oil may need another pass.",
                  "Never exceed 80% cylinder fill. Record the weight and label the cylinder."
                ] },
                { type: "callout", style: "warning", text: "Mixing refrigerants in one cylinder creates a mixture that may not be reusable and can produce unexpected pressures. Dedicate and label cylinders." }
              ]
            },
            {
              id: 'ch6-s6',
              title: '3.5 Evacuation Equipment (B-4.05)',
              content: [
                { type: "text", text: "Evacuation removes air and moisture. A manifold compound gauge is too coarse to prove a deep vacuum, so use an electronic micron gauge." },
                { type: "table", headers: ["Equipment", "Good practice"], rows: [
                  ["Two-stage vacuum pump", "Fill with clean pump oil; change it when contaminated and after wet systems; use the gas ballast as directed"],
                  ["Micron gauge", "Connect at the system, away from the pump, with an isolation valve; keep oil out of the sensor"],
                  ["Vacuum-rated hoses or manifold", "Short and large diameter for faster pull-down"],
                  ["Valve core removal tool", "Removes the restriction and allows isolation"],
                  ["Cold trap", "Captures moisture before it reaches the pump"]
                ] },
                { type: "table", headers: ["After isolating the pump", "Likely meaning", "Next step"], rows: [
                  ["Holds below the target", "Dry and tight", "Proceed"],
                  ["Rises, then levels off", "Moisture or refrigerant still boiling out", "Continue evacuating; consider breaking with dry nitrogen"],
                  ["Keeps rising toward atmosphere", "Leak in the system or your connections", "Check hoses and fittings, pressure test, repair"],
                  ["Will not pull down", "Leak, contaminated pump oil or restriction", "Test the pump and gauge alone first"]
                ] },
                { type: "callout", style: "exam-tip", text: "Levels off means moisture; keeps climbing means leak. Also remember that a vacuum pump is not a recovery machine: recover the refrigerant before evacuating." }
              ]
            },
            {
              id: 'ch6-s7',
              title: '3.6 Diagnostic and Measuring Tools (B-4.06)',
              content: [
                { type: "table", headers: ["Instrument", "Measures", "Common error"], rows: [
                  ["Multimeter", "Voltage, resistance, capacitance, microamps", "Measuring resistance on a live circuit, or wrong lead jacks"],
                  ["Clamp meter", "Current", "Clamping around more than one conductor, so currents cancel"],
                  ["Pipe clamp thermometer", "Line temperature for superheat and subcooling", "Dirty pipe, poor contact or uninsulated probe"],
                  ["Manometer", "Gas pressure and air static pressure", "Not zeroed; hoses on the wrong ports"],
                  ["Anemometer or flow hood", "Air velocity or volume", "Too few readings across the area"],
                  ["Hygrometer or psychrometer", "Humidity, wet-bulb temperature", "Dry wick or insufficient air movement"],
                  ["Electronic leak detector", "Refrigerant leaks", "Moving the probe too fast; wrong sensor type"],
                  ["Calipers and micrometers", "Tube, shaft and part dimensions", "Not zeroed; dirty jaws"],
                  ["Thermal imager", "Surface temperature patterns", "Reflective metal gives false readings"]
                ] },
                { type: "list", title: "Leak Search Workflow", items: [
                  "Look for oil stains, especially at joints, flares, valve stems and coil bends.",
                  "Calibrate or check the detector and reduce drafts.",
                  "Move the probe slowly around the whole joint, checking low for heavier-than-air refrigerants.",
                  "Confirm the location with bubble solution.",
                  "Repair, then pressure test and evacuate."
                ] },
                { type: "text", text: "Verify calibration on a schedule. Check probes, leads and batteries before trusting a reading." }
              ]
            },
            {
              id: 'ch6-s8',
              title: '3.7 Electrical Tools and Equipment (B-4.07)',
              content: [
                { type: "table", headers: ["Tool", "Use"], rows: [
                  ["Insulated hand tools", "Work near electrical parts"],
                  ["Wire strippers and crimpers", "Terminations without nicked strands or loose lugs"],
                  ["Knockout punch and conduit bender", "Box openings and conduit routing"],
                  ["Fish tape", "Pulling conductors"],
                  ["Torque screwdriver or wrench", "Terminals tightened to specification"],
                  ["Megohmmeter", "Insulation resistance of motor and compressor windings"]
                ] },
                { type: "list", title: "Compressor Insulation Test", items: [
                  "Lock out, verify zero voltage and disconnect the compressor leads and electronics.",
                  "Test each terminal to ground with the voltage the manufacturer specifies.",
                  "Compare readings with the manufacturer limits and earlier results, allowing for temperature and refrigerant in the oil.",
                  "Discharge the windings after the test."
                ] },
                { type: "callout", style: "warning", text: "Never megger or energize a compressor that is under vacuum: the windings can arc and fail. Know the limits on electrical work that apply to your certification." }
              ]
            },
            {
              id: 'ch6-s9',
              title: '3.8 Access Equipment (B-4.08)',
              content: [
                { type: "table", headers: ["Equipment", "Check before use"], rows: [
                  ["Ladder", "Rails, rungs, feet, rating; non-conductive near electricity"],
                  ["Scaffold", "Sound footing, level, bracing, full decking, guardrails"],
                  ["Elevating work platform", "Daily inspection, operator training, controls, overhead hazards"],
                  ["Staging", "Plank grade, support spacing and load"]
                ] },
                { type: "text", text: "Check inspection dates, ground conditions, power lines, weather and load limits. Tag defective equipment and do not use it. See Chapter 2 for fall protection." }
              ]
            },
            {
              id: 'ch6-s3',
              title: '3.9 Rigging, Hoisting and Lifting (B-4.09)',
              content: [
                { type: "keyTerm", term: "Working Load Limit (WLL)", definition: "The maximum load a piece of rigging is authorized to carry in a stated configuration." },
                { type: "text", text: "Equipment includes slings, shackles, chain falls, come-alongs, jacks, hoists, spreader bars and gantries. The weakest component sets the capacity of the whole rigging assembly." },
                { type: "table", headers: ["Sling angle from horizontal", "Capacity compared with vertical"], rows: [
                  ["90 degrees", "100%"],
                  ["60 degrees", "87%"],
                  ["45 degrees", "71%"],
                  ["30 degrees", "50%"]
                ] },
                { type: "text", text: "Worked example: a balanced 400 kg unit hangs on two slings at 45 degrees from horizontal. Each sling supports 200 kg vertically, but its tension is 200 divided by 0.707, about 283 kg." },
                { type: "list", title: "Lift Workflow", items: [
                  "Confirm the weight and centre of gravity from the manufacturer data.",
                  "Select and inspect the rigging; remove damaged items from service.",
                  "Use the lifting points provided and protect slings from sharp edges.",
                  "Agree on one signaller and clear the area.",
                  "Lift a few centimetres, check balance, then continue using tag lines."
                ] },
                { type: "callout", style: "warning", text: "Never stand or reach under a suspended load. Do not lift a unit by its refrigerant piping or connections." }
              ]
            },
            {
              id: 'ch6-s10',
              title: '3.10 Digital Technology (B-4.10)',
              content: [
                { type: "table", headers: ["Technology", "Use"], rows: [
                  ["Smart probes and digital manifolds", "Live superheat, subcooling and logged readings"],
                  ["Laptop, tablet or phone", "Manuals, configuration software, service records"],
                  ["DDC controllers and PLCs", "Setpoints, sequences, alarms and trends"],
                  ["Communication protocols (BACnet, Modbus)", "Data exchange between controllers"],
                  ["User interface modules", "Fault codes and settings at the equipment"]
                ] },
                { type: "list", title: "Before Changing a Controller", items: [
                  "Back up the current program and settings.",
                  "Record alarms and trend data.",
                  "Change one thing at a time and note it.",
                  "Test the sequence and remove any overrides."
                ] },
                { type: "callout", style: "exam-tip", text: "A trend log helps find intermittent faults that a single reading misses. A forgotten override is a common cause of a system that ignores its schedule." }
              ]
            },
            {
              id: 'ch6-s11',
              title: '3.11 Scenarios and Summary',
              content: [
                { type: "table", headers: ["Situation", "Likely cause", "Action"], rows: [
                  ["Superheat reading changes when the probe is touched", "Poor probe contact", "Clean the pipe, reseat and insulate the probe"],
                  ["Flare leaks soon after installation", "Burr, off-centre flare or wrong torque", "Cut off, remake and torque correctly"],
                  ["Vacuum gauge rises and then stops", "Moisture in the system", "Keep evacuating and check pump oil"],
                  ["Clamp meter reads near zero on a running unit", "Jaw around two conductors", "Clamp one conductor only"]
                ] },
                { type: "list", items: [
                  "Match the tool to the refrigerant, pressure and task.",
                  "Inspect before use and tag defects.",
                  "Recover before opening, and evacuate with a micron gauge.",
                  "A reading is only as good as the instrument, its placement and its calibration."
                ] }
              ]
            }
          ]
        },


        // ============================================================
        // CHAPTER 3: CONTINUOUS LEARNING (Task A-2)
        // Exam Weight: 9% of MWA A
        // ============================================================
        {
          id: 'ch-3',
          number: 4,
          title: 'Organizing Work, Communication and Learning',
          subtitle: 'Drawings, documentation and job planning, plus communication, mentoring and continuous learning',
          isFree: false,
          estimatedMinutes: 35,
          sections: [
            {
              id: 'ch3-s1',
              title: '4.1 Drawings and Specifications (B-5.01)',
              content: [
                { type: "text", text: "This chapter covers Task B-5, Organizes work (part of Routine Trade Activities), with Tasks A-2 and A-3. Together they account for about 6 exam questions, most of them from B-5." },
                { type: "table", headers: ["Drawing", "What you take from it"], rows: [
                  ["Architectural", "Room layout, walls, ceilings, roof, elevations"],
                  ["Mechanical", "Equipment, ductwork, piping, equipment schedules"],
                  ["Electrical", "Power supply, disconnects, panel locations"],
                  ["Structural", "Beams, roof framing, load limits, openings"],
                  ["Shop drawings", "Manufacturer or fabricator details for a specific item"],
                  ["As-built", "What was actually installed, including field changes"],
                  ["Piping and instrumentation (P&ID)", "Components, piping connections and controls, not physical distances"],
                  ["Wiring diagrams and schematics", "Ladder diagrams show circuit logic; connection diagrams show terminals and wire routes"]
                ] },
                { type: "list", title: "Views and Scale", items: [
                  "**Plan**: looking down from above.",
                  "**Elevation**: looking at a face from the side.",
                  "**Section**: a cut through to show the inside.",
                  "**Detail**: an enlarged view of one area.",
                  "**Scale**: written dimensions govern; do not scale a drawing when a dimension is given."
                ] },
                { type: "text", text: "Scale example: on a 1:50 drawing, a duct run measuring 120 mm on paper is 120 × 50 = 6,000 mm, or 6 m." },
                { type: "table", headers: ["Convert", "Multiply by"], rows: [
                  ["inches to millimetres", "25.4"],
                  ["feet to metres", "0.3048"],
                  ["pounds to kilograms", "0.4536"],
                  ["psi to kPa", "6.895"],
                  ["tons of refrigeration to Btu/h", "12,000"],
                  ["tons of refrigeration to kW", "3.517"]
                ] },
                { type: "text", text: "For temperature, °C = (°F − 32) ÷ 1.8. A temperature difference such as superheat converts by dividing by 1.8 only: 10°F of superheat is about 5.6°C." },
                { type: "callout", style: "exam-tip", text: "Do not subtract 32 when converting a temperature difference. This is an easy way to turn a correct method into a wrong answer." }
              ]
            },
            {
              id: 'ch3-s2',
              title: '4.2 Reference Material and Documentation (B-5.02)',
              content: [
                { type: "table", headers: ["Source", "Use it for"], rows: [
                  ["Manufacturer instructions", "Installation limits, charging method, torque, clearances, warranty terms"],
                  ["Equipment nameplate", "Model and serial, refrigerant and charge, voltage, MCA, MOP, design pressures"],
                  ["Codes and regulations", "CSA B52, electrical and gas codes, building code, halocarbon rules"],
                  ["P/T chart", "Saturation temperature at a given pressure for a specific refrigerant"],
                  ["Pressure-enthalpy chart", "Cycle analysis: state of the refrigerant, capacity and compression work"],
                  ["Pipe and duct sizing tables", "Sizes that limit pressure drop and keep velocity suitable"],
                  ["Safety data sheets", "Hazards and first aid"]
                ] },
                { type: "list", title: "Using a P/T Chart", items: [
                  "Confirm the refrigerant from the nameplate.",
                  "Check whether the chart and gauge use gauge or absolute pressure.",
                  "For blends with glide, use dew point for superheat and bubble point for subcooling."
                ] },
                { type: "list", title: "Records to Keep", items: [
                  "**Service report**: complaint, readings as found, cause, repair, readings as left.",
                  "**Refrigerant records**: amounts added, recovered and discharged, as regulations require.",
                  "**Equipment log**: history that shows trends and repeat faults.",
                  "**Warranty claim**: model, serial, install date, failure description and the failed part if requested."
                ] },
                { type: "callout", style: "exam-tip", text: "When a question asks which source to use, the manufacturer instructions and nameplate usually govern equipment-specific values, while codes set the legal minimum." }
              ]
            },
            {
              id: 'ch3-s3',
              title: '4.3 Planning the Job (B-5.03)',
              content: [
                { type: "list", title: "Planning Workflow", items: [
                  "Define the scope from drawings, specifications, work order and a site visit.",
                  "Identify hazards and the permits, certificates and inspections required.",
                  "Prepare the material list and confirm lead times.",
                  "Arrange tools, lifting equipment, access equipment and enough qualified people.",
                  "Schedule deliveries, site access, power shutdowns and other trades.",
                  "Confirm with the client, then track progress and record changes.", "Identify the critical path: tasks that delay the whole job if they slip, such as setting and flashing a roof curb before the crane lifts a rooftop unit.", "On larger projects, resolve clashes with structure, plumbing and electrical using coordinated drawings or Building Information Modelling (BIM)."
                ] },
                { type: "table", headers: ["Item to plan", "Question to ask"], rows: [
                  ["Materials", "Right refrigerant, oil, sizes and quantities, with spares?"],
                  ["Delivery and storage", "Where will it sit, protected from weather, damage and theft?"],
                  ["Transport", "Are cylinders secured and ventilated, and compressors upright?"],
                  ["People", "Who is certified for the task, and who supervises apprentices?"],
                  ["Coordination", "What must another trade finish first?"],
                  ["Occupants", "Will cooling, heating or refrigeration be interrupted? Is temporary capacity needed?"]
                ] },
                { type: "text", text: "Scenario: a walk-in freezer compressor must be replaced. Before ordering the crew, confirm the replacement model and oil, arrange temporary product storage, check access and lifting, plan recovery cylinders, filter-driers and nitrogen, and agree on downtime with the customer." }
              ]
            },
            {
              id: 'ch3-s4',
              title: '4.4 Communication (A-3.01)',
              content: [
                { type: "list", title: "Effective Communication", items: [
                  "**Listen actively**: let the person finish, then restate the main points.",
                  "**Confirm**: ask questions and repeat safety-critical instructions back.",
                  "**Use correct terms** with tradespeople and plain language with clients.",
                  "**Watch non-verbal cues** and use agreed hand signals or radios where noise is high.",
                  "**Write professionally**: facts, dates, readings and next steps.",
                  "**Receive feedback** calmly and correct the work."
                ] },
                { type: "table", headers: ["Situation", "Good response"], rows: [
                  ["Client reports a room is warm", "Ask when it happens, what changed and which areas; then measure"],
                  ["You are unsure how to do a task", "Say so before starting and ask for guidance"],
                  ["Another trade blocks your pipe route", "Raise it early with the site lead and record the agreed change"],
                  ["Repair costs more than expected", "Explain the findings and options and get approval before continuing"],
                  ["Older unit fails often", "Present repair and energy-efficient replacement options with their advantages"]
                ] }
              ]
            },
            {
              id: 'ch3-s5',
              title: '4.5 Mentoring Apprentices (A-3.02)',
              content: [
                { type: "list", title: "A Simple Lesson", items: [
                  "State the objective and why it matters.",
                  "Link it to what the learner already knows.",
                  "Demonstrate, explaining the safety points.",
                  "Set up safe conditions and let the learner practise.",
                  "Ask questions and give specific, supportive feedback.",
                  "Reduce supervision as competence grows, and record progress."
                ] },
                { type: "table", headers: ["Learning preference", "Helpful method"], rows: [
                  ["Visual", "Diagrams, demonstrations, photos"],
                  ["Auditory", "Explanation and discussion"],
                  ["Hands-on", "Guided practice with tools"]
                ] },
                { type: "text", text: "Most people learn best from a mix. A mentor also supports accommodations, encourages completion of in-school training and assesses whether the apprentice suits the trade during probation." },
                { type: "text", text: "Example: instead of saying a flare is bad, say it is wider on one side, show the cause, and have the apprentice make another." }
              ]
            },
            {
              id: 'ch3-s6',
              title: '4.6 Continuous Learning (A-2.01 and A-2.02)',
              content: [
                { type: "list", title: "Development Plan", items: [
                  "Identify gaps from job experience, feedback and new equipment.",
                  "Set short-term and long-term goals.",
                  "Choose resources: manufacturer courses, college programs, trade associations, journals.",
                  "Keep a portfolio of certificates and training.",
                  "Review the plan regularly."
                ] },
                { type: "table", headers: ["Emerging area", "Why it matters"], rows: [
                  ["Lower-GWP and A2L refrigerants", "New tools, procedures and safety requirements"],
                  ["CO2, hydrocarbon and ammonia systems", "Different pressures and hazards"],
                  ["Cold-climate and variable capacity heat pumps", "Different sizing, charging and diagnostics"],
                  ["Connected controls and remote monitoring", "Fault detection and energy management"]
                ] },
                { type: "text", text: "Share what you learn with colleagues and clients, and check claims against manufacturer and code sources." }
              ]
            },
            {
              id: 'ch3-s7',
              title: '4.7 Chapter Summary',
              content: [
                { type: "list", items: [
                  "Read all related drawings; written dimensions govern.",
                  "Use nameplate and manufacturer data for equipment values.",
                  "Plan materials, permits, people, access and coordination before starting.",
                  "Listen, confirm and record.",
                  "Teach by showing, practising and giving feedback.",
                  "Keep learning as refrigerants and controls change."
                ] }
              ]
            }
          ]
        },


      ]
    },

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 2
    // Based on: RSOS 2024 (MWA B: Performs Routine Trade Activities)
    // ============================================================
    {
      id: 'part-2',
      number: 2,
      title: 'Routine Trade Activities',
      description: 'The physical execution of the trade: piping, refrigerants, and job-site preparation.',
      weight: '20 questions (16% of Total Exam)',

      chapters: [



        {
          id: 'ch-26',
          number: 5,
          title: 'Refrigeration Cycle and Core Theory',
          subtitle: 'Heat, pressure, the four components, pressure-enthalpy analysis, superheat, subcooling, heat pumps and psychrometrics',
          isFree: false,
          estimatedMinutes: 60,
          sections: [
            {
              id: 'ch26-s1',
              title: '5.1 Heat, Temperature and Pressure',
              content: [
                { type: "text", text: "A refrigeration system does not create cold. It moves heat from a place where it is not wanted to a place where it can be rejected. This chapter is the foundation for commissioning and troubleshooting questions throughout the exam." },
                { type: "table", headers: ["Term", "Meaning", "Example"], rows: [
                  ["Sensible heat", "Changes temperature without changing state", "Warming liquid water"],
                  ["Latent heat", "Changes state without changing temperature (for a pure substance)", "Boiling water at its boiling point"],
                  ["Specific heat", "Heat needed to change one unit of mass by one degree", "Water is about 4.19 kJ/kg·°C"],
                  ["Saturation temperature", "Temperature at which a fluid boils or condenses at a given pressure", "Read from a P/T chart"],
                  ["Ton of refrigeration", "12,000 Btu/h or about 3.517 kW", "A 3 ton unit moves 36,000 Btu/h"]
                ] },
                { type: "list", title: "Rules to Remember", items: [
                  "Heat flows from warmer to cooler.",
                  "Raising the pressure raises the boiling and condensing temperature; lowering it lowers them.",
                  "A large amount of heat is absorbed or released during a change of state.",
                  "Absolute pressure = gauge pressure + atmospheric pressure (about 101.3 kPa or 14.7 psi)."
                ] },
                { type: "text", text: "Heat transfers by conduction (through a tube wall), convection (moving air or water) and radiation (sun on a rooftop unit). The rate increases with larger surface area and larger temperature difference, and falls when surfaces are dirty." },
                { type: "text", text: "Sensible heat calculation: Q = mass × specific heat × temperature change. Cooling 100 kg of water by 10°C removes about 100 × 4.19 × 10 = 4,190 kJ." }
              ]
            },
            {
              id: 'ch26-s2',
              title: '5.2 The Basic Refrigeration Cycle',
              content: [
                { type: "table", headers: ["Component", "What happens", "State in", "State out"], rows: [
                  ["Compressor", "Raises pressure and temperature; circulates refrigerant", "Low-pressure superheated vapour", "High-pressure superheated vapour"],
                  ["Condenser", "Rejects heat: desuperheats, condenses, subcools", "High-pressure vapour", "High-pressure subcooled liquid"],
                  ["Metering device", "Drops pressure and controls flow", "Subcooled liquid", "Low-pressure liquid and vapour mixture"],
                  ["Evaporator", "Absorbs heat: boils the liquid, then superheats the vapour", "Low-pressure mixture", "Low-pressure superheated vapour"]
                ] },
                { type: "list", title: "Lines and Sides", items: [
                  "**Discharge line**: compressor to condenser; hot, high-pressure vapour.",
                  "**Liquid line**: condenser to metering device; warm, high-pressure liquid.",
                  "**Suction line**: evaporator to compressor; cool, low-pressure vapour.",
                  "**High side** runs from the compressor discharge to the metering device inlet; **low side** from the metering device outlet to the compressor suction."
                ] },
                { type: "text", text: "Trace a system by asking two questions at each point: is the pressure high or low, and is the refrigerant liquid, vapour or both? Most diagnostic reasoning starts there." },
                { type: "callout", style: "exam-tip", text: "Pressure changes mainly at two places: the compressor raises it and the metering device lowers it. The evaporator and condenser change the state of the refrigerant, with only small pressure drops." }
              ]
            },
            {
              id: 'ch26-s3',
              title: '5.3 Superheat and Subcooling',
              content: [
                { type: "keyTerm", term: "Superheat", definition: "The temperature of a vapour above its saturation temperature at the measured pressure." },
                { type: "keyTerm", term: "Subcooling", definition: "The temperature of a liquid below its saturation temperature at the measured pressure." },
                { type: "list", title: "Formulas", items: [
                  "Superheat = suction line temperature − evaporator saturation temperature.",
                  "Subcooling = condensing saturation temperature − liquid line temperature."
                ] },
                { type: "table", headers: ["Worked example (R-410A)", "Superheat", "Subcooling"], rows: [
                  ["Gauge pressure", "118 psig (about 814 kPa)", "365 psig (about 2,517 kPa)"],
                  ["Saturation temperature from P/T chart", "40°F", "110°F"],
                  ["Measured line temperature", "52°F", "98°F"],
                  ["Result", "52 − 40 = 12°F (6.7 K)", "110 − 98 = 12°F (6.7 K)"]
                ] },
                { type: "table", headers: ["Reading", "What it tells you"], rows: [
                  ["High superheat", "Evaporator is starved: low charge, restriction or underfeeding metering device (heavy load can also raise it)"],
                  ["Low or zero superheat", "Liquid may reach the compressor: overfeeding, overcharge on a fixed orifice, or low evaporator airflow"],
                  ["High subcooling", "Liquid backing up in the condenser: overcharge or a restriction"],
                  ["Low subcooling", "Not enough liquid in the condenser: low charge is a common cause"]
                ] },
                { type: "text", text: "Two kinds of superheat matter. **Evaporator superheat** is measured at the evaporator outlet and shows how the metering device is feeding. **Total (compressor) superheat** is measured near the compressor inlet and shows whether the compressor is protected." },
                { type: "text", text: "Charging method depends on the metering device: a fixed orifice system is normally charged by superheat using the manufacturer chart, and a TXV system by subcooling." },
                { type: "callout", style: "warning", text: "Liquid returning to the compressor (floodback) washes oil from bearings and can break valves or scrolls. Do not add refrigerant until airflow, coils and metering device operation are checked." }
              ]
            },
            {
              id: 'ch26-s4',
              title: '5.4 Pressure-Enthalpy Diagrams',
              content: [
                { type: "text", text: "A pressure-enthalpy (P-H) diagram plots pressure on the vertical axis and enthalpy, the heat content per kilogram, on the horizontal axis. The dome shows where liquid and vapour exist together: left of it is subcooled liquid, right of it is superheated vapour." },
                { type: "table", headers: ["Process", "Line on the diagram", "What changes"], rows: [
                  ["1 to 2: compression", "Up and to the right", "Pressure and enthalpy rise"],
                  ["2 to 3: condensing", "Right to left, nearly level", "Heat rejected"],
                  ["3 to 4: expansion", "Straight down", "Pressure falls; enthalpy stays the same"],
                  ["4 to 1: evaporation", "Left to right, nearly level", "Heat absorbed"]
                ] },
                { type: "text", text: "Worked example with rounded, illustrative values: h1 (compressor inlet) = 425 kJ/kg, h2 (discharge) = 460 kJ/kg, h3 and h4 = 260 kJ/kg, mass flow = 0.05 kg/s." },
                { type: "table", headers: ["Quantity", "Calculation", "Result"], rows: [
                  ["Net refrigeration effect", "h1 − h4 = 425 − 260", "165 kJ/kg"],
                  ["Compression work", "h2 − h1 = 460 − 425", "35 kJ/kg"],
                  ["Heat rejected", "h2 − h3 = 460 − 260", "200 kJ/kg"],
                  ["Capacity", "0.05 × 165", "8.25 kW (about 2.3 tons)"],
                  ["COP (cooling)", "165 ÷ 35", "about 4.7"],
                  ["EER equivalent", "4.7 × 3.412", "about 16"]
                ] },
                { type: "text", text: "Notice that heat rejected (200) equals heat absorbed (165) plus compression work (35). This example describes the cycle only; real system efficiency is lower because of fan, pump and motor losses." },
                { type: "text", text: "Compression ratio = absolute discharge pressure ÷ absolute suction pressure. In the R-410A example above: (365 + 14.7) ÷ (118 + 14.7) = about 2.9. A higher ratio means less capacity and a hotter discharge." },
                { type: "callout", style: "exam-tip", text: "Always convert to absolute pressure before calculating compression ratio. Dividing gauge pressures gives the wrong answer." }
              ]
            },
            {
              id: 'ch26-s5',
              title: '5.5 Compressors and Condensers',
              content: [
                { type: "table", headers: ["Compressor", "How it works", "Typical use", "Watch for"], rows: [
                  ["Reciprocating", "Pistons with suction and discharge valves", "Commercial refrigeration", "Broken or leaking valves from liquid slugging"],
                  ["Scroll", "One orbiting spiral against a fixed spiral", "Residential and commercial AC and heat pumps", "Reverse rotation on three-phase units"],
                  ["Rotary", "Rolling piston or vanes", "Small and ductless units", "Liquid return; usually protected by an accumulator"],
                  ["Screw", "Meshing rotors", "Large chillers and industrial", "Oil management"],
                  ["Centrifugal", "High-speed impeller", "Large chillers", "Surge at low load or high lift"]
                ] },
                { type: "text", text: "Hermetic compressors are sealed in a welded shell, semi-hermetic ones can be opened for service, and open-drive compressors have an external motor and a shaft seal that can leak." },
                { type: "table", headers: ["Condenser", "Rejects heat to", "Maintenance focus"], rows: [
                  ["Air-cooled", "Outdoor air", "Clean coil, fan motor and blade, clearances"],
                  ["Water-cooled", "Water loop or once-through water", "Scale, flow, water treatment"],
                  ["Evaporative or cooling tower", "Evaporating water and air", "Treatment, drift, biological growth including Legionella"]
                ] },
                { type: "text", text: "In low outdoor temperatures, head pressure can fall too far to feed the metering device. Head pressure controls such as fan cycling, variable speed fans or condenser flooding valves keep it up." }
              ]
            },
            {
              id: 'ch26-s6',
              title: '5.6 Metering Devices and Evaporators',
              content: [
                { type: "table", headers: ["Metering device", "Control", "Notes"], rows: [
                  ["Capillary tube", "None: fixed tube", "Small appliances; charge is critical; pressures equalize when off"],
                  ["Fixed orifice or piston", "None: fixed opening", "Superheat varies with load and weather"],
                  ["Thermostatic expansion valve (TXV)", "Maintains superheat", "Uses a sensing bulb"],
                  ["Electronic expansion valve (EEV)", "Controller drives the valve from sensor inputs", "Precise over a wide load range"],
                  ["Float valve", "Maintains liquid level", "Flooded evaporators"]
                ] },
                { type: "text", text: "Three forces act on a TXV. Bulb pressure pushes it open; evaporator pressure and the spring push it closed. An externally equalized TXV senses pressure at the evaporator outlet, which compensates for pressure drop through the coil and distributor." },
                { type: "list", title: "TXV Checks", items: [
                  "Bulb firmly clamped on a clean, straight section of suction line, positioned as the manufacturer directs, and insulated.",
                  "Equalizer line connected and not capped.",
                  "Inlet screen clear and solid liquid at the inlet.",
                  "A lost bulb charge closes the valve and causes very high superheat."
                ] },
                { type: "text", text: "A **direct expansion (DX)** evaporator leaves the outlet refrigerant superheated. A **flooded** evaporator stays largely full of liquid and separates vapour in a drum or accumulator. Low airflow or a dirty coil lowers suction pressure and temperature and can cause icing." }
              ]
            },
            {
              id: 'ch26-s7',
              title: '5.7 Accessories and Controls',
              content: [
                { type: "table", headers: ["Component", "Location", "Purpose"], rows: [
                  ["Oil separator", "Discharge line", "Returns oil to the compressor"],
                  ["Receiver", "After the condenser", "Stores liquid as demand changes"],
                  ["Filter-drier", "Usually liquid line", "Removes moisture, acid and debris"],
                  ["Sight glass and moisture indicator", "Liquid line", "Shows flashing and moisture"],
                  ["Solenoid valve", "Liquid line", "Stops flow, used for pumpdown"],
                  ["Accumulator", "Suction line near compressor", "Catches liquid before it reaches the compressor"],
                  ["Crankcase heater", "Compressor sump", "Limits refrigerant migration into oil"],
                  ["Low and high pressure controls", "Suction and discharge", "Cycling and safety shutdown"]
                ] },
                { type: "text", text: "In a **pumpdown** cycle, the thermostat closes the liquid line solenoid, the compressor moves refrigerant into the condenser and receiver, and the low pressure control stops the compressor." },
                { type: "text", text: "Oils must match the refrigerant and compressor. POE oil, common with HFCs, absorbs moisture quickly, so keep containers and systems closed. Follow the manufacturer on oil type." },
                { type: "callout", style: "warning", text: "Never bypass or jumper a high pressure or other safety control to keep equipment running. Find out why it opened." }
              ]
            },
            {
              id: 'ch26-s8',
              title: '5.8 Heat Pumps and Defrost',
              content: [
                { type: "text", text: "A heat pump uses a four-way reversing valve to swap the roles of the indoor and outdoor coils. In heating, the outdoor coil is the evaporator and the indoor coil is the condenser. The compressor still draws from the suction port and discharges to the discharge port." },
                { type: "text", text: "Check valves or bi-flow devices let refrigerant meter correctly in both directions. Capacity falls as the outdoor temperature drops, so many systems have auxiliary heat." },
                { type: "table", headers: ["Defrost method", "How it works", "Common use"], rows: [
                  ["Off-cycle", "Compressor stops and fans move air above freezing", "Medium temperature coolers"],
                  ["Electric", "Heaters melt the frost", "Low temperature freezers"],
                  ["Hot gas", "Discharge gas warms the coil", "Supermarket and industrial systems"],
                  ["Reverse cycle", "System briefly switches to cooling", "Air-source heat pumps"]
                ] },
                { type: "text", text: "Defrost can start on time and temperature or on demand from sensors. It should end on coil temperature or pressure, with a time limit as backup, followed by drain time and a fan delay." },
                { type: "list", title: "Frozen Freezer Coil: What to Check", items: [
                  "Defrost timer or board and its settings.",
                  "Heaters for continuity and current draw.",
                  "Termination and fan delay controls.",
                  "Drain line and drain heater.",
                  "Door seals and air infiltration."
                ] }
              ]
            },
            {
              id: 'ch26-s9',
              title: '5.9 Air, Water and Psychrometrics',
              content: [
                { type: "table", headers: ["Property", "Meaning"], rows: [
                  ["Dry-bulb temperature", "Ordinary air temperature"],
                  ["Wet-bulb temperature", "Temperature read with a wetted sensor in moving air; reflects moisture"],
                  ["Dew point", "Temperature at which condensation begins"],
                  ["Relative humidity", "Moisture present compared with the maximum at that temperature"],
                  ["Enthalpy", "Total heat content of the air"]
                ] },
                { type: "table", headers: ["Process", "Dry-bulb", "Moisture content"], rows: [
                  ["Sensible heating", "Rises", "Unchanged"],
                  ["Sensible cooling", "Falls", "Unchanged"],
                  ["Cooling and dehumidifying", "Falls", "Falls"],
                  ["Humidifying", "Depends on method", "Rises"]
                ] },
                { type: "table", headers: ["Capacity formula", "Imperial", "Metric"], rows: [
                  ["Sensible, air", "Btu/h = 1.08 × CFM × ΔT°F", "W = 1.23 × L/s × ΔT°C"],
                  ["Total, air", "Btu/h = 4.5 × CFM × Δh (Btu/lb)", "kW = 1.2 × m³/s × Δh (kJ/kg)"],
                  ["Water", "Btu/h = 500 × gpm × ΔT°F", "kW = 4.19 × L/s × ΔT°C"]
                ] },
                { type: "text", text: "Example: 1,200 CFM cooled by 20°F removes 1.08 × 1,200 × 20 = 25,920 Btu/h of sensible heat. These constants assume standard air and plain water; altitude and glycol change them." }
              ]
            },
            {
              id: 'ch26-s10',
              title: '5.10 Diagnostic Scenarios and Summary',
              content: [
                { type: "list", title: "Diagnostic Workflow", items: [
                  "Get the complaint and history.",
                  "Check the basics: power, filters, coils, fans and controls.",
                  "Measure pressures, line temperatures, air temperatures and current with the system running steadily.",
                  "Calculate superheat and subcooling.",
                  "Find the cause, repair it and verify operation."
                ] },
                { type: "table", headers: ["Readings", "Likely problem", "Confirm by"], rows: [
                  ["Low suction, high superheat, low subcooling", "Low charge", "Leak search"],
                  ["Low suction, high superheat, normal to high subcooling", "Liquid line restriction or TXV underfeeding", "Temperature drop across drier; TXV checks"],
                  ["Low suction, low superheat", "Low evaporator load or airflow", "Filter, coil, blower and air temperature split"],
                  ["High head pressure, high subcooling", "Overcharge or non-condensables", "Coil condition, then standing pressure against ambient"],
                  ["High suction, low head, low current", "Weak compressor or internal bypass", "Manufacturer performance data"]
                ] },
                { type: "callout", style: "exam-tip", text: "Use superheat and subcooling together. A single pressure reading rarely identifies a fault." },
                { type: "list", title: "Summary", items: [
                  "The system moves heat: absorbed in the evaporator, rejected in the condenser.",
                  "Superheat uses the suction side; subcooling uses the liquid side.",
                  "Expansion happens at constant enthalpy.",
                  "Check airflow and load before adjusting charge."
                ] }
              ]
            }
          ]
        },


        {
          id: 'ch-27',
          number: 6,
          title: 'Electrical Theory and Field Wiring',
          subtitle: 'Circuits, motors, capacitors, controls, schematics, field wiring (B-7.05) and electrical fault finding',
          isFree: false,
          estimatedMinutes: 60,
          sections: [
            {
              id: 'ch27-s1',
              title: '6.1 Electrical Fundamentals',
              content: [
                { type: "text", text: "Many HVAC/R faults are electrical. You need a few relationships, a clear picture of how a circuit works and a safe method of testing." },
                { type: "table", headers: ["Quantity", "Unit", "Meaning"], rows: [
                  ["Voltage (E or V)", "volt", "Electrical pressure between two points"],
                  ["Current (I)", "ampere", "Rate of flow"],
                  ["Resistance (R)", "ohm", "Opposition to flow"],
                  ["Power (P)", "watt", "Rate of energy use"],
                  ["Capacitance (C)", "microfarad (µF)", "Ability to store charge"]
                ] },
                { type: "list", title: "Formulas", items: [
                  "Ohm's law: V = I × R. A 24 V coil circuit with 60 ohms of resistance draws 0.4 A.",
                  "Power, DC or resistive AC: P = V × I. A 240 V heater drawing 20 A uses 4,800 W.",
                  "Single phase motor: P = V × I × power factor.",
                  "Three phase: P = 1.732 × V × I × power factor."
                ] },
                { type: "text", text: "Resistance in an AC coil is not the whole story: an energized coil or motor also has inductive reactance, so dividing voltage by the measured resistance overstates the running current." },
                { type: "table", headers: ["Circuit", "Current", "Voltage", "If one part opens"], rows: [
                  ["Series", "Same through all parts", "Divides across the loads", "Everything stops"],
                  ["Parallel", "Divides among branches", "Same across each branch", "Other branches keep working"]
                ] },
                { type: "text", text: "Switches and safety controls are wired in series with the load they control. Loads are normally wired in parallel with each other so that each receives full voltage." },
                { type: "callout", style: "exam-tip", text: "Across a closed switch you should read about 0 V. Across an open switch in an energized circuit you usually read the full supply voltage. This one rule finds most open controls." }
              ]
            },
            {
              id: 'ch27-s2',
              title: '6.2 Supply, Transformers and Protection',
              content: [
                { type: "table", headers: ["Common supply", "Typical use"], rows: [
                  ["120 V single phase", "Furnaces, small equipment"],
                  ["208 or 240 V single phase", "Residential condensing units and heat pumps"],
                  ["208 or 600 V three phase", "Commercial and industrial equipment in Ontario"],
                  ["24 V", "Control circuits"]
                ] },
                { type: "text", text: "A transformer changes voltage. Its VA rating limits the control load: a 40 VA, 24 V transformer can supply about 1.7 A. Adding accessories without checking VA can overload it." },
                { type: "keyTerm", term: "MCA", definition: "Minimum Circuit Ampacity: used to size the supply conductors." },
                { type: "keyTerm", term: "MOP", definition: "Maximum Overcurrent Protection: the largest fuse or breaker permitted for the equipment." },
                { type: "keyTerm", term: "RLA and LRA", definition: "Rated load amps is the nameplate running reference for a compressor; locked rotor amps is the current drawn when the rotor is not turning, as at the instant of starting." },
                { type: "table", headers: ["Device", "Protects against"], rows: [
                  ["Fuse or circuit breaker", "Short circuit and overcurrent on the circuit"],
                  ["Overload protector", "A motor drawing too much current or overheating over time"],
                  ["GFCI", "Leakage current to ground that can injure a person"],
                  ["Phase monitor", "Phase loss, reversal or imbalance"]
                ] },
                { type: "text", text: "**Grounding** connects the system to earth. **Bonding** joins exposed metal parts to give fault current a low resistance path so the protective device opens." },
                { type: "callout", style: "warning", text: "Never fit a larger fuse or breaker to stop nuisance trips. Find the cause. An oversized device can let wiring or a motor burn." }
              ]
            },
            {
              id: 'ch27-s3',
              title: '6.3 Motors',
              content: [
                { type: "table", headers: ["Motor type", "Starting and running", "Typical use"], rows: [
                  ["Shaded pole", "Very low starting torque, simple", "Small fans"],
                  ["Permanent split capacitor (PSC)", "Run capacitor stays in circuit", "Fans, blowers, many compressors"],
                  ["Capacitor start, induction run", "Start capacitor removed after start", "Higher starting load"],
                  ["Capacitor start, capacitor run", "Start and run capacitors", "Compressors needing high torque"],
                  ["Three phase", "No capacitor needed to start", "Commercial compressors, pumps, fans"],
                  ["Electronically commutated (ECM)", "Electronic module drives a permanent magnet motor", "Variable speed blowers and fans"]
                ] },
                { type: "text", text: "Synchronous speed in RPM = 120 × frequency ÷ number of poles. At 60 Hz a four pole motor has a synchronous speed of 1,800 RPM; an induction motor runs a little slower because of slip." },
                { type: "text", text: "Swapping any two of the three supply leads reverses a three phase motor. A scroll compressor running backwards is noisy, draws unusual current and does not build pressure." },
                { type: "list", title: "Single Phase Compressor Terminals (C, S, R)", items: [
                  "Run winding (C to R) has the lowest resistance.",
                  "Start winding (C to S) is higher.",
                  "R to S is the highest and equals the sum of the other two.",
                  "Example: C to R = 1.5 ohms, C to S = 4.0 ohms, R to S = 5.5 ohms."
                ] },
                { type: "table", headers: ["Ohmmeter result", "Meaning"], rows: [
                  ["Infinite between two terminals", "Open winding, or an internal overload that is open (let it cool and retest)"],
                  ["Much lower than specification", "Shorted turns"],
                  ["Any terminal to ground with low resistance", "Grounded winding: replace"]
                ] }
              ]
            },
            {
              id: 'ch27-s4',
              title: '6.4 Capacitors, Relays and Contactors',
              content: [
                { type: "text", text: "A **run capacitor** is made for continuous duty and creates the phase shift that improves torque and efficiency. A **start capacitor** has a much larger value, is built for brief use and is switched out by a potential relay, current relay or solid state device." },
                { type: "list", title: "Testing a Capacitor", items: [
                  "Isolate power and verify it is off.",
                  "Discharge through a suitable resistor, not a screwdriver.",
                  "Remove at least one lead and measure µF.",
                  "Compare with the rated value and tolerance; replace if bulged, leaking or out of tolerance.",
                  "Replace with the same µF and an equal or higher voltage rating."
                ] },
                { type: "text", text: "A run capacitor can also be checked while operating: µF = 2,652 × amps through the capacitor ÷ volts across it, at 60 Hz. For 4.2 A and 370 V: 2,652 × 4.2 ÷ 370 = about 30 µF." },
                { type: "table", headers: ["Device", "What it does", "Common faults"], rows: [
                  ["Relay", "A small coil switches lighter loads or control circuits", "Open coil, pitted or welded contacts"],
                  ["Contactor", "Heavy duty relay for compressors and large motors", "Pitted contacts, voltage drop, chattering coil"],
                  ["Motor starter", "Contactor combined with overload protection", "Tripped overload, wrong setting"],
                  ["Potential relay", "Removes the start capacitor based on start winding voltage", "Stuck contacts overheat the start capacitor"]
                ] },
                { type: "text", text: "Chattering usually means low control voltage, a loose connection or a control that is cycling rapidly. A voltage reading across closed contacts under load shows that the contacts are resisting current." }
              ]
            },
            {
              id: 'ch27-s5',
              title: '6.5 Reading Schematics and Control Circuits',
              content: [
                { type: "list", title: "Ladder Diagram Rules", items: [
                  "Two vertical rails are the supply; each rung is a circuit.",
                  "Switches and controls are normally drawn ahead of the load.",
                  "Contacts are shown in the de-energized, normal state.",
                  "A contact with the same label as a coil is operated by that coil, wherever it appears.",
                  "Read the legend and notes first."
                ] },
                { type: "table", headers: ["Thermostat terminal", "Usual function"], rows: [
                  ["R", "24 V supply from the transformer"],
                  ["C", "Common"],
                  ["Y", "Cooling compressor"],
                  ["G", "Indoor fan"],
                  ["W", "Heating"],
                  ["O or B", "Reversing valve"]
                ] },
                { type: "text", text: "Terminal use varies, especially on heat pumps, so confirm against the equipment diagram." },
                { type: "text", text: "Typical cooling call: the thermostat connects R to Y and G. The Y circuit passes through safety controls, such as high and low pressure switches, to the contactor coil and back to C. The contactor closes and starts the compressor and condenser fan." },
                { type: "text", text: "Common protective controls include pressure switches, temperature limits, condensate overflow switches, oil pressure safety controls and anti-short-cycle timers. A manual reset control is meant to make someone investigate." },
                { type: "callout", style: "warning", text: "A jumper used to test a control must be temporary, placed only across a control as the procedure allows, watched, and removed immediately. Never leave a safety bypassed and never jumper across a load." }
              ]
            },
            {
              id: 'ch27-s6',
              title: '6.6 Field Wiring (B-7.05)',
              content: [
                { type: "list", title: "Wiring Workflow", items: [
                  "Lock out, tag and verify zero voltage.",
                  "Check nameplate voltage, phase, MCA and MOP against the supply.",
                  "Choose wire size, type and temperature rating to the Canadian Electrical Code and manufacturer requirements, allowing for long runs and voltage drop.",
                  "Route and support conductors away from sharp edges, hot surfaces and moving parts.",
                  "Separate or shield low voltage and communication wiring from power and drive wiring.",
                  "Terminate with the correct connectors and torque.",
                  "Label wires and update the wiring diagram.",
                  "Check phasing and rotation, then verify voltage and current in operation."
                ] },
                { type: "table", headers: ["Poor practice", "Result"], rows: [
                  ["Loose termination", "Heat, arcing, burned terminal"],
                  ["Nicked or cut strands", "Reduced capacity and hot spot"],
                  ["Undersized conductor", "Voltage drop and overheating"],
                  ["Unshielded control cable beside drive output", "Erratic signals"],
                  ["Missing bushing at a box entry", "Insulation damage and short to ground"]
                ] },
                { type: "text", text: "Electrical work is regulated. In Ontario, know what your certification permits and when a licensed electrician or an inspection notification is required." }
              ]
            },
            {
              id: 'ch27-s7',
              title: '6.7 Electrical Fault Finding',
              content: [
                { type: "list", title: "Method", items: [
                  "Confirm the complaint and what should be running.",
                  "Check supply voltage and control voltage.",
                  "With one meter lead on common, move the other through the control circuit until voltage disappears: the open is between the last two points.",
                  "If a load has correct voltage and does not run, test the load.",
                  "Find why the part failed before replacing it."
                ] },
                { type: "table", headers: ["Symptom", "Check first"], rows: [
                  ["Nothing operates", "Disconnect, fuses or breaker, transformer primary and secondary"],
                  ["Contactor not pulling in", "Voltage at coil; if missing, trace controls; if present, test coil"],
                  ["Contactor in, compressor silent", "Voltage at compressor, internal overload, windings"],
                  ["Compressor hums and trips", "Capacitor, start relay, low voltage, locked rotor"],
                  ["Three phase motor runs hot", "Voltage and current imbalance, single phasing, mechanical load"]
                ] },
                { type: "text", text: "Voltage imbalance (%) = largest difference from the average ÷ average × 100. For 208, 212 and 204 V the average is 208 V and the largest difference is 4 V, giving about 1.9%." },
                { type: "text", text: "Scenario: an outdoor fan runs but the compressor hums and clicks off. Verify voltage under load, lock out, discharge and test the run capacitor, then check the windings and ground. If the capacitor has failed, replace it and confirm the running current." },
                { type: "callout", style: "warning", text: "Live testing needs rated meters, leads and PPE and only the exposure the task requires. Variable speed drives and ECM modules store charge and supply outputs that need the manufacturer test procedure." }
              ]
            },
            {
              id: 'ch27-s8',
              title: '6.8 Chapter Summary',
              content: [
                { type: "list", items: [
                  "Controls in series, loads in parallel.",
                  "An open switch shows voltage across it; a closed one shows about zero.",
                  "MCA sizes wire; MOP limits the protective device.",
                  "On compressor terminals, R to S equals C to R plus C to S.",
                  "Discharge and isolate a capacitor before testing it.",
                  "Find the cause of a failure before fitting a new part."
                ] }
              ]
            }
          ]
        },


        {
          id: 'ch-28',
          number: 7,
          title: 'Site Preparation, Piping and Brazing',
          subtitle: 'Work site preparation (B-6), piping and tubing connections (B-7.01), sealants, adhesives and insulation (B-7.06)',
          isFree: false,
          estimatedMinutes: 50,
          sections: [
            {
              id: 'ch28-s1',
              title: '7.1 Preparing the Work Site (B-6.01)',
              content: [
                { type: "list", title: "Before Work Starts", items: [
                  "Complete the site orientation and locate muster points, exits, first aid and fire equipment.",
                  "Read the rescue plan and do a job hazard assessment.",
                  "Eliminate or control hazards, then choose PPE.",
                  "Erect barricades and signs below overhead work and around open areas.",
                  "Find electrical, gas, water and refrigerant isolation points.",
                  "Plan access, storage and the equipment and pipe layout."
                ] },
                { type: "table", headers: ["Site condition", "Action before proceeding"], rows: [
                  ["Digging or driving stakes", "Request utility locates through Ontario One Call and wait for them"],
                  ["Cutting or coring concrete", "Check drawings and scan for reinforcing, post-tension cables and services"],
                  ["Older building materials to be disturbed", "Ask for the designated substances report; stop if asbestos is suspected"],
                  ["Roof work", "Confirm fall protection, structural capacity, roof surface protection and warranty conditions"],
                  ["Occupied space", "Control dust and noise, and agree on shutdown times"]
                ] },
                { type: "callout", style: "warning", text: "Stop work if you uncover material that may contain asbestos. Do not cut, drill or sweep it. Report it and have it assessed." }
              ]
            },
            {
              id: 'ch28-s2',
              title: '7.2 Handling Materials and Supplies (B-6.02)',
              content: [
                { type: "list", items: [
                  "Check deliveries against the order: model, voltage, refrigerant, quantity.",
                  "Inspect for damage before signing and record any on the delivery document.",
                  "Label items and keep piping capped, dry and off the ground.",
                  "Secure cylinders upright and keep compressors and equipment in the position the manufacturer requires.",
                  "Lift with mechanical aids where possible.",
                  "Sort waste: recycle scrap metal, and handle oils, refrigerants and chemicals as regulated materials."
                ] },
                { type: "text", text: "Scenario: a condensing unit arrives with a crushed corner. Photograph it, note the damage on the delivery slip, and check the coil and piping before accepting or installing it." }
              ]
            },
            {
              id: 'ch28-s3',
              title: '7.3 Tubing, Pipe and Fittings (B-7.01)',
              content: [
                { type: "table", headers: ["Material", "Typical use", "Note"], rows: [
                  ["ACR copper tube", "Refrigerant lines", "Sized by outside diameter; supplied clean, dry and capped"],
                  ["Hard drawn copper", "Long straight runs", "Use fittings for direction changes unless the tube is rated for bending"],
                  ["Soft annealed copper", "Small lines and bends", "Can be bent and flared; support it against damage"],
                  ["Steel pipe", "Ammonia, large systems, hydronic and gas piping", "Copper must not be used with ammonia"],
                  ["Line sets", "Split systems", "Cut to suit and support; avoid kinks and unnecessary coils"]
                ] },
                { type: "list", title: "Layout Rules", items: [
                  "Keep runs as short and direct as practical, within manufacturer length and lift limits.",
                  "Support piping so weight and vibration are not carried by joints or equipment.",
                  "Allow for expansion and contraction.",
                  "Protect pipe where it passes through walls and floors.",
                  "Keep access to valves, driers and controls."
                ] },
                { type: "text", text: "Offset example: with two 45° elbows, the diagonal travel is the offset × 1.414. A 300 mm offset needs about 424 mm centre to centre; subtract fitting take-up to get the cut length." },
                { type: "text", text: "Expansion example: copper grows about 0.017 mm per metre per °C. A 20 m run that warms by 50°C grows about 20 × 0.017 × 50 = 17 mm." }
              ]
            },
            {
              id: 'ch28-s4',
              title: '7.4 Refrigerant Line Sizing and Oil Return',
              content: [
                { type: "text", text: "Line size is a balance. Too small causes pressure drop, lost capacity and noise. Too large lowers velocity so oil does not return, and adds refrigerant charge." },
                { type: "table", headers: ["Line", "Main concern", "Good practice"], rows: [
                  ["Suction", "Oil return and pressure drop", "Size for minimum and maximum load; slight slope toward the compressor; insulate"],
                  ["Discharge", "Oil carry and vibration", "Prevent oil and liquid running back to the compressor when off"],
                  ["Liquid", "Flashing before the metering device", "Limit pressure drop and lift; keep enough subcooling"]
                ] },
                { type: "text", text: "A suction riser must keep velocity high enough to carry oil upward. An oil trap at the base, and further traps on tall risers, are installed as the manufacturer or design tables require. A double suction riser handles large capacity changes." },
                { type: "text", text: "Liquid lift example: R-410A liquid loses roughly 0.45 psi for each foot it rises. A 30 ft riser loses about 14 psi, which uses up about 3°F of subcooling before friction is counted." },
                { type: "table", headers: ["Symptom", "Possible piping cause"], rows: [
                  ["Bubbles or hissing at the metering device", "Liquid line flashing from drop or lift"],
                  ["Compressor losing oil", "Oversized riser or missing trap"],
                  ["Low capacity with long lines", "Excessive pressure drop or charge not adjusted for length"],
                  ["Vibration or cracked joint", "Poor support or no vibration isolation"]
                ] },
                { type: "callout", style: "exam-tip", text: "Oil problems point to velocity, traps and slope. Flashing points to pressure drop, lift and subcooling." }
              ]
            },
            {
              id: 'ch28-s5',
              title: '7.5 Brazing and Soldering',
              content: [
                { type: "keyTerm", term: "Brazing", definition: "Joining with a filler that melts above 450°C (840°F) and below the melting point of the base metal." },
                { type: "keyTerm", term: "Soldering", definition: "Joining with a filler that melts below 450°C (840°F)." },
                { type: "table", headers: ["Joint", "Filler", "Flux"], rows: [
                  ["Copper to copper", "Copper-phosphorus (BCuP)", "Not required"],
                  ["Copper to brass", "BCuP with flux, or silver alloy", "Required"],
                  ["Copper to steel", "Silver alloy (BAg)", "Required; never use BCuP on steel"]
                ] },
                { type: "list", title: "Brazing Workflow", items: [
                  "Recover refrigerant and isolate the work; prepare hot work controls.",
                  "Cut, deburr and clean the tube and fitting.",
                  "Fit to full depth and support the joint. Clearance of about 0.05 to 0.20 mm allows capillary flow.",
                  "Protect valves and controls with wet rags or heat sink compound; remove cores and temperature-sensitive parts as directed.",
                  "Purge and keep a gentle nitrogen flow, with an outlet so pressure cannot build.",
                  "Heat tube then fitting evenly and let the joint melt the filler.",
                  "Let it solidify without movement, keep nitrogen flowing while cooling, then clean off flux and inspect."
                ] },
                { type: "table", headers: ["Defect", "Likely cause"], rows: [
                  ["Black scale inside", "No or poor nitrogen purge"],
                  ["Filler balls up and does not flow", "Dirty surface or base metal too cold"],
                  ["Pinhole", "Pressure in the line, overheating or movement while cooling"],
                  ["Filler inside the tube", "Too much filler or overheating"]
                ] },
                { type: "callout", style: "warning", text: "Do not braze on a sealed or pressurized section. Provide an open path for the nitrogen and expanding gas." }
              ]
            },
            {
              id: 'ch28-s6',
              title: '7.6 Mechanical and Threaded Joints',
              content: [
                { type: "list", items: [
                  "**Flare**: square cut, deburr, correct flare diameter, specified torque with two wrenches.",
                  "**Press**: approved fitting for the refrigerant and pressure, full insertion, matched jaw.",
                  "**Flanged**: clean faces, correct gasket, tighten evenly in a crossing pattern.",
                  "**Grooved**: correct groove dimensions and gasket, mainly on water piping.",
                  "**Threaded**: clean threads and a sealant rated for the fluid; keep sealant off the first thread."
                ] },
                { type: "text", text: "Gas piping and appliance work in Ontario requires the appropriate TSSA gas certification." }
              ]
            },
            {
              id: 'ch28-s7',
              title: '7.7 Sealants, Adhesives and Insulation (B-7.06)',
              content: [
                { type: "table", headers: ["Material", "Use", "Key point"], rows: [
                  ["Closed cell elastomeric insulation", "Suction and cold lines", "Seal all seams and ends so moisture cannot enter"],
                  ["Fibreglass with vapour barrier", "Ducts and hydronic piping", "Keep the barrier continuous"],
                  ["Duct mastic and listed tape", "Duct joints", "Apply to clean surfaces"],
                  ["Firestop system", "Penetrations of fire-rated assemblies", "Use a listed system matched to the pipe and wall"],
                  ["Contact adhesive", "Bonding insulation", "Ventilate and keep away from flame"]
                ] },
                { type: "list", title: "Application Steps", items: [
                  "Read the label and safety data sheet.",
                  "Finish pressure testing before covering joints.",
                  "Clean and dry the surface, at a suitable temperature.",
                  "Ventilate, apply and allow to cure.",
                  "Protect outdoor insulation from sunlight and damage."
                ] },
                { type: "text", text: "Sweating or ice on an insulated suction line usually means an open seam, crushed insulation or thickness too small for the conditions." }
              ]
            },
            {
              id: 'ch28-s8',
              title: '7.8 Chapter Summary',
              content: [
                { type: "list", items: [
                  "Assess hazards, locate services and plan layout before cutting.",
                  "Keep tubing clean, dry and capped.",
                  "Size and slope lines for oil return and limited pressure drop.",
                  "Braze with nitrogen, and use silver alloy on steel.",
                  "Test before insulating, and restore fire separations."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 7: CORE TRADE ACTIVITIES (Task B-7)
        // Exam Weight: 36% of MWA B
        // ============================================================
        {
          id: 'ch-7',
          number: 8,
          title: 'Leak Testing, Evacuation, Refrigerants and Oils',
          subtitle: 'Leak and pressure testing, evacuation, refrigerants, gases and oils (B-7.02 to B-7.04)',
          isFree: false,
          estimatedMinutes: 60,
          sections: [
            {
              id: 'ch7-s1',
              title: '8.1 Pressure Testing (B-7.02)',
              content: [
                { type: "text", text: "A new or repaired system is proven in a fixed order: pressure test, repair and retest if needed, evacuate, prove the vacuum, then charge. Skipping or reordering a step is how moisture and leaks get sealed into a system." },
                { type: "list", title: "Pressure Test Procedure", items: [
                  "Read the nameplate, manufacturer instructions and CSA B52 for the test pressure of the high side and the low side.",
                  "Isolate or remove parts that the test pressure could damage, such as some pressure controls, transducers, relief devices and compressors, as the manufacturer directs.",
                  "Open service valves and solenoid valves as needed so the whole tested section sees pressure.",
                  "Connect a nitrogen regulator. Never connect a cylinder directly to the system.",
                  "Raise pressure in stages, and check joints at a low pressure before going higher.",
                  "Record the test pressure, ambient temperature and time, then compare at the end of the hold.",
                  "Release the nitrogen safely, away from your breathing zone and not into a small closed space."
                ] },
                { type: "callout", style: "warning", text: "Use dry nitrogen or another approved inert test gas. Never use oxygen: oxygen and oil can explode. Do not use compressed air in a refrigerant circuit, because it adds moisture and can form a combustible mixture with oil and refrigerant." },
                { type: "text", text: "Gas pressure follows temperature, so a small change over a long hold may not be a leak. Use absolute values: P2 = P1 x (T2 / T1), with pressure in kPa absolute and temperature in kelvin. Example: 1,000 kPa gauge (about 1,101 kPa absolute) at 20 °C falls to about 962 kPa gauge at 10 °C with no leak at all." },
                { type: "callout", style: "exam-tip", text: "If a question gives a pressure drop together with a temperature drop, check whether the temperature change explains it before calling it a leak." }
              ]
            },
            {
              id: 'ch7-s2',
              title: '8.2 Finding and Repairing Leaks (B-7.02)',
              content: [
                { type: "table", headers: ["Method", "Best used for", "Limitation"], rows: [
                  [
                    "Soap bubble solution",
                    "Pinpointing a leak at a joint under pressure",
                    "Misses very small leaks; wipe off afterwards"
                  ],
                  [
                    "Electronic leak detector",
                    "Sensitive search of a charged system",
                    "Must suit the refrigerant; wind and contamination affect it"
                  ],
                  ["Ultrasonic detector", "Hearing gas escaping, including nitrogen", "Background noise"],
                  [
                    "Fluorescent dye",
                    "Slow or intermittent leaks",
                    "Needs run time; use only dye the manufacturer accepts"
                  ],
                  ["Standing pressure test", "Proving whether the system is tight", "Does not locate the leak"],
                  [
                    "Halide torch",
                    "Older method for halogenated refrigerants",
                    "Open flame; never with flammable refrigerants"
                  ]
                ] },
                { type: "list", title: "Search Workflow", items: [
                  "Look for oil stains: oil leaves with the refrigerant and marks many leak points.",
                  "Check flare joints, Schrader cores, valve stems, service caps, brazed joints, coil U-bends and places where tubing rubs.",
                  "Move the detector probe slowly and below a suspected joint, because most common refrigerants are heavier than air.",
                  "Check the whole system after finding one leak. There may be another.",
                  "Recover the refrigerant before opening a joint, repair, then pressure test again."
                ] },
                { type: "text", text: "Scenario: a split system is low on charge for the second time this season. Adding refrigerant again is not a repair. Find the leak, report it to the owner, repair it, pressure test, evacuate and weigh in the charge." }
              ]
            },
            {
              id: 'ch7-s3',
              title: '8.3 Evacuation and Dehydration (B-7.03)',
              content: [
                { type: "text", text: "Evacuation removes air, nitrogen and moisture. Lowering the pressure lowers the boiling point of water, so trapped water turns to vapour and can be pumped out. At 500 microns water boils or sublimes at about -24 °C." },
                { type: "keyTerm", term: "Micron", definition: "A unit of absolute pressure equal to one thousandth of a millimetre of mercury. Atmospheric pressure is about 760,000 microns, so 500 microns is a deep vacuum (about 67 Pa)." },
                { type: "list", title: "Procedure", items: [
                  "Confirm the system is at atmospheric pressure before connecting the pump.",
                  "Change the vacuum pump oil and check that the pump can pull a deep vacuum on its own.",
                  "Use short, large-diameter vacuum-rated hoses, remove valve cores with core removal tools and evacuate from both sides.",
                  "Place the micron gauge at the system, away from the pump connection.",
                  "Open the gas ballast at the start on a wet system if the pump manufacturer calls for it, then close it.",
                  "Isolate the pump and watch the reading. Record the result."
                ] },
                { type: "table", headers: ["Standing vacuum result", "Likely meaning", "Action"], rows: [
                  ["Holds at or near target", "Dry and tight", "Proceed to charging"],
                  [
                    "Rises, then levels off",
                    "Moisture or refrigerant boiling out of oil",
                    "Continue evacuating, break with nitrogen"
                  ],
                  [
                    "Rises steadily toward atmosphere",
                    "Leak in the system, hoses or connections",
                    "Isolate the test equipment first, then pressure test"
                  ],
                  [
                    "Will not pull down at all",
                    "Large leak, contaminated pump oil or pump fault",
                    "Test the pump and hoses alone"
                  ]
                ] },
                { type: "text", text: "A common target is 500 microns or lower that holds during a standing test. Always follow the manufacturer value if it is stricter. A triple evacuation pulls a vacuum, breaks it with dry nitrogen, and repeats. It is useful for wet or opened systems. A cold trap can protect the pump and speed moisture removal." },
                { type: "callout", style: "exam-tip", text: "A compound gauge cannot prove a deep vacuum. The answer that uses an electronic micron gauge and a standing vacuum test is the correct procedure. Never use the system compressor as a vacuum pump." }
              ]
            },
            {
              id: 'ch7-s4',
              title: '8.4 Refrigerants and Gases (B-7.04)',
              content: [
                { type: "table", headers: ["Group", "Examples", "Ozone depletion", "Approximate GWP", "Safety class"], rows: [
                  ["CFC", "R-11, R-12", "High", "4,700 to 10,900", "A1"],
                  ["HCFC", "R-22, R-123", "Low to moderate", "80 to 1,800", "R-22 A1, R-123 B1"],
                  ["HFC", "R-134a, R-410A, R-404A", "None", "1,400 to 3,900", "A1"],
                  ["HFC, lower GWP", "R-32", "None", "675", "A2L"],
                  ["HFO", "R-1234yf, R-1234ze", "None", "Under 10", "A2L"],
                  ["HFO/HFC blend", "R-454B, R-452B", "None", "470 to 700", "A2L"],
                  ["Hydrocarbon", "R-290 (propane)", "None", "About 3", "A3"],
                  ["Ammonia", "R-717", "None", "0", "B2L"],
                  ["Carbon dioxide", "R-744", "None", "1", "A1, very high pressure"]
                ], notes: "ASHRAE Standard 34: A is lower toxicity, B is higher toxicity. 1 means no flame propagation, 2L lower flammability, 2 flammable, 3 higher flammability." },
                { type: "list", title: "Blends and Gases", items: [
                  "**400 series**: zeotropic blends such as R-410A and R-454B. Charge from the cylinder as liquid so the blend proportions stay correct.",
                  "**500 series**: azeotropic blends such as R-507A, which behave much like a single refrigerant.",
                  "**Temperature glide**: a blend boils over a temperature range. Use dew point for superheat and bubble point for subcooling.",
                  "**Gases**: dry nitrogen for pressure testing and purging during brazing; oxygen and fuel gas only for the torch."
                ] },
                { type: "callout", style: "warning", text: "Never put a refrigerant into equipment not rated for it. A2L and A3 refrigerants need equipment, tools, detectors and recovery machines rated for them, ignition sources controlled and the space ventilated. All refrigerants can displace oxygen in a confined area." }
              ]
            },
            {
              id: 'ch7-s5',
              title: '8.5 Refrigeration Oils (B-7.04)',
              content: [
                { type: "table", headers: ["Oil", "Commonly used with", "Watch for"], rows: [
                  ["Mineral (MO)", "CFC, HCFC, ammonia, hydrocarbons", "Poor miscibility with HFCs"],
                  ["Alkylbenzene (AB)", "HCFC and interim blends, some ammonia", "Check compatibility before mixing"],
                  ["Polyolester (POE)", "HFC, HFO blends, some CO2", "Absorbs moisture very quickly"],
                  [
                    "Polyvinyl ether (PVE)",
                    "HFC and HFO, notably some variable capacity equipment",
                    "Also absorbs moisture"
                  ],
                  [
                    "Polyalkylene glycol (PAG)",
                    "Automotive AC, some CO2",
                    "Very moisture-sensitive; not interchangeable"
                  ],
                  ["Polyalphaolefin (PAO)", "Ammonia and some CO2 systems", "Use only where specified"]
                ], notes: "The compressor manufacturer's specified oil and viscosity take priority over any general table." },
                { type: "list", title: "Handling and Diagnosis", items: [
                  "Keep oil containers sealed and open them only when ready to use.",
                  "Do not vacuum-dry POE and expect it to be restored: moisture is held chemically and is not easily pulled out.",
                  "Test oil for acid after a compressor failure; after a burnout, clean up and fit suitable filter-driers.",
                  "Low oil level, noisy operation or foaming at start-up point to oil return or floodback problems."
                ] },
                { type: "callout", style: "exam-tip", text: "Polyolester oil and moisture form acid. Acid damages motor winding insulation and leads to burnout, so dryness matters as much as cleanliness." }
              ]
            },
            {
              id: 'ch7-s6',
              title: '8.6 Recovery, Charging, Storage and Transport (B-7.04)',
              content: [
                { type: "list", title: "Recovery", items: [
                  "Identify the refrigerant before recovering it, and use a cylinder dedicated to that refrigerant.",
                  "Confirm the recovery cylinder is in date and rated for the pressure.",
                  "Weigh the cylinder on a scale. Fill to no more than 80% by volume, using the weight limit for that refrigerant and cylinder.",
                  "Recover to the level the applicable code of practice requires.",
                  "Label the cylinder with its contents. Never mix refrigerants."
                ] },
                { type: "list", title: "Charging", items: [
                  "Weigh in the nameplate charge, adjusted for line length as the manufacturer directs.",
                  "Fine-tune with subcooling on thermostatic expansion valve systems and superheat on fixed-orifice systems, unless the manufacturer gives another method.",
                  "Meter liquid into the low side of a running system slowly, so liquid does not reach the compressor.",
                  "Record the amount added and the operating readings."
                ] },
                { type: "list", title: "Storage and Transport", items: [
                  "Store and carry cylinders upright, capped and secured, away from heat.",
                  "Never heat a cylinder with a flame.",
                  "Follow Transportation of Dangerous Goods requirements for transport.",
                  "Do not refill disposable cylinders."
                ] },
                { type: "callout", style: "warning", text: "A full cylinder of liquid can burst when warmed, because liquid expands and leaves no vapour space. This is why the 80% limit exists." }
              ]
            },
            {
              id: 'ch7-s7',
              title: '8.7 Ontario and Federal Rules',
              content: [
                { type: "list", title: "O. Reg. 463/10 Highlights", items: [
                  "Refrigerant work requires the certificate required under O. Reg. 463/10, in addition to any trade certification.",
                  "Refrigerants must not be vented. A discharge of 100 kg or more must be reported.",
                  "Recovery equipment must be owned or immediately available for servicing and testing.",
                  "Do not charge refrigerant into equipment just to leak test it.",
                  "Refilling generally requires a leak test notice no more than six months old showing no leaks, and no apparent damage. Emergency exceptions have their own conditions.",
                  "Affix the leak test notice, keep service records for two years and give test results to the owner.",
                  "Equipment that held refrigerant needs a no-refrigerant notice before it is dismantled or disposed of."
                ] },
                { type: "text", text: "Federally regulated sites follow the Federal Halocarbon Regulations, 2022. Always check the current regulation, because requirements change." },
                { type: "callout", style: "exam-tip", text: "Exam questions about low charge usually expect this order: find the leak, repair it, test, evacuate, then charge and record." }
              ]
            },
            {
              id: 'ch7-s8',
              title: '8.8 Summary',
              content: [
                { type: "list", items: [
                  "Test with regulated dry nitrogen and correct for temperature.",
                  "A standing pressure test proves tightness; a detector or bubbles locate the leak.",
                  "Evacuate to a deep vacuum, measure at the system and prove it with a standing test.",
                  "Know the safety class, oil and charging method for the refrigerant in front of you.",
                  "Recover, weigh, label and record."
                ] }
              ]
            }
          ]
        },

      ]
    },

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 3
    // Based on: RSOS 2024 (MWA C: Plans Installation)
    // ============================================================
    {
      id: 'part-3',
      number: 3,
      title: 'Planning Installation',
      description: 'The engineering and logistical phase: load verification, component sizing, and retrofit planning.',
      weight: '16 questions (12.8% of Total Exam)',

      chapters: [

        // ============================================================
        // CHAPTER 10: PLANNING SYSTEMS (Task C-8)
        // Exam Weight: 35% of MWA C
        // ============================================================
        {
          id: 'ch-10',
          number: 9,
          title: 'Planning HVAC/R System Installation',
          subtitle: 'System design, equipment selection, placement and material take-off (C-8)',
          isFree: false,
          estimatedMinutes: 55,
          sections: [
            {
              id: 'ch10-s1',
              title: '9.1 Gathering Design Information (C-8.01)',
              content: [
                { type: "text", text: "Planning decides whether a system will do its job for its whole life. Task C-8 covers standard and high efficiency HVAC/R systems in residential, commercial, industrial and institutional buildings. The work runs in order: collect data, calculate the load, select equipment, decide where it goes, then list the materials." },
                { type: "table", headers: ["Source", "What to take from it"], rows: [
                  [
                    "Drawings and specifications",
                    "Layout, capacities, approved equipment, materials and test requirements"
                  ],
                  ["Site visit", "Actual dimensions, access, structure, existing services and obstacles"],
                  ["Client", "Use of the space, schedule, comfort or product temperature needs, budget"],
                  ["Utility information", "Voltage, phase, panel capacity, fuel and water supply, drainage"],
                  ["Codes and climate data", "Design temperatures, ventilation, safety and installation limits"]
                ] },
                { type: "list", title: "Codes to Know", items: [
                  "**CSA B52**: mechanical refrigeration, including refrigerant limits for occupied spaces.",
                  "**CSA B51**: boilers, pressure vessels and pressure piping.",
                  "**CSA B149.1**: natural gas and propane installation.",
                  "**Building, electrical and ventilation rules**: Ontario Building Code, Ontario Electrical Safety Code and ASHRAE standards as referenced."
                ] },
                { type: "callout", style: "exam-tip", text: "When a drawing and the site do not agree, do not improvise. Document the conflict and get a decision from the designer or supervisor before ordering or installing." }
              ]
            },
            {
              id: 'ch10-s2',
              title: '9.2 Load Calculations (C-8.01)',
              content: [
                { type: "text", text: "Equipment is sized from a calculated load, not from floor area or the old nameplate. For Ontario houses the building code points to CSA F280 for heating and cooling capacity, with design temperatures taken from the code climate data." },
                { type: "keyTerm", term: "Sensible Heat", definition: "Heat that changes temperature." },
                { type: "keyTerm", term: "Latent Heat", definition: "Heat that changes the state of a substance without changing its temperature. In air conditioning it is mainly the moisture load." },
                { type: "table", headers: ["Cooling load source", "Sensible", "Latent"], rows: [
                  ["Sun through windows", "Yes", "No"],
                  ["Walls, roof and floor conduction", "Yes", "No"],
                  ["People", "Yes", "Yes"],
                  ["Lights and most equipment", "Yes", "Only where they give off moisture"],
                  ["Outdoor air (ventilation and infiltration)", "Yes", "Yes"]
                ] },
                { type: "list", title: "Formulas", items: [
                  "**Conduction**: Q = U x A x temperature difference. U is the inverse of the R or RSI value.",
                  "**Sensible air load (imperial)**: BTU/h = 1.08 x CFM x temperature difference in °F.",
                  "**Total air load (imperial)**: BTU/h = 4.5 x CFM x enthalpy difference in BTU/lb.",
                  "**Sensible heat ratio**: sensible load divided by total load.",
                  "**Ton of refrigeration**: 12,000 BTU/h, or about 3.52 kW."
                ] },
                { type: "text", text: "Example: a 40 m² wall with RSI 3.5, 21 °C inside and -21 °C outside loses 40 x 42 ÷ 3.5 = 480 W. Example: 27,000 BTU/h sensible in a 36,000 BTU/h total load gives a sensible heat ratio of 0.75." },
                { type: "table", headers: ["Refrigeration load", "What it includes"], rows: [
                  ["Transmission", "Heat through walls, ceiling, floor and doors of the room"],
                  ["Product", "Cooling the product, any freezing, and respiration of fresh produce"],
                  ["Infiltration", "Warm moist air entering at door openings"],
                  ["Internal", "Fan motors, lights, people, defrost heat"]
                ] },
                { type: "text", text: "Product example: cooling 500 kg of meat from 10 °C to 2 °C with a specific heat of 3.2 kJ/kg·K removes 500 x 3.2 x 8 = 12,800 kJ. Spread over 18 hours that is about 0.2 kW, before any other load. Refrigeration loads are divided over running hours so there is time for defrost." },
                { type: "callout", style: "warning", text: "Oversized cooling equipment short cycles, removes little moisture and wears faster. Undersized equipment cannot hold the setpoint. Adding a large safety factor is not good practice." }
              ]
            },
            {
              id: 'ch10-s3',
              title: '9.3 Efficiency, Heat Pumps and Capacity Control (C-8.01)',
              content: [
                { type: "table", headers: ["Rating", "Meaning"], rows: [
                  ["COP", "Heating or cooling output divided by energy input, in the same units, at one condition"],
                  ["EER / EER2", "Cooling BTU/h per watt at one test condition"],
                  ["SEER / SEER2", "Seasonal cooling efficiency"],
                  ["HSPF / HSPF2", "Seasonal heating efficiency of heat pumps"]
                ], notes: "The 2 versions use updated test procedures, so do not compare them directly with the older numbers." },
                { type: "text", text: "A heat pump loses heating capacity as outdoor temperature falls, while building heat loss rises. The temperature where the two are equal is the balance point. Below it, backup or supplemental heat covers the difference. Check capacity at the local design temperature, not only the nominal rating." },
                { type: "list", title: "Capacity Control and Efficiency", items: [
                  "**Staging**: two or more steps of capacity, or several compressors.",
                  "**Variable speed**: matches output to load between a minimum and a maximum. Both limits matter.",
                  "**Redundancy**: a second unit keeps critical cooling running if one fails.",
                  "**Energy recovery**: heat reclaim, economizers, heat or energy recovery ventilators and building automation controls."
                ] }
              ]
            },
            {
              id: 'ch10-s4',
              title: '9.4 Selecting Equipment and Components (C-8.02)',
              content: [
                { type: "list", title: "Selection Factors", items: [
                  "Capacity at the actual design conditions, including sensible and latent parts.",
                  "Refrigerant and its safety class, with room size and charge limits.",
                  "Electrical supply: voltage, phase, minimum circuit ampacity and maximum overcurrent protection.",
                  "Blower static pressure, airflow and fluid flow against the resistance of the system.",
                  "Site conditions: climate, corrosion, noise limits and available space.",
                  "Serviceability, manufacturer support and the engineering specification."
                ] },
                { type: "table", headers: ["Selection problem", "Likely result"], rows: [
                  ["Condenser too small", "High head pressure and lost capacity"],
                  [
                    "Coil and condensing unit not an approved match",
                    "Poor capacity and efficiency, possible compressor damage"
                  ],
                  ["Oversized expansion valve", "Hunting and unstable superheat"],
                  ["Undersized expansion valve", "Starved evaporator and high superheat"],
                  ["Undersized filter drier or solenoid valve", "Pressure drop and flash gas"],
                  ["Oversized suction riser", "Poor oil return"]
                ] },
                { type: "text", text: "The condenser must reject the evaporator load plus the heat added by compression. A system with 10 kW of cooling and 3 kW of compressor input needs roughly 13 kW of heat rejection. Line sizing and oil return are covered in chapter 7." },
                { type: "callout", style: "exam-tip", text: "Select components for the specific refrigerant and operating conditions. A part with the same pipe size is not automatically the right capacity." }
              ]
            },
            {
              id: 'ch10-s5',
              title: '9.5 Placement and Layout (C-8.03)',
              content: [
                { type: "list", title: "Placement Checklist", items: [
                  "Clearances for service, airflow and combustion air, with room to pull coils, filters, fans and compressors.",
                  "Structure able to carry the operating weight: pads, curbs, stands, hangers and vibration isolation.",
                  "Outdoor units clear of snow, ice, roof drips and the recirculation of their own discharge air.",
                  "Intakes away from exhausts, flue vents and other contaminant sources.",
                  "Noise effects on the client and neighbours.",
                  "Condensate drainage by gravity where possible, with traps deep enough for the fan pressure and freeze protection where needed.",
                  "Line lengths and lifts within manufacturer limits.",
                  "Seismic restraint where the code or specification requires it."
                ] },
                { type: "list", title: "Zoning Methods", items: [
                  "**Single zone**: one thermostat controls one area.",
                  "**VAV**: varies the airflow to each zone at a controlled supply temperature.",
                  "**VVT**: one constant volume unit with zone dampers and a bypass or relief.",
                  "**Multizone and dual duct**: mix warm and cool air for each zone."
                ] },
                { type: "text", text: "Scenario: the drawing puts a condensing unit in a narrow corner between two walls. It fits, but the discharge air would return to the coil and the panel could not be opened. Report it and propose a location that meets the manufacturer clearances." }
              ]
            },
            {
              id: 'ch10-s6',
              title: '9.6 Material Take-Off (C-8.04)',
              content: [
                { type: "list", title: "Steps", items: [
                  "Read the drawings and confirm with a site visit.",
                  "Measure piping, tubing, ducting, wiring and drain runs, including vertical rises.",
                  "Count fittings, valves, hangers, stands, penetrations and accessories.",
                  "Choose insulation type and thickness from the code and specification.",
                  "Add consumables and a reasonable waste allowance.",
                  "Check availability and lead times, and get approval for any substitute.",
                  "Keep the list with the job so changes can be tracked."
                ] },
                { type: "table", headers: ["Group", "Items easy to miss"], rows: [
                  ["Piping", "Filter driers, sight glass, traps, service valves, line supports and saddles"],
                  ["Brazing and testing", "Alloy, nitrogen, torch gases, cores, caps"],
                  ["Electrical", "Disconnect, conduit, control cable, fuses or breakers, connectors"],
                  ["Drainage", "Trap, pump, fittings, safety float switch"],
                  ["Mounting and penetrations", "Pads, curbs, isolators, sleeves, firestopping, flashing"]
                ] },
                { type: "text", text: "Also account for core drilling, underground piping, permits and hoisting. Watch units: drawings may mix metric and imperial, and ACR copper is named by outside diameter." }
              ]
            },
            {
              id: 'ch10-s7',
              title: '9.7 Summary',
              content: [
                { type: "list", items: [
                  "Collect drawings, site and client information before calculating.",
                  "Size from a load calculation and check heat pump capacity at design temperature.",
                  "Match components to the refrigerant and real operating conditions.",
                  "Place equipment for service, airflow, drainage, structure and noise.",
                  "Build a complete take-off and confirm lead times and approvals."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 11: PLANNING INSTALLATIONS (Task C-9)
        // Exam Weight: 40% of MWA C
        // ============================================================
        {
          id: 'ch-29',
          number: 10,
          title: 'Planning Control Systems',
          subtitle: 'Control design, component selection, placement and material take-off (C-9)',
          isFree: false,
          estimatedMinutes: 50,
          sections: [
            {
              id: 'ch29-s1',
              title: '10.1 Control Basics (C-9.01)',
              content: [
                { type: "text", text: "Task C-9 is planning the control system before anything is mounted or wired. Good control planning lets the equipment do what it was selected for. Every control loop has the same three parts: a sensor measures, a controller decides and a controlled device acts." },
                { type: "keyTerm", term: "Setpoint", definition: "The value the system is asked to maintain." },
                { type: "keyTerm", term: "Control Point", definition: "The value actually being held. The difference from setpoint is the offset." },
                { type: "keyTerm", term: "Differential", definition: "The difference between the values at which a control switches on and off." },
                { type: "keyTerm", term: "Deadband", definition: "A range in which no heating or cooling output is called for, such as between the heating and cooling setpoints." },
                { type: "table", headers: ["Control type", "How it works", "Typical example"], rows: [
                  [
                    "Electrical or electromechanical",
                    "Switches and relays make or break circuits",
                    "Pressure control, line voltage thermostat"
                  ],
                  [
                    "Mechanical",
                    "Pressure or temperature acts directly on the device",
                    "Thermostatic expansion valve"
                  ],
                  ["Pneumatic", "Air pressure carries the signal", "Older commercial dampers and valves"],
                  [
                    "Electronic and DDC",
                    "Microprocessor reads inputs and commands outputs",
                    "Rooftop unit controller, rack controller"
                  ],
                  ["Wireless or app based", "Signals over radio or network", "Smart thermostat, remote monitoring"]
                ] },
                { type: "text", text: "Systems are centralized when one controller makes the decisions and distributed when local controllers run their own equipment and share data over a network." }
              ]
            },
            {
              id: 'ch29-s2',
              title: '10.2 Designing the Control System (C-9.01)',
              content: [
                { type: "list", title: "Design Steps", items: [
                  "Find out what the client needs: comfort, product temperature, schedules, alarms and remote access.",
                  "Read the equipment specifications and required sequence of operation.",
                  "List every point to be measured or commanded.",
                  "Choose operating ranges, setpoints and fail-safe states.",
                  "Confirm power supply, transformer capacity and wiring method.",
                  "Check distance limits, number of devices and communication compatibility."
                ] },
                { type: "table", headers: ["Point type", "Meaning", "Example"], rows: [
                  [
                    "Binary input (BI)",
                    "On or off status into the controller",
                    "Flow switch, filter pressure switch"
                  ],
                  ["Binary output (BO)", "On or off command", "Fan relay, compressor contactor"],
                  ["Analog input (AI)", "Variable value in", "Temperature or pressure sensor"],
                  ["Analog output (AO)", "Variable command", "VFD speed, modulating valve"]
                ] },
                { type: "table", headers: ["Signal or sensor", "Note"], rows: [
                  ["24 V switching", "Common for residential and light commercial controls"],
                  ["0-10 V or 2-10 V", "Sensitive to voltage drop on long runs"],
                  ["4-20 mA", "Suits long runs; a reading near 0 mA indicates an open circuit"],
                  [
                    "Thermistor",
                    "Resistance changes strongly with temperature; most HVAC types fall as temperature rises"
                  ],
                  ["RTD", "Resistance rises with temperature in a nearly straight line; stable and accurate"]
                ] },
                { type: "text", text: "Scaling example: a 0 to 500 psi transducer with a 4-20 mA output reads 12 mA. The value is (12 - 4) ÷ 16 x 500 = 250 psi." },
                { type: "text", text: "Transformer example: a 24 V, 40 VA transformer supplies about 40 ÷ 24 = 1.67 A. Add the loads of all devices, allow for inrush and choose a larger transformer if the total is close to the rating." }
              ]
            },
            {
              id: 'ch29-s3',
              title: '10.3 Control Strategies (C-9.02)',
              content: [
                { type: "table", headers: ["Strategy", "Behaviour", "Use"], rows: [
                  [
                    "Two-position",
                    "Fully on or fully off with a differential",
                    "Simple heating, cooling and refrigeration"
                  ],
                  ["Floating", "Drives a device open, closed or holds", "Some dampers and valves"],
                  ["Proportional (P)", "Output in proportion to error; leaves an offset", "Simple modulation"],
                  ["Proportional plus integral (PI)", "Integral removes the offset over time", "Most HVAC loops"],
                  ["PID", "Derivative also reacts to the rate of change", "Loops needing tighter control"],
                  [
                    "Adaptive or AI based",
                    "Adjusts its own behaviour from operating data",
                    "Optimization and predictive control"
                  ]
                ] },
                { type: "text", text: "Outdoor reset changes a supply setpoint with outdoor temperature. If the schedule is 80 °C water at -20 °C outdoors and 40 °C water at 15 °C outdoors, then at -2.5 °C, halfway between, the setpoint is 60 °C." },
                { type: "callout", style: "exam-tip", text: "A system that overshoots and swings back and forth is hunting. A steady gap between setpoint and control point with proportional control is offset, which integral action corrects." }
              ]
            },
            {
              id: 'ch29-s4',
              title: '10.4 Selecting Components (C-9.02)',
              content: [
                { type: "list", title: "Selection Factors", items: [
                  "Sensed variable: temperature, humidity, pressure, flow, motion, occupancy or energy use.",
                  "Range and accuracy suited to the application.",
                  "Voltage, contact rating, signal type and input and output count.",
                  "Compatibility with the controller and protocol, such as BACnet or Modbus.",
                  "Environment: temperature, moisture, corrosion, vibration and electrical noise.",
                  "Fail-safe action when power or signal is lost."
                ] },
                { type: "table", headers: ["Application", "Component", "Planning point"], rows: [
                  [
                    "Prove water or air flow",
                    "Flow or differential pressure switch",
                    "Interlock before equipment starts"
                  ],
                  [
                    "Protect a water coil from freezing",
                    "Low temperature limit",
                    "Hardwire it to stop the fan and protect the coil"
                  ],
                  ["Protect a compressor", "High and low pressure controls", "Set for the refrigerant in use"],
                  [
                    "Control ventilation by occupancy",
                    "CO2 or occupancy sensor",
                    "Keep the required minimum ventilation"
                  ]
                ] },
                { type: "callout", style: "warning", text: "Safety limits must work even if the software or network fails. Plan them as hardwired devices, and never design a control sequence that bypasses them." }
              ]
            },
            {
              id: 'ch29-s5',
              title: '10.5 Placement and Routing (C-9.03)',
              content: [
                { type: "list", title: "Device Location", items: [
                  "Room sensors on an interior wall in a representative area, away from sun, drafts, supply outlets and heat sources.",
                  "Outdoor sensors shaded and away from exhausts and equipment heat.",
                  "Duct and pipe sensors where the fluid is well mixed, with good contact and insulation as needed.",
                  "Controllers and panels accessible, dry and within their temperature and humidity ratings.",
                  "Low voltage and communication cable separated from power and motor wiring as the electrical code and manufacturer require.",
                  "Cable protected from heat, sharp edges, moisture and pests."
                ] },
                { type: "text", text: "For shared communication networks such as RS-485, plan the topology, termination, addressing and segment length before pulling cable. A common guide is a daisy chain of up to about 1,200 m and 32 unit loads per segment without a repeater. Follow the equipment manufacturer." },
                { type: "text", text: "Scenario: a room runs cold although the thermostat reads correct. The thermostat is above a copier that gives off heat. Planning its location away from local heat sources prevents the call-back." }
              ]
            },
            {
              id: 'ch29-s6',
              title: '10.6 Control Material Take-Off (C-9.04)',
              content: [
                { type: "list", title: "Take-Off Checklist", items: [
                  "Count controllers, sensors, actuators, relays, transformers and enclosures from the point list.",
                  "Measure cable and tubing routes, including vertical runs and service loops.",
                  "Add conduit, hangers, fasteners, connectors and labels.",
                  "Note core drilling, saw cutting and underground wiring.",
                  "Select materials to suit the location and rules, such as plenum-rated cable in air plenums or suitable materials in food areas.",
                  "Check lead times and approve alternatives before substituting."
                ] },
                { type: "callout", style: "exam-tip", text: "Choosing an alternative part is acceptable only if it meets the specification, is compatible with the system and satisfies the regulations." }
              ]
            },
            {
              id: 'ch29-s7',
              title: '10.7 Summary',
              content: [
                { type: "list", items: [
                  "Every loop has a sensor, controller and controlled device.",
                  "Plan from the sequence of operation and a point list.",
                  "Match signal, range, protocol, environment and fail-safe action.",
                  "Place sensors where they read the true condition.",
                  "Keep safety limits hardwired and take off materials from the plan."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 12: PLANNING RETROFITS AND UPGRADES (Task C-10)
        // Exam Weight: 25% of MWA C
        // ============================================================
        {
          id: 'ch-12',
          number: 11,
          title: 'Planning Retrofits',
          subtitle: 'Existing system analysis, requirements, distribution, equipment sizing and controls (C-10)',
          isFree: false,
          estimatedMinutes: 55,
          sections: [
            {
              id: 'ch12-s1',
              title: '11.1 Analyzing the Existing System (C-10.01)',
              content: [
                { type: "text", text: "A retrofit changes a system that is already there. Task C-10 asks what exists, how well it works, what the building needs now and whether the parts you keep can serve the new equipment. There are often no engineered drawings, so the mechanic may have to measure and document the system first." },
                { type: "table", headers: ["Information", "Where to get it"], rows: [
                  ["Equipment model, age and ratings", "Nameplates, manuals, manufacturer"],
                  ["Performance history", "Occupants, service reports, trend logs"],
                  ["Current operation", "Temperatures, pressures, airflow, water flow, power draw"],
                  ["Building changes", "Floor plans, envelope work, occupancy, new heat sources"],
                  ["Distribution condition", "Inspection of ducts, piping, insulation and zoning"]
                ] },
                { type: "text", text: "Loads change over time. New windows or insulation lower the load, while more people, more equipment or a new addition raise it. That is why the old equipment size is not a reliable guide." },
                { type: "callout", style: "warning", text: "Older buildings can contain asbestos in pipe insulation, duct wrap and other materials. Get the designated substances information before disturbing anything, and stop if you suspect asbestos." }
              ]
            },
            {
              id: 'ch12-s2',
              title: '11.2 Energy Use and Savings (C-10.01)',
              content: [
                { type: "list", title: "Measuring Savings", items: [
                  "**Baseline**: energy use before the retrofit, from utility bills and sub-metering.",
                  "**Adjust**: account for weather, occupancy and hours of operation.",
                  "**Verify**: compare after the work. The IPMVP protocol gives standard methods.",
                  "**Simple payback**: added cost divided by yearly savings."
                ] },
                { type: "text", text: "Example: a building needs 36,000,000 BTU of cooling in a season. At SEER 10 that uses 36,000,000 ÷ 10 ÷ 1,000 = 3,600 kWh. At SEER 16 it uses 2,250 kWh, a saving of 1,350 kWh." },
                { type: "table", headers: ["Upgrade", "What it does"], rows: [
                  ["Variable frequency drive", "Matches fan or pump speed to the load"],
                  [
                    "Heat or energy recovery ventilator",
                    "Transfers heat, or heat and moisture, between exhaust and outdoor air"
                  ],
                  ["Economizer", "Uses suitable outdoor air for free cooling"],
                  ["Heat reclaim or desuperheater", "Uses rejected heat for water or space heating"],
                  ["Control upgrade", "Adds scheduling, reset and monitoring"]
                ] },
                { type: "text", text: "Fan and pump laws: flow changes with speed, pressure with speed squared and power with speed cubed. At 80% speed, power is 0.8 x 0.8 x 0.8 = about 51%. Real savings are smaller where the system must hold a fixed pressure or lift." },
                { type: "callout", style: "exam-tip", text: "Incentive programs change. Confirm current eligibility and approval requirements before quoting a rebate to a client, because some programs require approval before work starts." }
              ]
            },
            {
              id: 'ch12-s3',
              title: '11.3 Retrofit Requirements (C-10.02)',
              content: [
                { type: "list", title: "Planning Steps", items: [
                  "Calculate the new refrigeration or HVAC load.",
                  "Check electrical panel and service capacity, fuel, water and drainage.",
                  "Check space, access, structure and seismic requirements.",
                  "Identify compatibility problems with parts that will stay.",
                  "Plan hazardous material abatement and temporary heating or cooling.",
                  "Explain options, costs and realistic expectations to the client."
                ] },
                { type: "table", headers: ["Sizing error", "Effects"], rows: [
                  ["Undersized", "Unmet load, long run times, poor comfort, higher cost"],
                  [
                    "Oversized",
                    "Short cycling, poor dehumidification, stratification, noise, shorter equipment life"
                  ]
                ] },
                { type: "text", text: "Scenario: a client asks for the same size air conditioner after adding insulation and new windows. Calculate the load. A smaller unit may be correct, and the client should understand why." }
              ]
            },
            {
              id: 'ch12-s4',
              title: '11.4 Refrigerant Conversions (C-10.02)',
              content: [
                { type: "text", text: "New R-22 is no longer manufactured in or imported into Canada, so service depends on recovered or reclaimed supply. Higher GWP HFCs are being phased down. A conversion is one option, and replacing equipment is often the better one. Follow the equipment and compressor manufacturer." },
                { type: "list", title: "Conversion Steps", items: [
                  "Record operating data and repair leaks before converting.",
                  "Confirm the substitute is approved for the equipment and check its safety class.",
                  "Check capacity, discharge temperature, pressures and temperature glide.",
                  "Check oil compatibility, seals, expansion device, filter drier and relief valve setting.",
                  "Recover the old refrigerant, change parts and oil, pressure test, evacuate and charge.",
                  "Label the system with the new refrigerant and oil, and update records."
                ] },
                { type: "table", headers: ["Existing", "Possible A1 substitutes", "Watch for"], rows: [
                  ["R-22", "R-407C, R-422D, R-438A", "Glide, oil return, seals, capacity change"],
                  ["R-404A", "R-448A, R-449A", "Glide, higher discharge temperature"]
                ], notes: "Examples only. The manufacturer approval decides what may be used." },
                { type: "callout", style: "warning", text: "Never put a flammable (A2L or A3) refrigerant into equipment designed for a non-flammable A1 refrigerant. No substitute is a true drop-in." }
              ]
            },
            {
              id: 'ch12-s5',
              title: '11.5 Distribution Analysis (C-10.03)',
              content: [
                { type: "text", text: "New equipment can only perform if ducts and piping can carry the required flow. Measure before deciding to keep, change or replace them." },
                { type: "table", headers: ["Tool", "Measures"], rows: [
                  ["Pitot tube with manometer", "Velocity pressure and static pressure in ducts"],
                  ["Anemometer", "Air velocity"],
                  ["Balancing hood", "Airflow at grilles and diffusers"],
                  ["Flow meter or pressure gauges", "Water flow and pressure drop"]
                ] },
                { type: "list", title: "Formulas", items: [
                  "**Air velocity (imperial)**: fpm = 4,005 x square root of velocity pressure in inches of water, for standard air.",
                  "**Airflow**: CFM = velocity in fpm x duct area in square feet.",
                  "**Water heat (imperial)**: BTU/h = 500 x US gpm x temperature difference in °F.",
                  "**Water heat (metric)**: kW = 4.19 x L/s x temperature difference in °C."
                ] },
                { type: "text", text: "Air example: a 12 x 24 inch duct is 2 sq ft. At 0.0625 in. w.c. velocity pressure, velocity is 4,005 x 0.25 = about 1,000 fpm, giving about 2,000 CFM. Water example: 100,000 BTU/h at a 20 °F difference needs 100,000 ÷ (500 x 20) = 10 gpm." },
                { type: "list", title: "Consequences", items: [
                  "Undersized ducts or pipes: noise, high static or head, low flow and premature failure.",
                  "Low airflow or water flow: too large a temperature difference and poor capacity.",
                  "Poor airflow or zoning: humidity and comfort complaints.",
                  "Reused refrigerant lines: confirm size, condition, length, lift and cleanliness, or replace them."
                ] }
              ]
            },
            {
              id: 'ch12-s6',
              title: '11.6 Designing and Sizing Retrofit Equipment (C-10.04)',
              content: [
                { type: "list", title: "Design Checks", items: [
                  "Select from the calculated load and the design temperatures.",
                  "Choose capacity control, such as staging or variable speed.",
                  "Decide on backup or supplemental heat for heat pumps.",
                  "Check blower capacity, pressure drops, outdoor ambient limits and local code.",
                  "Confirm refrigerant safety requirements for the room size.",
                  "Estimate energy and greenhouse gas effects."
                ] },
                { type: "text", text: "Refrigerant emissions are compared as CO2 equivalent: mass x GWP. For example, 10 kg of R-410A with a GWP of 2,088 equals about 20.9 tonnes of CO2 equivalent if released." },
                { type: "callout", style: "exam-tip", text: "When a retrofit underperforms, suspect airflow, sizing and distribution limits, not only the new equipment." }
              ]
            },
            {
              id: 'ch12-s7',
              title: '11.7 Retrofitting Controls (C-10.05)',
              content: [
                { type: "list", title: "Planning Points", items: [
                  "List the required functions and the existing controls that will stay.",
                  "Check conductor count, voltage, compatibility and communication protocol.",
                  "Decide whether to add wire or use wireless or hybrid components.",
                  "Define control approach: staging, modulation, ventilation, filtration and alarm limits.",
                  "Commission the new sequence and give the client instructions."
                ] },
                { type: "text", text: "Dual fuel systems pair a heat pump with a furnace. The control needs a switchover temperature and must lock out the combinations the manufacturer does not permit, for example running a heat pump with a coil downstream of an operating furnace." },
                { type: "text", text: "Scenario: a heat pump replaces an air conditioner, but the thermostat cable has too few conductors for the reversing valve and common. Plan a new cable or a manufacturer approved adapter before installation day." }
              ]
            },
            {
              id: 'ch12-s8',
              title: '11.8 Summary',
              content: [
                { type: "list", items: [
                  "Measure and record the existing system first.",
                  "Recalculate the load; do not copy the old size.",
                  "Convert refrigerants only with manufacturer approval and matching safety class.",
                  "Check that ducts, piping, power and controls can serve the new equipment.",
                  "Set a baseline so savings can be verified."
                ] }
              ]
            }
          ]
        },
      ]
    },

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 4
    // Based on: RSOS 2024 (MWA D: Performs Installation)
    // ============================================================
    {
      id: 'part-4',
      number: 4,
      title: 'Performs Installation',
      description: 'Physical assembly: mounting equipment, piping integration, control wiring, and air delivery setup.',
      weight: '26 questions (20.8% of Total Exam)',

      chapters: [

        // ============================================================
        // CHAPTER 14: INSTALLING HVAC/R SYSTEMS (Task D-11)
        // Exam Weight: 54% of MWA D
        // ============================================================
        {
          id: 'ch-14',
          number: 12,
          title: 'Installing HVAC/R Systems and Components',
          subtitle: 'Layout, assembly, placement, supports, piping, holding charge and retrofits (D-11)',
          isFree: false,
          estimatedMinutes: 60,
          sections: [
            {
              id: 'ch14-s1',
              title: '12.1 Confirming the Layout (D-11.01)',
              content: [
                { type: "text", text: "Task D-11 turns the plan into a working system. Before anything is lifted, confirm that what arrived and what exists on site still match the drawings and take-off." },
                { type: "list", title: "Pre-Installation Checks", items: [
                  "Check equipment model, capacity, voltage and refrigerant against the take-off.",
                  "Measure the location, access route and clearances again.",
                  "Confirm electrical, gas, water and drain services are where they are needed and correctly sized.",
                  "Check pads, curbs, roof openings and structural supports.",
                  "Record any change and get approval before proceeding."
                ] },
                { type: "callout", style: "exam-tip", text: "If the site differs from the drawing, the correct answer is to verify, document and get the change approved, not to make it fit on your own." }
              ]
            },
            {
              id: 'ch14-s2',
              title: '12.2 Unpacking and Assembling Equipment (D-11.02)',
              content: [
                { type: "list", title: "Pre-Checks", items: [
                  "Inspect for shipping damage and check for a holding charge where the unit is shipped with one.",
                  "Remove shipping bolts, blocks and restraints exactly as instructed.",
                  "Spin fans and pumps by hand and check for loose wiring and fittings.",
                  "Keep openings capped until the connection is made.",
                  "Confirm direction of airflow, water flow and refrigerant flow before fastening parts in place.",
                  "Plan rigging from the unit weight and centre of gravity, and lift only at the marked points."
                ] },
                { type: "table", headers: ["Component", "Orientation point"], rows: [
                  ["Filter drier and solenoid valve", "Arrow in the direction of flow"],
                  ["Check valve", "Arrow in the permitted flow direction, correct mounting position"],
                  [
                    "TXV sensing bulb",
                    "Tight on a clean horizontal suction line near the evaporator outlet, insulated, positioned as instructed"
                  ],
                  [
                    "TXV external equalizer",
                    "Connected downstream of the bulb; never capped on a valve that requires it"
                  ],
                  ["Pump and strainer", "Flow arrow followed, strainer upstream of the pump"],
                  ["Vibration eliminator", "Installed parallel to the compressor crankshaft"]
                ] },
                { type: "callout", style: "warning", text: "A damaged coil, crushed line or missing part should be reported before installation. Never stand under a suspended load, and use only rated rigging inspected before use." }
              ]
            },
            {
              id: 'ch14-s3',
              title: '12.3 Placing and Securing Equipment (D-11.03)',
              content: [
                { type: "list", title: "Placement", items: [
                  "Set equipment level unless the manufacturer specifies a pitch for drainage.",
                  "Keep service and airflow clearances.",
                  "Anchor to suit the weight, wind and seismic requirements.",
                  "Fit isolators so the equipment floats freely, and do not short circuit them with rigid piping, conduit or bolts.",
                  "Use flexible connections where the manufacturer or specification calls for them.",
                  "Raise outdoor units above expected snow and ice, and provide a path for defrost water."
                ] },
                { type: "table", headers: ["Isolation device", "Typical use"], rows: [
                  ["Neoprene pad", "Light or higher speed equipment"],
                  ["Spring isolator", "Larger or lower speed equipment needing more deflection"],
                  ["Inertia base", "Pumps and equipment needing added mass for stability"],
                  ["Flexible connector", "Keeps vibration out of piping or ducts"]
                ] },
                { type: "text", text: "Scenario: a new rooftop unit is loud inside the building. Check whether shipping restraints were removed, whether isolators are compressed solid and whether rigid conduit or piping bridges them." }
              ]
            },
            {
              id: 'ch14-s4',
              title: '12.4 Fasteners, Brackets and Hangers (D-11.06)',
              content: [
                { type: "table", headers: ["Base material", "Typical fastening", "Watch for"], rows: [
                  [
                    "Concrete",
                    "Wedge, sleeve or drop-in anchors, adhesive anchors",
                    "Embedment, edge distance, cracks, reinforcing and post-tension cables"
                  ],
                  [
                    "Structural steel",
                    "Beam clamps, bolts, welded attachments",
                    "Do not drill or weld structure without approval"
                  ],
                  [
                    "Wood framing",
                    "Lag screws and through bolts into solid members",
                    "Splitting and member capacity"
                  ],
                  ["Wallboard", "Toggle or hollow wall anchors", "Light loads only; fasten equipment to framing"]
                ] },
                { type: "list", title: "Good Practice", items: [
                  "Know the total weight, including refrigerant, water, ice and accessories.",
                  "Do not assume the load divides equally; the centre of gravity may be off centre.",
                  "Follow the anchor manufacturer for hole size, cleaning and torque.",
                  "Isolate copper from steel supports to prevent galvanic corrosion and chafing.",
                  "Use powder actuated tools only if trained and authorized."
                ] }
              ]
            },
            {
              id: 'ch14-s5',
              title: '12.5 Installing Piping and Tubing (D-11.07)',
              content: [
                { type: "text", text: "Materials, line sizing, brazing and joint types are covered in chapter 7. At installation the focus is routing, components, support and protection." },
                { type: "list", title: "Installation Points", items: [
                  "Purge with low flow dry nitrogen while brazing to prevent oxide scale.",
                  "Protect heat sensitive valves with a wet wrap or remove internal parts as instructed.",
                  "Slope and trap suction and discharge lines for oil return as the design requires.",
                  "A double suction riser serves wide capacity changes: the small riser carries oil at low load and both carry gas at full load.",
                  "Typical liquid line order: receiver, king valve, filter drier, sight glass, solenoid valve, expansion valve. An oil separator goes in the discharge line.",
                  "Support lines near valves and heavy parts, allow for expansion and sleeve penetrations.",
                  "Seal and firestop penetrations, then pressure test before insulating the joints."
                ] },
                { type: "list", title: "Drains and Hydronics", items: [
                  "Condensate drains slope continuously to an approved point, with a trap sized for fan pressure.",
                  "Fit a secondary pan or float switch where a leak would cause damage.",
                  "Hydronic loops need an expansion tank, air separation, balancing valves and complete air purging."
                ] }
              ]
            },
            {
              id: 'ch14-s6',
              title: '12.6 Applying a Holding Charge (D-11.08)',
              content: [
                { type: "keyTerm", term: "Holding Charge", definition: "A small quantity of refrigerant or dry nitrogen that keeps a system at positive pressure so air and moisture cannot enter before final charging or start-up." },
                { type: "list", title: "Refrigerant Holding Charge", items: [
                  "Confirm the system has passed pressure testing and evacuation.",
                  "Identify the refrigerant from the nameplate.",
                  "Weigh the amount added.",
                  "Add until the system is above atmospheric pressure.",
                  "Label the system and record type, quantity, temperature, pressure and date."
                ] },
                { type: "callout", style: "warning", text: "Liquid refrigerant entering a deep vacuum flashes and gets very cold. On water cooled heat exchangers this can freeze the water and burst tubes. Keep water flowing and raise the pressure with vapour first, following the manufacturer procedure." }
              ]
            },
            {
              id: 'ch14-s7',
              title: '12.7 Refrigerant and Oil Retrofits (D-11.04)',
              content: [
                { type: "text", text: "Chapter 11 covers how to choose a substitute refrigerant. This task is carrying the conversion out." },
                { type: "list", title: "Conversion Procedure", items: [
                  "Record operating readings as a baseline.",
                  "Recover the refrigerant into an identified cylinder and weigh it.",
                  "Drain the old oil and measure the amount removed, then add the approved oil in the specified amount.",
                  "Replace filter driers, seals and any components the approval requires.",
                  "Pressure test, evacuate and charge by weight.",
                  "Set superheat and check subcooling, temperatures and amperage.",
                  "Check oil level and quality after running, then label and document."
                ] },
                { type: "callout", style: "exam-tip", text: "Measuring the oil removed matters because it guides how much new oil to add. Too much oil is harmful, just as too little is." }
              ]
            },
            {
              id: 'ch14-s8',
              title: '12.8 Retrofitting Equipment and Components (D-11.05)',
              content: [
                { type: "list", title: "Sequence", items: [
                  "Lock out and verify all energy sources, including gas and water.",
                  "Recover refrigerant before disconnecting.",
                  "Disconnect and remove old equipment safely and handle it as regulated waste where required.",
                  "Measure and adapt connections, supports, drains and power.",
                  "Integrate with the existing furnace, boiler or distribution system.",
                  "Commission and update drawings, labels and records."
                ] },
                { type: "table", headers: ["Existing system", "Heat pump retrofit concern"], rows: [
                  ["Forced air furnace", "Coil fit, airflow and static pressure, control switchover"],
                  [
                    "Hydronic boiler",
                    "Water temperature the heat pump can supply compared with what the emitters need"
                  ],
                  ["Older air conditioner", "Line set suitability, electrical supply, defrost drainage"]
                ] }
              ]
            },
            {
              id: 'ch14-s9',
              title: '12.9 Summary',
              content: [
                { type: "list", items: [
                  "Verify layout, equipment and utilities before lifting.",
                  "Check orientation and flow direction on every component.",
                  "Level, anchor and isolate equipment correctly.",
                  "Choose fasteners for the base material and real load.",
                  "Braze with nitrogen, support piping and pressure test before insulating.",
                  "Retrofit only with recovery, correct oil, correct charge and complete records."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 15: INSTALLING CONTROL SYSTEMS (Task D-12)
        // Exam Weight: 23% of MWA D
        // ============================================================
        {
          id: 'ch-15',
          number: 13,
          title: 'Installing Control Systems',
          subtitle: 'Placing, connecting and retrofitting control systems (D-12)',
          isFree: false,
          estimatedMinutes: 50,
          sections: [
            {
              id: 'ch15-s1',
              title: '13.1 Preparing to Install (D-12.01)',
              content: [
                { type: "text", text: "Task D-12 installs the control system planned in chapter 10. A correctly selected device still gives wrong results if it is mounted in the wrong place, wired incorrectly or left with the wrong settings." },
                { type: "list", title: "Pre-Checks", items: [
                  "Compare each device with the drawings, point list and specifications.",
                  "Check model, range, voltage and signal type before mounting.",
                  "Read the wiring diagram and sequence of operation.",
                  "Inspect for shipping damage and missing parts.",
                  "Lock out power before working on connections, and verify it is off."
                ] }
              ]
            },
            {
              id: 'ch15-s2',
              title: '13.2 Mounting and Configuring Components (D-12.01)',
              content: [
                { type: "table", headers: ["Device", "Installation point"], rows: [
                  [
                    "Room sensor or thermostat",
                    "Level, on a representative interior wall; seal the wall opening so cavity air does not affect it"
                  ],
                  ["Duct temperature sensor", "In well mixed air, long enough to reach into the airstream"],
                  ["Averaging sensor", "Spread across the whole duct or coil face"],
                  ["Immersion sensor", "In a thermowell with heat transfer compound"],
                  ["Surface pipe sensor", "Tight on a clean pipe and insulated"],
                  ["Pressure transducer", "With an isolation valve, oriented as instructed"],
                  ["Flow switch", "Arrow in flow direction, with the straight run the maker requires"],
                  ["Damper or valve actuator", "Full travel, correct rotation and correct failure position"]
                ] },
                { type: "list", title: "Hardware Configuration", items: [
                  "Set DIP switches and jumpers before powering the device.",
                  "Common settings include heat pump or conventional, electric or gas heat, O or B reversing valve operation, staging, sensor type and network address.",
                  "Record the settings on the drawing or in the service log."
                ] },
                { type: "callout", style: "exam-tip", text: "If a new control runs the fan or reversing valve wrongly and the wiring is correct, check the configuration settings before replacing parts." }
              ]
            },
            {
              id: 'ch15-s3',
              title: '13.3 Circuit and Load Calculations (D-12.02)',
              content: [
                { type: "list", title: "Basics", items: [
                  "**Ohm's law**: V = I x R.",
                  "**Transformer capacity**: add the volt-amperes of all connected loads, allowing for inrush.",
                  "**Voltage drop**: current x resistance of the full conductor loop."
                ] },
                { type: "text", text: "Example: 18 AWG copper is about 6.4 ohms per 1,000 ft. A device 100 ft away has 200 ft of conductor, about 1.3 ohms. At 1 A the drop is 1.3 V, over 5% of a 24 V supply. Use a larger conductor or relocate the supply if the device cannot accept it." },
                { type: "callout", style: "warning", text: "Do not connect transformers in parallel or share commons between supplies unless the diagram shows it. Out of phase supplies can damage controls." }
              ]
            },
            {
              id: 'ch15-s4',
              title: '13.4 Wiring, Tubing and Termination (D-12.02)',
              content: [
                { type: "table", headers: ["Terminal", "Usual function"], rows: [
                  ["R (or Rh and Rc)", "24 V supply"],
                  ["C", "Common"],
                  ["Y", "Compressor or cooling call"],
                  ["G", "Indoor fan"],
                  ["W", "Heating or auxiliary heat"],
                  ["O or B", "Reversing valve"]
                ], notes: "Usual conventions only. Wire to the equipment diagram, not to the conductor colour." },
                { type: "list", title: "Installation Practice", items: [
                  "Route cable neatly, support it and protect it at edges and openings.",
                  "Separate low voltage from line voltage as the electrical code requires.",
                  "Use the correct ferrules, lugs or connectors and do not exceed terminal ratings.",
                  "Label both ends to match the drawings and leave a service loop.",
                  "Check for loose strands and tug test each termination.",
                  "For pneumatic controls, use clean dry air, tight fittings and no kinks."
                ] },
                { type: "text", text: "Wire safety devices so they interrupt the circuit they protect, usually in series with the load control. An open limit must stop the equipment." }
              ]
            },
            {
              id: 'ch15-s5',
              title: '13.5 Communication Networks (D-12.02)',
              content: [
                { type: "list", title: "RS-485 Rules (BACnet MS/TP and Modbus RTU)", items: [
                  "Use the cable type the controller manufacturer specifies, often shielded twisted pair for RS-485.",
                  "Wire as a daisy chain; avoid star and long stub branches unless allowed.",
                  "Keep polarity the same at every device.",
                  "Fit termination only at the two ends, commonly 120 ohms.",
                  "Ground the shield as instructed, commonly at one end only.",
                  "Give each device a unique address and matching baud rate and protocol."
                ] },
                { type: "table", headers: ["Symptom", "Check"], rows: [
                  ["One device offline", "Power, address, its connections"],
                  ["All devices after one point offline", "Break or reversed polarity at that point"],
                  ["Intermittent communication", "Termination, shield, noise source, duplicate address"]
                ] }
              ]
            },
            {
              id: 'ch15-s6',
              title: '13.6 Checking the Installation',
              content: [
                { type: "list", title: "Point to Point Checkout", items: [
                  "Inspect wiring against the diagram before applying power.",
                  "Measure supply voltage, for example about 24 V between R and C.",
                  "Verify every input reads a believable value, compared with a test instrument.",
                  "Command every output and watch the actual device move or start.",
                  "Test each safety and interlock as the manufacturer directs.",
                  "Update drawings to show the system as installed."
                ] },
                { type: "text", text: "Scenario: a chilled water valve opens when the controller commands it closed. The signal is present and the wiring is correct. Check the actuator direction and configuration, and whether the valve is normally open or normally closed." },
                { type: "callout", style: "warning", text: "Never leave a safety device jumpered. A temporary jumper for testing is used only where the manufacturer procedure allows it, under attendance, and is removed immediately." }
              ]
            },
            {
              id: 'ch15-s7',
              title: '13.7 Retrofitting Control Systems (D-12.03)',
              content: [
                { type: "list", title: "Sequence", items: [
                  "Record how the existing system operates, including faults.",
                  "Lock out and verify energy sources.",
                  "Photograph and label every conductor and tube before removal.",
                  "Trace what each old wire does; do not rely on colour.",
                  "Remove or clearly identify abandoned devices and wiring.",
                  "Install, configure and check the new devices.",
                  "Commission the sequence, train the user and update documentation."
                ] },
                { type: "text", text: "Old and new systems may use different voltages or signals. A line voltage thermostat cannot be replaced directly with a 24 V thermostat. Interfaces such as relays or signal converters may be needed." },
                { type: "callout", style: "exam-tip", text: "The first step in a control retrofit is to document the existing wiring and operation before disconnecting anything." }
              ]
            },
            {
              id: 'ch15-s8',
              title: '13.8 Summary',
              content: [
                { type: "list", items: [
                  "Verify the device and diagram before mounting.",
                  "Mount sensors where they measure the true condition.",
                  "Check transformer load and voltage drop.",
                  "Wire to the diagram, label and separate from power wiring.",
                  "Terminate and address networks correctly.",
                  "Test every point and safety, then document."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 16: INSTALLING AIR DELIVERY SYSTEMS (Task D-11)
        // Exam Weight: 23% of MWA D
        // ============================================================
        {
          id: 'ch-16',
          number: 14,
          title: 'Installing Air Delivery Systems',
          subtitle: 'Ductwork, dampers, terminals, fans, filters and airflow checks (D-11)',
          isFree: false,
          estimatedMinutes: 45,
          sections: [
            {
              id: 'ch16-s1',
              title: '14.1 Duct Materials (D-11.02)',
              content: [
                { type: "text", text: "The air side delivers the capacity the refrigeration cycle produces. A system with a correct charge can still fail to cool or heat if ducts are undersized, leaky or badly installed. Air delivery work falls under Task D-11, installing HVAC/R systems." },
                { type: "table", headers: ["Material", "Typical use", "Note"], rows: [
                  ["Galvanized steel", "General supply and return ducts", "Gauge depends on size and pressure class"],
                  ["Stainless steel", "Corrosive, wet or food areas", "Higher cost"],
                  ["Aluminum", "Moisture prone locations", "Softer, needs suitable support"],
                  ["Duct board", "Low pressure insulated runs", "Keep interior surfaces intact"],
                  ["Flexible duct", "Short connections to outlets", "Stretch fully and support"],
                  ["Fabric duct", "Large open spaces", "Manufacturer suspension system"]
                ] },
                { type: "text", text: "Follow the drawings, specifications and SMACNA construction standards for gauge, seams, reinforcement and pressure class." }
              ]
            },
            {
              id: 'ch16-s2',
              title: '14.2 Layout and Fittings (D-11.02)',
              content: [
                { type: "list", title: "Layout Rules", items: [
                  "Keep runs short and direct.",
                  "Use long radius elbows, or turning vanes in square elbows.",
                  "Make transitions gradual to limit pressure loss.",
                  "Provide straight duct at fan inlets and outlets where possible.",
                  "Allow access for dampers, coils, filters and cleaning."
                ] },
                { type: "table", headers: ["Problem", "Effect"], rows: [
                  ["Sharp elbow or abrupt transition", "High pressure drop and noise"],
                  ["Crushed or sagging flexible duct", "Low airflow to the room"],
                  ["Too few or undersized returns", "High static pressure, noise, poor airflow"],
                  ["Poor fan outlet connection", "Lost fan performance (system effect)"]
                ] },
                { type: "callout", style: "exam-tip", text: "For one weak outlet, check the branch first: damper position, crushed flex, disconnected joint. For low airflow everywhere, check the filter, coil, fan and returns." }
              ]
            },
            {
              id: 'ch16-s3',
              title: '14.3 Supports, Sealing and Insulation (D-11.02 – D-11.06)',
              content: [
                { type: "list", title: "Good Practice", items: [
                  "Support ducts from structure at the spacing the standard requires, not from other services.",
                  "Seal joints and seams with mastic or listed tape to the required seal class.",
                  "Do not rely on ordinary cloth duct tape.",
                  "Connect fans and air handlers with flexible connectors to limit vibration.",
                  "Insulate ducts in unconditioned spaces and where condensation can form.",
                  "Keep the vapour barrier continuous and do not compress the insulation."
                ] },
                { type: "text", text: "Insulation value and type come from the Ontario Building Code, energy code and specification. Flexible duct should be pulled tight, with wide supports that do not pinch it and gentle bends." }
              ]
            },
            {
              id: 'ch16-s4',
              title: '14.4 Dampers and Fire Protection',
              content: [
                { type: "table", headers: ["Damper", "Purpose", "Installation point"], rows: [
                  [
                    "Balancing damper",
                    "Sets branch airflow",
                    "Accessible, with a locking handle, away from the outlet where practical"
                  ],
                  ["Backdraft damper", "Stops reverse flow", "Correct direction and position"],
                  [
                    "Fire damper",
                    "Closes to stop fire spreading through a rated assembly",
                    "Listed sleeve, angles and clearances, with access door"
                  ],
                  [
                    "Smoke damper",
                    "Limits smoke movement",
                    "Actuator connected to the fire alarm or detection system"
                  ]
                ] },
                { type: "callout", style: "warning", text: "Install fire and smoke dampers exactly as their listing and instructions require. A screw, rigid connection or missing access door can stop the damper working or prevent inspection. Inspect and test as the fire code requires." }
              ]
            },
            {
              id: 'ch16-s5',
              title: '14.5 Terminals, Grilles and Diffusers (D-11.03)',
              content: [
                { type: "list", title: "Terminal Devices", items: [
                  "**Supply diffusers**: chosen for airflow, throw and noise.",
                  "**Return grilles**: placed to draw air across the space without short circuiting the supply.",
                  "**VAV boxes**: need the straight inlet duct the manufacturer specifies for accurate flow sensing, and access to controller and reheat.",
                  "**Zone dampers**: provide a relief or bypass strategy so static pressure stays within limits."
                ] },
                { type: "text", text: "Scenario: a room is drafty under a diffuser while the far side stays warm. Check airflow at the outlet, the diffuser pattern and size, and the return location." }
              ]
            },
            {
              id: 'ch16-s6',
              title: '14.6 Fans, Filters and Ventilation',
              content: [
                { type: "list", title: "Installation Checks", items: [
                  "Check fan rotation, drive alignment, belt tension and guards.",
                  "Fit filters in sealed racks with the arrow in the airflow direction.",
                  "Use the filter rating specified, and confirm the fan can handle its pressure drop. A higher MERV rating usually adds resistance.",
                  "Pipe condensate from coils and heat recovery ventilators to an approved drain.",
                  "Separate outdoor air intakes from exhausts and vents as the code requires.",
                  "Balance supply and exhaust on heat and energy recovery ventilators."
                ] },
                { type: "callout", style: "warning", text: "Return duct leaks or strong exhaust can depressurize a mechanical room and pull combustion products back from fuel burning appliances. Seal return ducts and verify combustion air and venting." }
              ]
            },
            {
              id: 'ch16-s7',
              title: '14.7 Checking Airflow',
              content: [
                { type: "keyTerm", term: "External Static Pressure", definition: "The resistance the fan must overcome outside the equipment: ducts, grilles and external accessories." },
                { type: "text", text: "Measure supply static and return static, then add them without the negative sign. For example, +0.30 in. w.c. supply and -0.25 in. w.c. return give 0.55 in. w.c. If the unit is rated for 0.50 in. w.c., airflow is likely low. Measurement points depend on what the manufacturer counts as external." },
                { type: "list", title: "Checkout", items: [
                  "Inspect for open dampers, clean filters and coils and sealed joints.",
                  "Measure static pressure and compare with the fan table.",
                  "Measure airflow at outlets or by duct traverse.",
                  "Balance to design values and record them."
                ] }
              ]
            },
            {
              id: 'ch16-s8',
              title: '14.8 Summary',
              content: [
                { type: "list", items: [
                  "Install duct to the standard for its pressure class.",
                  "Smooth layouts reduce pressure drop and noise.",
                  "Seal, support and insulate continuously.",
                  "Fire and smoke dampers follow their listing.",
                  "Verify static pressure and airflow before handover."
                ] }
              ]
            }
          ]
        },
      ]
    },

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 5
    // Based on: RSOS 2024 (MWA E: Performs Commissioning)
    // ============================================================
    {
      id: 'part-5',
      number: 5,
      title: 'Performs Commissioning',
      description: 'Bringing systems online: pre-start checks, charging, component setup, and performance verification.',
      weight: '22 questions (17.6% of Total Exam)',

      chapters: [

        // ============================================================
        // CHAPTER 18: STARTING UP SYSTEMS (Task E-13)
        // Exam Weight: 54% of MWA E
        // ============================================================
        {
          id: 'ch-18',
          number: 15,
          title: 'Commissioning Systems and Components',
          subtitle: 'Pre-start checks, start-up, charging and component set-up (E-13)',
          isFree: false,
          estimatedMinutes: 55,
          sections: [
            {
              id: 'ch18-s1',
              title: '15.1 Pre-Start-Up Checks (E-13.01)',
              content: [
                { type: "text", text: "Task E-13 brings new and retrofitted systems into service. Many early failures come from starting equipment before it is ready, so the pre-start checks come before any power is applied to the compressor." },
                { type: "table", headers: ["Area", "Check"], rows: [
                  ["Installation", "Complete, level and secured; field installed parts fitted"],
                  [
                    "Moving parts",
                    "Shipping restraints removed as instructed; fans and pumps turn freely; guards in place"
                  ],
                  [
                    "Refrigerant circuit",
                    "Leak tested and evacuated, holding charge present, service valves in running position"
                  ],
                  ["Oil", "Correct level and type"],
                  ["Crankcase heater", "Energized for the time the manufacturer requires, often 24 hours"],
                  [
                    "Heat transfer medium",
                    "Water, glycol or brine filled, vented, correct concentration and flowing"
                  ],
                  ["Controls", "Wiring complete, settings and set points checked"]
                ] },
                { type: "list", title: "Before Starting", items: [
                  "Read the manufacturer start-up sheet and drawings.",
                  "Find out how the charge is to be determined: nameplate weight, line length adjustment, superheat or subcooling.",
                  "Record glycol or brine concentration with a suitable tester and confirm freeze protection."
                ] },
                { type: "callout", style: "warning", text: "Never start a compressor against a closed discharge valve, and do not energize a hermetic or scroll compressor while the system is in a vacuum." }
              ]
            },
            {
              id: 'ch18-s2',
              title: '15.2 Electrical Checks (E-13.01 – E-13.02)',
              content: [
                { type: "list", title: "Checks", items: [
                  "Verify voltage and phase against the nameplate before closing the disconnect.",
                  "Check the torque of power terminals as specified.",
                  "Confirm disconnect, overcurrent protection and bonding.",
                  "Measure voltage and amperage on every leg with the unit running."
                ] },
                { type: "text", text: "Voltage imbalance is the largest difference from the average, divided by the average, x 100. Example: 575, 580 and 567 V average 574 V. The largest difference is 7 V, so imbalance is about 1.2%. A common limit is 2%, because a small voltage imbalance causes a much larger current imbalance and motor heating." },
                { type: "callout", style: "exam-tip", text: "A three phase scroll compressor that is noisy, draws low current and builds little pressure difference is likely running backwards. Lock out and swap any two supply leads." }
              ]
            },
            {
              id: 'ch18-s3',
              title: '15.3 Start-Up of HVAC/R Systems (E-13.02)',
              content: [
                { type: "list", title: "Start-Up Sequence", items: [
                  "Confirm utilities: electricity, gas and water, plus drains.",
                  "Check rotation of fans, pumps and compressors.",
                  "Call for operation and follow the sequence of operation step by step.",
                  "Watch pressures, temperatures, amperage and sounds during the first minutes.",
                  "Test operating and safety controls as the manufacturer directs.",
                  "Let the system stabilize before judging the readings."
                ] },
                { type: "table", headers: ["Observation at start-up", "Possible cause"], rows: [
                  [
                    "Trips on high pressure",
                    "Condenser fan or water off, closed valve, overcharge, non-condensables"
                  ],
                  [
                    "Trips on low pressure",
                    "Low charge, closed or restricted liquid line, low airflow or water flow"
                  ],
                  [
                    "Compressor hums and does not start",
                    "Low voltage, failed capacitor, lost phase, seized compressor"
                  ],
                  ["Oil foaming and noise", "Liquid refrigerant in the oil or floodback"],
                  ["Nothing runs", "No power, open safety or control circuit, lockout or time delay"]
                ] }
              ]
            },
            {
              id: 'ch18-s4',
              title: '15.4 Start-Up of Control Systems (E-13.03)',
              content: [
                { type: "list", title: "Steps", items: [
                  "Confirm electrical, pneumatic and electronic connections.",
                  "Apply power and watch for faults.",
                  "Load or configure software, addresses, schedules and set points.",
                  "Check voltage, current, resistance or pressure signals against what the controller displays.",
                  "Confirm network, building automation and remote monitoring communication."
                ] },
                { type: "text", text: "Scenario: a supply air sensor shows -40 or an extreme value on the screen. Check for an open or shorted sensor circuit, the wrong sensor type in the configuration or the wrong input point." }
              ]
            },
            {
              id: 'ch18-s5',
              title: '15.5 Completing the System Charge (E-13.04)',
              content: [
                { type: "list", title: "Charging Procedure", items: [
                  "Confirm the refrigerant from the nameplate.",
                  "Weigh in the charge, including any line length adjustment.",
                  "Operate the system with adequate load and record indoor and outdoor conditions.",
                  "Verify with subcooling, superheat, sight glass or level as the manufacturer directs.",
                  "Charge blends such as the 400 series as liquid, metering into a running low side if needed.",
                  "Recheck the oil level and label the system with refrigerant and total charge."
                ] },
                { type: "text", text: "Line length example: the factory charge covers 4.5 m, the installed run is 12 m and the chart calls for 30 g per extra metre. Add 7.5 x 30 = 225 g." },
                { type: "text", text: "A sight glass alone does not prove a correct charge. Low ambient temperature or little indoor load can also give misleading readings, so follow the manufacturer low ambient charging method." }
              ]
            },
            {
              id: 'ch18-s6',
              title: '15.6 Setting Up Primary and Secondary Components (E-13.05)',
              content: [
                { type: "table", headers: ["Component", "What it does", "Set-up check"], rows: [
                  [
                    "Expansion valve",
                    "Controls evaporator superheat",
                    "Adjust in small steps and wait for stability"
                  ],
                  [
                    "Evaporator pressure regulator",
                    "Keeps evaporator pressure from falling below a set value",
                    "Set for the required evaporator temperature"
                  ],
                  [
                    "Crankcase pressure regulator",
                    "Limits compressor suction pressure during pull-down",
                    "Set from compressor amperage and pressure limits"
                  ],
                  [
                    "Head pressure control",
                    "Keeps enough liquid pressure in low ambient",
                    "Set to manufacturer value"
                  ],
                  ["Balancing valve", "Sets water flow", "Adjust to design flow and record"],
                  ["Expansion tank", "Accepts water expansion", "Precharge matched to the system fill pressure"],
                  ["Relief valve", "Protects against overpressure", "Correct rating, safe discharge, never capped"]
                ] },
                { type: "list", title: "Adjustment Habits", items: ["Change one adjustment at a time.", "Record the as-found and as-left values."] },
                { type: "callout", style: "exam-tip", text: "Before adjusting an expansion valve, confirm airflow or water flow, charge and bulb mounting. Adjusting the valve cannot correct those faults." }
              ]
            },
            {
              id: 'ch18-s7',
              title: '15.7 Summary',
              content: [
                { type: "list", items: [
                  "Complete pre-start checks, including oil, crankcase heat and flow.",
                  "Verify voltage, phase and rotation.",
                  "Follow the sequence of operation and test safeties.",
                  "Prove control signals and communication.",
                  "Weigh in, verify and label the charge.",
                  "Set regulators and water side components and record the values."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 19: VERIFYING PERFORMANCE (Task E-14)
        // Exam Weight: 46% of MWA E
        // ============================================================
        {
          id: 'ch-19',
          number: 16,
          title: 'Performance Verification and Optimization',
          subtitle: 'Operating parameters, integration, optimization and documentation (E-14)',
          isFree: false,
          estimatedMinutes: 50,
          sections: [
            {
              id: 'ch19-s1',
              title: '16.1 Verifying Operating Parameters (E-14.01)',
              content: [
                { type: "text", text: "Task E-14 proves that a running system does what it was designed to do. Compare measured values with the design data, the nameplate and the manufacturer instructions, under stable conditions and a reasonable load." },
                { type: "table", headers: ["Measurement", "Tells you"], rows: [
                  ["Superheat", "How well the evaporator is fed and whether liquid can return to the compressor"],
                  ["Subcooling", "Whether solid liquid reaches the expansion device"],
                  ["Suction and discharge pressure", "Evaporating and condensing temperatures"],
                  ["Discharge temperature", "Compressor stress"],
                  ["Air or water temperature difference", "Heat transfer and flow"],
                  ["Voltage and amperage", "Motor loading and electrical condition"]
                ] },
                { type: "text", text: "Typical comfort cooling values are about 8 to 12 °F of evaporator superheat with an expansion valve, about 8 to 15 °F of subcooling and about 16 to 22 °F of air temperature drop. These are only guides. Manufacturer values and indoor conditions decide. Chapter 5 works through superheat and subcooling." },
                { type: "list", title: "Calculations", items: [
                  "Superheat = suction line temperature minus saturation temperature at suction pressure.",
                  "Subcooling = saturation temperature at liquid pressure minus liquid line temperature.",
                  "Compression ratio = absolute discharge pressure divided by absolute suction pressure."
                ] }
              ]
            },
            {
              id: 'ch19-s2',
              title: '16.2 Calibration, Set Points and Safety Controls (E-14.01)',
              content: [
                { type: "list", title: "Tasks", items: [
                  "Compare each sensor with an accurate reference and apply the offset or replace it.",
                  "Program set points, schedules, alarms and limits from the specification.",
                  "Set differentials to avoid short cycling.",
                  "Test pressure, temperature and flow switches as the manufacturer directs.",
                  "Confirm that an alarm reaches the person who must respond."
                ] },
                { type: "table", headers: ["Safety control", "Safe way to prove it"], rows: [
                  [
                    "High pressure control",
                    "Raise head pressure in a controlled, attended manufacturer procedure and watch the gauge"
                  ],
                  ["Low pressure control", "Pump down or restrict the liquid supply as instructed"],
                  ["Flow switch", "Stop the flow and confirm the equipment stops"],
                  ["Low temperature limit", "Cool the element or use the specified test and confirm the action"]
                ] },
                { type: "callout", style: "warning", text: "Never test a safety control by defeating another one, and never let pressure exceed the equipment rating. If a safety does not operate, the system is not ready for handover." }
              ]
            },
            {
              id: 'ch19-s3',
              title: '16.3 Capacity and Efficiency Checks (E-14.01)',
              content: [
                { type: "list", title: "Formulas", items: [
                  "**Air sensible capacity**: BTU/h = 1.08 x CFM x temperature difference in °F.",
                  "**Water capacity**: BTU/h = 500 x US gpm x temperature difference in °F.",
                  "**COP**: capacity divided by power input in the same units."
                ] },
                { type: "text", text: "Example: 1,200 CFM cooled by 18 °F gives 1.08 x 1,200 x 18 = about 23,300 BTU/h of sensible capacity. Example: 10.5 kW of cooling for 3.5 kW of input is a COP of 3.0." },
                { type: "callout", style: "exam-tip", text: "A low air temperature drop does not always mean low charge. High airflow or high humidity also lowers it, so check airflow and conditions before adding refrigerant." }
              ]
            },
            {
              id: 'ch19-s4',
              title: '16.4 Verifying System Integration (E-14.02)',
              content: [
                { type: "list", title: "Integration Checks", items: [
                  "Confirm new equipment works with existing equipment without fighting it.",
                  "Check staging and lead and lag rotation.",
                  "Verify interlocks: exhaust and make-up air, pumps and compressors, dampers and fans.",
                  "Verify response to fire alarm, smoke control and emergency power signals with the responsible trades.",
                  "Check building automation points, trends and alarms."
                ] },
                { type: "text", text: "Scenario: heating and cooling run at the same time in one zone. Check set points and deadband, schedules in both controllers and which controller has priority." }
              ]
            },
            {
              id: 'ch19-s5',
              title: '16.5 System Optimization (E-14.03)',
              content: [
                { type: "table", headers: ["Adjustment", "Benefit", "Limit to respect"], rows: [
                  ["Fan and pump speed", "Lower energy use", "Minimum airflow, water flow and ventilation"],
                  [
                    "Supply temperature or pressure reset",
                    "Less compressor and fan work",
                    "Comfort, humidity and product temperature"
                  ],
                  ["Schedules and setbacks", "Less run time", "Occupancy and recovery time"],
                  [
                    "Head pressure set point",
                    "Lower compression ratio",
                    "Expansion valve pressure drop and oil return"
                  ],
                  ["Loop tuning", "Stable control, less wear", "Response time"]
                ] },
                { type: "text", text: "Change one setting at a time, allow the system to stabilize, record the effect and keep the original values so they can be restored." }
              ]
            },
            {
              id: 'ch19-s6',
              title: '16.6 Commissioning Documentation (E-14.04)',
              content: [
                { type: "list", title: "Handover", items: [
                  "Record test results, readings, weather and load conditions.",
                  "Complete start-up sheets and commissioning reports.",
                  "List deficiencies in a punch list with who will correct them.",
                  "Update drawings and control settings to as-built condition.",
                  "Explain operation, alarms, filter changes and service needs to the end user.",
                  "Hand over manuals, warranty information and service documents."
                ] },
                { type: "callout", style: "exam-tip", text: "Commissioning is not finished when the equipment runs. It is finished when performance is verified, recorded and explained to the user." }
              ]
            },
            {
              id: 'ch19-s7',
              title: '16.7 Summary',
              content: [
                { type: "list", items: [
                  "Measure under stable conditions and compare with design values.",
                  "Calibrate sensors and prove safety controls.",
                  "Check capacity with flow and temperature difference.",
                  "Verify the new system works with everything it connects to.",
                  "Optimize within limits and document the results."
                ] }
              ]
            }
          ]
        },
      ]
    },

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 6
    // Based on: RSOS 2024 (MWA F: Performs Maintenance and Service)
    // ============================================================
    {
      id: 'part-6',
      number: 6,
      title: 'Maintenance and Service',
      description: 'The core of the service trade: preventive maintenance, systematic diagnostics, and precision mechanical/electrical repairs.',
      weight: '31 questions (24.8% of Total Exam)',

      chapters: [

        // ============================================================
        // CHAPTER 21: PERFORMING MAINTENANCE (Task F-15)
        // Exam Weight: 21% of MWA F
        // ============================================================
        {
          id: 'ch-21',
          number: 17,
          title: 'Performing Maintenance',
          subtitle: 'Inspection, scheduled and predictive maintenance, testing and optimization (F-15)',
          isFree: false,
          estimatedMinutes: 55,
          sections: [
            {
              id: 'ch21-s1',
              title: '17.1 Maintenance Approaches',
              content: [
                { type: "text", text: "Task F-15 keeps systems safe, reliable and efficient. Maintenance finds wear and drift before they become a breakdown." },
                { type: "table", headers: ["Approach", "Trigger", "Example"], rows: [
                  ["Reactive", "Something has failed", "Replacing a seized fan motor"],
                  ["Preventive (scheduled)", "Time or run hours", "Changing filters and checking belts each season"],
                  ["Predictive", "Measured condition and trends", "Planning a bearing change from rising vibration"]
                ] }
              ]
            },
            {
              id: 'ch21-s2',
              title: '17.2 Inspecting Systems (F-15.01)',
              content: [
                { type: "list", title: "Inspection Workflow", items: [
                  "Read operating logs, alarm history and the last service report first.",
                  "Ask the user what has changed or seems unusual.",
                  "Simulate a demand and watch the full sequence of operation.",
                  "Check safeties, oil level, airflow, water flow and damper movement.",
                  "Record abnormalities and flag items that need further service."
                ] },
                { type: "table", headers: ["Sense", "What it may reveal"], rows: [
                  ["Sight", "Oil stains, corrosion, ice, dirt, burnt terminals, damaged insulation"],
                  ["Sound", "Bearing noise, rattles, chattering contactor, liquid slugging, hissing leak"],
                  ["Touch (only when safe)", "Vibration, abnormal line temperature"],
                  ["Smell", "Burnt winding or insulation, gas, mould"]
                ] },
                { type: "callout", style: "warning", text: "Lock out and verify before touching electrical parts or moving equipment. Treat hot discharge lines and capacitors as hazards." }
              ]
            },
            {
              id: 'ch21-s3',
              title: '17.3 Scheduled Maintenance (F-15.02)',
              content: [
                { type: "table", headers: ["Item", "Typical tasks"], rows: [
                  ["Air filters", "Replace or clean; record the date and pressure drop"],
                  ["Coils", "Clean with a cleaner the manufacturer approves, rinse and comb fins"],
                  ["Belts and drives", "Check wear, tension and alignment"],
                  ["Bearings and motors", "Lubricate with the specified type and amount; do not over grease"],
                  ["Electrical connections", "Torque to specification; inspect contactor contacts"],
                  ["Drains and pans", "Clean, treat and test the flow and float switch"],
                  ["Compressor and gearbox oil", "Check level and condition; change as scheduled"],
                  ["Water and glycol", "Check treatment, freeze point, pH and corrosion"],
                  ["Crankcase heater, solenoids, check valves", "Confirm operation"]
                ] },
                { type: "text", text: "Frequency comes from the manufacturer, run hours, environment and contract. A kitchen, a coastal site or a dusty plant needs shorter intervals." },
                { type: "callout", style: "exam-tip", text: "Strong acid or alkaline cleaners can damage aluminum fins and microchannel coils. The correct answer is the manufacturer approved cleaner." }
              ]
            },
            {
              id: 'ch21-s4',
              title: '17.4 Predictive Maintenance (F-15.02)',
              content: [
                { type: "table", headers: ["Technique", "Finds", "Note"], rows: [
                  [
                    "Thermal imaging",
                    "Loose connections, overloaded parts, blocked coil circuits",
                    "Compare similar points under load; shiny metal reads falsely"
                  ],
                  ["Vibration analysis", "Imbalance, misalignment, bearing wear", "Compare with a baseline"],
                  ["Oil analysis", "Acid, moisture, wear metals", "Trend results over time"],
                  [
                    "Trend logs",
                    "Slow changes in temperature, pressure or run time",
                    "Compare under similar conditions"
                  ]
                ] },
                { type: "text", text: "Scenario: a thermal image shows one phase terminal much hotter than the other two at similar current. Lock out, inspect and repair the connection, then retest under load." }
              ]
            },
            {
              id: 'ch21-s5',
              title: '17.5 Testing Components and Fluids (F-15.03)',
              content: [
                { type: "list", title: "Tests", items: [
                  "**Motor insulation**: test with a megohmmeter as the manufacturer directs, with electronics and drives disconnected. Never test a compressor under vacuum.",
                  "**Capacitors**: discharge safely, then compare microfarads with the rating and printed tolerance.",
                  "**Contactors and relays**: check coil resistance and voltage drop across closed contacts.",
                  "**Voltage**: check imbalance, voltage drop, grounding and signs of overheating.",
                  "**Fluids**: run acid tests on oil, check glycol freeze point with a refractometer and send samples to a lab when required."
                ] },
                { type: "text", text: "A run capacitor can be checked while operating: microfarads = 2,652 x amps through the capacitor ÷ volts across it, at 60 Hz. For 4 A and 370 V, the result is about 28.7 microfarads." },
                { type: "list", title: "Defrost", items: [
                  "Know how the defrost cycle starts, runs and ends.",
                  "Check defrost sensors, timer or board, heaters or reversing valve, drain heater and fan delay.",
                  "Ice that builds up over days often points to a defrost, airflow or charge problem."
                ] }
              ]
            },
            {
              id: 'ch21-s6',
              title: '17.6 Optimizing Integrated Performance (F-15.04)',
              content: [
                { type: "list", title: "Steps", items: [
                  "Collect current operating data with meters and data loggers.",
                  "Ask about changes to the building envelope, occupancy, process and schedules.",
                  "Compare actual performance with expected performance.",
                  "Adjust within equipment limits and monitor the effect.",
                  "Explain findings and options to the client."
                ] },
                { type: "text", text: "Example: a tenant now operates evenings and weekends but the schedule was never changed. Updating schedules and set points can solve comfort complaints without replacing equipment." }
              ]
            },
            {
              id: 'ch21-s7',
              title: '17.7 Leak Rules and Records',
              content: [
                { type: "list", title: "Requirements", items: [
                  "In Ontario (O. Reg. 463/10), equipment generally may be refilled only if a leak-test notice less than six months old shows no leaks.",
                  "On federal works and lands, the Federal Halocarbon Regulations, 2022 require annual leak tests on large systems (no more than 15 months apart), repair or recovery within seven days of detecting a leak, and reporting of releases over 10 kg.",
                  "Record as-found and as-left readings, work done, parts and refrigerant amounts."
                ] },
                { type: "text", text: "Good records show trends, support warranty claims and prove regulatory compliance." }
              ]
            },
            {
              id: 'ch21-s8',
              title: '17.8 Summary',
              content: [
                { type: "list", items: [
                  "Review history, then inspect with your senses and instruments.",
                  "Follow scheduled tasks and use trends to predict failures.",
                  "Test electrical parts and fluids safely.",
                  "Match operation to how the building is used now.",
                  "Check for leaks and document everything."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 22: DIAGNOSING SYSTEMS (Task F-16)
        // Exam Weight: 39% of MWA F
        // ============================================================
        {
          id: 'ch-22',
          number: 18,
          title: 'Diagnosing Systems',
          subtitle: 'Troubleshooting refrigerant, airflow, electrical and compressor faults (F-16.01)',
          isFree: false,
          estimatedMinutes: 65,
          sections: [
            {
              id: 'ch22-s1',
              title: '18.1 A Troubleshooting Method (F-16.01)',
              content: [
                { type: "text", text: "Task F-16.01 is finding the root cause. Replacing parts until the system works is expensive and often leaves the real fault in place." },
                { type: "list", title: "Workflow", items: [
                  "Gather information from the client and service history.",
                  "Check the simple things: power, thermostat settings, filters, fans and switches.",
                  "Observe the sequence of operation and see where it stops.",
                  "Measure pressures, temperatures, electrical values and flow.",
                  "Form a likely cause and confirm it with a targeted test.",
                  "Explain options, repair, verify and document."
                ] },
                { type: "callout", style: "exam-tip", text: "When asked what to do first, choose gathering information and checking obvious conditions, not adding refrigerant or replacing a part." }
              ]
            },
            {
              id: 'ch22-s2',
              title: '18.2 Starting With the Complaint',
              content: [
                { type: "table", headers: ["Complaint", "Questions to ask", "Early checks"], rows: [
                  ["No cooling or heating", "When did it stop? Any recent work?", "Power, controls, lockouts"],
                  ["Weak cooling", "All the time or on hot days?", "Filter, coils, airflow, charge"],
                  ["Noise or vibration", "Where and when?", "Fan, mounts, loose panels, compressor"],
                  ["High energy bill", "What changed?", "Run time, schedules, dirt, backup heat"],
                  ["Humidity or drafts", "Which rooms and weather?", "Sizing, airflow, fan setting, ducts"]
                ] }
              ]
            },
            {
              id: 'ch22-s3',
              title: '18.3 Refrigerant Circuit Diagnosis',
              content: [
                { type: "table", headers: ["Condition", "Suction Pressure", "Discharge Pressure", "Superheat", "Subcooling"], rows: [
                  ["Undercharge", "Low", "Low", "High", "Low"],
                  ["Overcharge", "Normal to high", "High", "Low (fixed orifice); normal (TXV)", "High"],
                  ["Dirty condenser coil", "Normal to high", "High", "Normal (TXV)", "Normal to low"],
                  ["Restricted or underfeeding TXV", "Low", "Normal to low", "High", "Normal to high"],
                  ["Overfeeding TXV", "High", "Normal", "Low", "Normal to low"],
                  ["Weak compressor valves", "High", "Low", "Normal to high", "Normal to low"],
                  ["Non-condensables", "Normal to high", "High", "Normal", "Appears high"],
                  [
                    "Restricted liquid line or filter-drier",
                    "Low",
                    "Normal to low",
                    "High",
                    "Low after the restriction (temperature drop across it)"
                  ]
                ], notes: "Typical indications only; readings vary with metering device, load and ambient conditions. Confirm with pressures, superheat and subcooling together." },
                { type: "text", text: "Convert each pressure to a saturation temperature with the P/T chart for that refrigerant before calculating superheat and subcooling. Check airflow or water flow first, because poor flow changes every reading." }
              ]
            },
            {
              id: 'ch22-s4',
              title: '18.4 Worked Diagnoses (R-410A)',
              content: [
                { type: "table", headers: ["Readings", "Calculation", "Likely cause"], rows: [
                  [
                    "100 psig suction (32 °F), line 62 °F; 300 psig liquid (96 °F), line 94 °F",
                    "Superheat 30 °F, subcooling 2 °F",
                    "Low charge: find the leak"
                  ],
                  [
                    "100 psig suction (32 °F), line 62 °F; 365 psig liquid (110 °F), line 90 °F",
                    "Superheat 30 °F, subcooling 20 °F",
                    "Restriction or underfeeding expansion valve"
                  ],
                  [
                    "130 psig suction (45 °F), line 57 °F; 480 psig liquid (130 °F), line 120 °F",
                    "Superheat 12 °F, subcooling 10 °F, high head",
                    "Condenser heat rejection problem: dirt, fan or recirculation"
                  ]
                ], notes: "Saturation temperatures are rounded. Use an accurate chart and manufacturer targets." },
                { type: "callout", style: "exam-tip", text: "High superheat with low subcooling points to too little refrigerant. High superheat with high subcooling points to a feeding restriction." }
              ]
            },
            {
              id: 'ch22-s5',
              title: '18.5 Airflow, Hydronic and Heat Pump Problems',
              content: [
                { type: "table", headers: ["Symptom", "Possible causes"], rows: [
                  ["Frosted evaporator", "Low airflow, low charge, failed fan, defrost or control fault"],
                  ["High supply air temperature drop", "Low airflow"],
                  ["Water system with low capacity", "Air in the loop, closed valve, plugged strainer, pump problem"],
                  ["Heat pump stuck in one mode", "Thermostat O/B setting, reversing valve coil, stuck valve"],
                  ["Heat pump ice build-up", "Defrost sensor or control, outdoor fan, low charge, blocked drainage"]
                ] },
                { type: "text", text: "A reversing valve leaking internally can show a hot and cold pipe temperature pattern that is wrong for the mode, with low pressure difference. Confirm the coil and control signal before condemning the valve." }
              ]
            },
            {
              id: 'ch22-s6',
              title: '18.6 Electrical Diagnosis',
              content: [
                { type: "list", title: "Methods", items: [
                  "**Control circuit**: follow the sequence on the schematic and find the point that has power coming in but not going out.",
                  "**Open switch**: full voltage measured across a switch that should be closed means it is open.",
                  "**Voltage drop**: voltage across closed contacts or a connection under load shows unwanted resistance.",
                  "**Motors**: check supply voltage, imbalance, amperage, windings and insulation.",
                  "**Capacitors**: compare microfarads with the rating and printed tolerance.",
                  "**Drives**: read fault codes, check input imbalance, cooling filters and output ground faults."
                ] },
                { type: "text", text: "Scenario: the contactor coil has no voltage but the thermostat is calling. Measure along the control circuit and you find 24 V across the high pressure switch. The switch is open. Find out why pressure was high before resetting it." },
                { type: "callout", style: "warning", text: "Live testing needs rated meters, proper PPE and safe work practices. Lock out before resistance or insulation tests." }
              ]
            },
            {
              id: 'ch22-s7',
              title: '18.7 Compressor Problems',
              content: [
                { type: "table", headers: ["Symptom", "Check"], rows: [
                  ["Will not start", "Voltage, start components, overload, pressure switches, mechanical seizure"],
                  ["Trips on overload", "Amperage, voltage imbalance, high head, high superheat, poor cooling"],
                  ["Noisy", "Floodback, slugging, wrong rotation, loose mounts, wear"],
                  ["Low pumping capacity", "High suction with low discharge pressure and low amperage"],
                  ["Burned out", "Acid test, cause of failure, cleanup before replacement"]
                ] },
                { type: "text", text: "Find out why a compressor failed before replacing it. Floodback, high discharge temperature, poor oil return, contamination and electrical faults can destroy the new one." }
              ]
            },
            {
              id: 'ch22-s8',
              title: '18.8 Presenting Findings',
              content: [
                { type: "list", title: "Client Communication", items: [
                  "State the cause and the evidence in plain language.",
                  "Offer repair, retrofit or replacement options with their effects.",
                  "Get approval before doing more work.",
                  "Record readings, diagnosis and recommendations."
                ] }
              ]
            },
            {
              id: 'ch22-s9',
              title: '18.9 Summary',
              content: [
                { type: "list", items: [
                  "Listen first, then check the simple items.",
                  "Use pressures, superheat and subcooling together.",
                  "Check air and water flow before judging charge.",
                  "Trace electrical faults with the schematic.",
                  "Fix the cause, not only the failed part."
                ] }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 23: REPAIRING SYSTEMS (Task F-17)
        // Exam Weight: 40% of MWA F
        // ============================================================
        {
          id: 'ch-23',
          number: 19,
          title: 'Repairing Systems',
          subtitle: 'Isolation, component replacement, burnout cleanup and return to service (F-16.02)',
          isFree: false,
          estimatedMinutes: 55,
          sections: [
            {
              id: 'ch23-s1',
              title: '19.1 Planning the Repair (F-16.02)',
              content: [
                { type: "text", text: "Task F-16.02 returns a system to proper operation. A good repair fixes the cause, keeps the circuit clean and ends with proof that the system works." },
                { type: "list", title: "Before Starting", items: [
                  "Confirm the diagnosis and the cause of the failure.",
                  "Check wiring, piping and P&I diagrams, sequence of operation and as-built drawings.",
                  "Decide whether repair, retrofit or replacement makes sense, considering age, refrigerant availability and code.",
                  "Get approval, order compatible parts and arrange temporary capacity if needed."
                ] }
              ]
            },
            {
              id: 'ch23-s2',
              title: '19.2 Isolating and Protecting the System (F-16.02)',
              content: [
                { type: "list", title: "Procedure", items: [
                  "Lock out, tag and verify all energy sources.",
                  "Isolate the failed part with service valves where possible.",
                  "Pump down only as the manufacturer allows, then recover what remains in the section to be opened.",
                  "Weigh and record the refrigerant recovered.",
                  "Keep openings capped and minimize the time the circuit is open.",
                  "Flow dry nitrogen while brazing and protect heat sensitive parts.",
                  "Replace the liquid line filter drier after the system has been opened."
                ] },
                { type: "keyTerm", term: "Pump-Down", definition: "Using the compressor to move refrigerant into the receiver or condenser with the liquid line valve closed, so another part of the system can be serviced." },
                { type: "callout", style: "warning", text: "Never braze or cut a line that holds refrigerant or pressure. Do not trap liquid between two closed valves, because warming liquid can burst the pipe." }
              ]
            },
            {
              id: 'ch23-s3',
              title: '19.3 Component Replacement (F-16.02)',
              content: [
                { type: "table", headers: ["Component", "Match and install"], rows: [
                  [
                    "Compressor",
                    "Refrigerant, oil type and amount, voltage, phase, capacity and electrical data; new drier"
                  ],
                  [
                    "Expansion valve",
                    "Refrigerant, capacity and equalizer type; bulb clamped and insulated as instructed"
                  ],
                  ["Reversing valve", "Recover first, flow nitrogen, keep the body cool while brazing"],
                  ["Fan motor", "Horsepower, speed, rotation, frame, shaft and blade pitch"],
                  ["Contactor or relay", "Coil voltage, poles and current rating"],
                  ["Capacitor", "Microfarads and voltage rating"],
                  ["Safety control", "Correct range and reset type; never a substitute with weaker protection"]
                ] },
                { type: "text", text: "Leak repair: remove the failed section, not only the visible hole. Fix the cause, such as vibration or rubbing, with proper supports, or the leak will return." },
                { type: "callout", style: "exam-tip", text: "A replacement part that fits physically is not automatically compatible. Check ratings and the manufacturer information." }
              ]
            },
            {
              id: 'ch23-s4',
              title: '19.4 Compressor Burnout Cleanup (F-16.02)',
              content: [
                { type: "text", text: "A motor burnout leaves acid, carbon and moisture in the circuit. If it is not removed, the new compressor can fail again." },
                { type: "list", title: "Cleanup Sequence", items: [
                  "Find and correct the cause of the burnout, including electrical parts such as the contactor.",
                  "Recover the contaminated refrigerant into a dedicated cylinder.",
                  "Flush only with an approved agent and capture it. Never blow refrigerant to atmosphere.",
                  "Install a high acid removal suction line drier before the new compressor.",
                  "After 24 to 48 hours of operation, test the oil and change it if the acid level is high. A common limit is a total acid number of 0.05 mg KOH/g.",
                  "Repeat oil changes and drier checks until the oil tests clean.",
                  "Watch the pressure drop across the suction drier, then remove or replace it as the manufacturer directs."
                ] }
              ]
            },
            {
              id: 'ch23-s5',
              title: '19.5 Fluids and Distribution Repairs (F-16.02)',
              content: [
                { type: "list", title: "Steps", items: [
                  "Isolate, drain and capture water, brine or glycol.",
                  "Dispose of fluids and oils as regulated materials.",
                  "Refill with the correct concentration and treatment.",
                  "Vent air from the loop and check flow and pressure.",
                  "Repair ducts, dampers, drains and insulation that contributed to the failure."
                ] }
              ]
            },
            {
              id: 'ch23-s6',
              title: '19.6 Returning to Service (F-16.02)',
              content: [
                { type: "list", title: "Verification", items: [
                  "Pressure and leak test the repair with nitrogen.",
                  "Evacuate to a deep vacuum, commonly 500 microns or lower, and prove it with a standing test.",
                  "Charge by weight and verify with superheat and subcooling.",
                  "Run the system through its sequence and check safeties.",
                  "Record pressures, temperatures and amperage."
                ] },
                { type: "list", title: "Service Report", items: [
                  "Cause of failure and work performed.",
                  "Parts replaced with model and serial numbers.",
                  "Refrigerant recovered and added, and leak test results.",
                  "Final readings and recommended follow-up."
                ] },
                { type: "text", text: "Scenario: a compressor is replaced but the failed condenser fan capacitor that caused high pressure is not found. The new compressor is now at risk. Verifying the whole system after a repair catches this." }
              ]
            },
            {
              id: 'ch23-s7',
              title: '19.7 Summary',
              content: [
                { type: "list", items: [
                  "Repair the cause, not only the symptom.",
                  "Isolate, recover and keep the system clean.",
                  "Match replacement parts to their ratings.",
                  "Clean up fully after a burnout.",
                  "Test, evacuate, charge, verify and record."
                ] }
              ]
            }
          ]
        },
        {
          id: 'ch-30',
          number: 20,
          title: 'Maintaining and Servicing Control Systems',
          subtitle: 'Inspection, troubleshooting, calibration and repair of controls (F-17)',
          isFree: false,
          estimatedMinutes: 45,
          sections: [
            {
              id: 'ch30-s1',
              title: '20.1 Maintaining and Inspecting Controls (F-17.01)',
              content: [
                { type: "text", text: "Task F-17 keeps control systems accurate and reliable. Chapter 10 covers planning controls and chapter 13 installing them. This chapter covers looking after them in service." },
                { type: "list", title: "Inspection Tasks", items: [
                  "Review the sequence of operation, drawings, alarms and trend logs.",
                  "Inspect for damage, moisture, dirt, corrosion, pests and overheating.",
                  "Secure and clean connections with power isolated.",
                  "Verify operation against the documentation.",
                  "Cycle safety controls or simulate out of range conditions as the manufacturer directs.",
                  "Back up programs and settings before making changes."
                ] },
                { type: "table", headers: ["Control type", "Maintenance focus"], rows: [
                  ["Electromechanical", "Contacts, settings, mechanical wear"],
                  ["Electronic and DDC", "Sensors, power quality, program backup, communication"],
                  ["Pneumatic", "Clean dry air supply, leaks, filters, drains"],
                  ["Wireless or app based", "Signal strength, batteries, software updates"]
                ] }
              ]
            },
            {
              id: 'ch30-s2',
              title: '20.2 Troubleshooting Control Systems (F-17.02)',
              content: [
                { type: "list", title: "Workflow", items: [
                  "Ask what the client sees and when it happens.",
                  "Check overrides, schedules and set points first.",
                  "Separate the fault: input, controller, output or the equipment itself.",
                  "Measure the signal at the device and at the controller.",
                  "Compare with the sequence of operation and trend data."
                ] },
                { type: "table", headers: ["Symptom", "Possible cause"], rows: [
                  ["Reading drifts over time", "Sensor drift or a poorly mounted sensor"],
                  ["Erratic reading", "Loose connection, electrical noise, shield or ground problem"],
                  ["Output commanded but no movement", "No power, failed actuator, broken linkage, open wiring"],
                  ["Short cycling", "Differential too small, poor sensor location, equipment oversized"],
                  ["Device offline", "Power, wiring polarity, address, baud rate or protocol"],
                  [
                    "Equipment runs when it should be off",
                    "Override left on, schedule, welded contacts, wiring error"
                  ]
                ] },
                { type: "text", text: "Scenario: a supply fan runs all night. The controller schedule shows off and its output is off, yet the fan runs. Check the hand-off-auto switch, the starter contacts and any other circuit that can start the fan." },
                { type: "callout", style: "exam-tip", text: "Check for manual overrides before replacing control components. An override left in place is a common cause of unexpected operation." }
              ]
            },
            {
              id: 'ch30-s3',
              title: '20.3 Calibrating Operating and Safety Controls (F-17.03)',
              content: [
                { type: "list", title: "Procedure", items: [
                  "Use a reference instrument that is accurate and in calibration.",
                  "Record the as-found reading and setting.",
                  "Adjust only controls that are designed to be adjusted.",
                  "Test again and record the as-left values.",
                  "Replace a control that cannot be brought within tolerance.",
                  "Tell the affected project personnel about changes."
                ] },
                { type: "table", headers: ["Control", "Simple check"], rows: [
                  [
                    "Temperature sensor or thermostat",
                    "Compare at the same location, or use an ice bath near 0 °C for a removable probe"
                  ],
                  ["Thermistor or RTD", "Measure resistance and compare with the manufacturer table"],
                  ["Pressure control or transducer", "Compare with a calibrated gauge or pressure source"],
                  ["Humidity control", "Compare with a calibrated hygrometer"],
                  ["Flow switch", "Verify it opens and closes at the required flow"],
                  ["Refrigerant monitor", "Test with the calibration gas and interval the manufacturer requires"]
                ] },
                { type: "text", text: "Example: a sensor reads 7.5 °C when the reference reads 6.0 °C. The error is +1.5 °C. Apply a -1.5 °C offset only if the error is steady and within what the controller allows; otherwise replace the sensor." },
                { type: "callout", style: "warning", text: "Never adjust a safety control beyond the equipment rating or bypass it to stop nuisance trips. Find the reason it operates." }
              ]
            },
            {
              id: 'ch30-s4',
              title: '20.4 Repairing Control Systems (F-17.04)',
              content: [
                { type: "list", title: "Sequence", items: [
                  "Isolate, de-energize, lock out and verify.",
                  "Label conductors and tubing before removal.",
                  "Use a compatible replacement with the right range, signal, rating and fail-safe action.",
                  "Repair damaged wiring, cabling and connections.",
                  "Load or set the configuration and address.",
                  "Test the part and the whole sequence.",
                  "Update schematics, settings and logs."
                ] },
                { type: "text", text: "Find why the component failed. Water in a panel, vibration, an overloaded output or a voltage surge will damage the replacement as well." }
              ]
            },
            {
              id: 'ch30-s5',
              title: '20.5 Summary',
              content: [
                { type: "list", items: [
                  "Inspect, clean and verify controls against the sequence.",
                  "Trace faults from input to controller to output.",
                  "Record as-found and as-left values when calibrating.",
                  "Never defeat safety controls.",
                  "Repair the cause and update documentation."
                ] }
              ]
            }
          ]
        },
      ]
    },

    // ============================================================
    // CertReady — HVAC/R (313A) Master Course: PART 7
    // Exam Strategy and Mock Exam
    // ============================================================
    {
      id: 'part-7',
      number: 7,
      title: 'Exam Strategy & Mock Exam',
      description: 'Final preparation: understanding the exam structure, timing strategies, and high-yield practice questions.',

      chapters: [

        // ============================================================
        // CHAPTER 24: RED SEAL EXAM STRATEGY
        // ============================================================
        {
          id: 'ch-24',
          number: 21,
          title: 'Red Seal Exam Strategy',
          subtitle: 'Exam structure, weighting, question types, pacing and study plan',
          isFree: false,
          estimatedMinutes: 25,
          sections: [
            {
              id: 'ch24-s1',
              title: '21.1 Exam Facts',
              content: [
                { type: "table", headers: ["Item", "Detail"], rows: [
                  ["Questions", "125 multiple choice, four options, one correct answer"],
                  ["Time limit", "4 hours"],
                  ["Passing mark", "70%, which is 88 of 125"],
                  ["Format", "Paper-based or electronic, as stated in your exam confirmation"],
                  ["Booking", "Through Skilled Trades Ontario"],
                  ["Results", "Provided by Skilled Trades Ontario, within 15 business days"]
                ], notes: "Details are for Ontario and can change. Check your confirmation and the current Skilled Trades Ontario exam guide." }
              ]
            },
            {
              id: 'ch24-s2',
              title: '21.2 Where the Questions Are',
              content: [
                { type: "table", headers: ["Major work activity", "Questions", "Share", "Chapters"], rows: [
                  ["A Common occupational skills", "10", "8%", "2 to 4"],
                  ["B Routine trade activities", "20", "16%", "3 to 8"],
                  ["C Plans installation", "16", "12.8%", "9 to 11"],
                  ["D Performs installation", "26", "20.8%", "12 to 14"],
                  ["E Performs commissioning", "22", "17.6%", "15 and 16"],
                  ["F Maintenance and service", "31", "24.8%", "17 to 20"]
                ] },
                { type: "table", headers: ["Task", "Questions", "Chapters"], rows: [
                  ["A-1", "8", "2"],
                  ["A-2 and A-3", "2", "4"],
                  ["B-4", "5", "3"],
                  ["B-5", "4", "4"],
                  ["B-6", "4", "7"],
                  ["B-7", "7", "7 and 8"],
                  ["C-8", "6", "9"],
                  ["C-9", "4", "10"],
                  ["C-10", "6", "11"],
                  ["D-11", "16", "12 and 14"],
                  ["D-12", "10", "13"],
                  ["E-13", "12", "15"],
                  ["E-14", "10", "16"],
                  ["F-15", "9", "17"],
                  ["F-16", "13", "18 and 19"],
                  ["F-17", "9", "20"]
                ] },
                { type: "text", text: "Chapters 5 and 6, refrigeration cycle and electrical theory, support questions in every work activity. D, E and F together are 79 questions, about 63% of the exam." }
              ]
            },
            {
              id: 'ch24-s3',
              title: '21.3 Question Types',
              content: [
                { type: "table", headers: ["Type", "Share of exam", "Approximate questions", "How to prepare"], rows: [
                  ["Knowledge and recall", "25 to 35%", "31 to 44", "Terms, classes, rules and functions"],
                  [
                    "Procedural and application",
                    "40 to 50%",
                    "50 to 63",
                    "Order of steps, calculations, correct method"
                  ],
                  [
                    "Critical thinking",
                    "15 to 25%",
                    "19 to 31",
                    "Diagnose from readings and symptoms, choose the best action"
                  ]
                ] }
              ]
            },
            {
              id: 'ch24-s4',
              title: '21.4 Time Management',
              content: [
                { type: "list", title: "Pacing", items: [
                  "You have about 1.9 minutes per question.",
                  "Aim to reach question 63 by the 2 hour mark, with time to spare.",
                  "If a question takes more than 3 minutes, choose your best answer, mark it and move on.",
                  "Keep the last 20 to 30 minutes for marked questions.",
                  "Leave no question blank.",
                  "Change an answer only when you have a clear reason, such as having misread the question."
                ] }
              ]
            },
            {
              id: 'ch24-s5',
              title: '21.5 Question Approach',
              content: [
                { type: "list", title: "Method", items: [
                  "Read the whole question and note words such as first, most likely, best and not.",
                  "Form your own answer before reading the options.",
                  "Eliminate options that are unsafe or break a code or regulation.",
                  "Between two good options, pick the one that comes first in the correct procedure.",
                  "Check units, and whether pressure is gauge or absolute.",
                  "Use only the information given. Do not add assumptions."
                ] },
                { type: "table", headers: ["Question asks for", "Usually look for"], rows: [
                  ["First step", "Safety, then gathering information and simple checks"],
                  ["Most likely cause", "The cause that explains all the readings"],
                  ["Best method", "The manufacturer and code compliant procedure"],
                  ["Refrigerant handling", "Recover, never vent; match safety class"]
                ] },
                { type: "callout", style: "exam-tip", text: "Work through a calculation in the same order each time: what is asked, what is given, units, formula, then a check that the answer is reasonable." }
              ]
            },
            {
              id: 'ch24-s6',
              title: '21.6 Study Plan',
              content: [
                { type: "list", title: "Steps", items: [
                  "Take the mock exam once to find weak areas.",
                  "Study the weakest tasks with the most questions first.",
                  "Practise superheat, subcooling, electrical and airflow calculations until routine.",
                  "Review safety, regulations and refrigerant classes often.",
                  "Retake the mock exam under timed conditions."
                ] }
              ]
            },
            {
              id: 'ch24-s7',
              title: '21.7 Exam Day',
              content: [
                { type: "list", title: "Checklist", items: [
                  "Bring government issued photo identification.",
                  "Leave phones, watches, hats, wallets and smart devices outside the exam room, as they are not permitted.",
                  "Read the confirmation email for your time, place and any other rules.",
                  "Sleep, eat and arrive early."
                ] }
              ]
            }
          ]
        },
        {
          id: 'ch-25',
          number: 22,
          title: 'Full Mock Exam',
          subtitle: 'Timed 125-question practice exam (4 hours), covering all 6 Major Work Activities',
          isFree: false,
          estimatedMinutes: 5,
          isMockExam: true,
          sections: [
            {
              id: 's25-1',
              title: '22.1 Mock Exam Instructions',
              content: [
                { type: 'paragraph', text: 'This full mock exam contains 125 questions and must be completed in 4 hours — matching the format and pace of the actual Red Seal Refrigeration & Air Conditioning Mechanic (313A) certification examination. Use the "Start exam" button above to launch the timed simulation. Unanswered questions count as wrong when time runs out.' },
                {
                  type: 'infoBox', title: 'Mock Exam Rules — Simulate Real Exam Conditions', items: [
                    '⏱️ Time limit: 4 hours for 125 questions',
                    '📵 No reference materials — attempt all questions from memory',
                    '✏️ Answer all questions — there is no penalty for guessing; unanswered questions count as wrong',
                    '🎯 Passing mark: 70% (88 out of 125 questions correct)',
                    '📊 After completing: review your topic breakdown — focus on weak areas',
                    '🔄 Retake the exam multiple times — your score should improve each attempt',
                  ]
                },
              ],
            },
            {
              id: 's25-2',
              title: '22.2 Reviewing Your Results',
              content: [
                { type: "table", headers: ["If you missed questions in", "Exam questions", "Review chapters"], rows: [
                  ["A Common occupational skills", "10", "2 to 4"],
                  ["B Routine trade activities", "20", "3 to 8"],
                  ["C Plans installation", "16", "9 to 11"],
                  ["D Performs installation", "26", "12 to 14"],
                  ["E Performs commissioning", "22", "15 and 16"],
                  ["F Maintenance and service", "31", "17 to 20"]
                ] },
                { type: "list", title: "After Each Attempt", items: [
                  "For every miss, note whether it was knowledge, procedure, diagnosis or a misread question.",
                  "Study the weakest areas before retaking the exam.",
                  "Explain why each correct answer is right. Do not memorize answer positions."
                ] }
              ]
            }
          ],
          practiceQuestions: [],
        },

      ]
    }
  ]
}

/** Flatten all chapters across all parts */
export const getAllChapters = (course = hvacCourse) =>
  course.parts.flatMap(p => p.chapters);

/** Get only the free preview chapters */
export const getFreeChapters = (course = hvacCourse) =>
  getAllChapters(course).filter(ch => ch.isFree);

/** Find a chapter by its id */
export const getChapterById = (id, course = hvacCourse) =>
  getAllChapters(course).find(ch => ch.id === id);

/** Find which part a chapter belongs to */
export const getPartForChapter = (chapterId, course = hvacCourse) =>
  course.parts.find(p => p.chapters.some(ch => ch.id === chapterId));

/** Get the previous and next chapters (for navigation) */
export const getAdjacentChapters = (chapterId, course = hvacCourse) => {
  const all = getAllChapters(course);
  const idx = all.findIndex(ch => ch.id === chapterId);
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
};

/** Count total practice questions across all chapters */
export const getTotalQuestions = (course = hvacCourse) =>
  getAllChapters(course).reduce((sum, ch) => sum + (ch.practiceQuestions?.length || 0), 0);

export default hvacCourse;