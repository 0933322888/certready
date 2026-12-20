export const machinistCourse = {
  // `id` / `slug` is the canonical course slug.
  // Note: this is distinct from the URL trade slug (`machinists`) used for guides and practice endpoints.
  id: 'machinist-429a',
  slug: 'machinist-429a',
  title: 'Machinist Certification Exam Prep',
  subtitle: 'Complete study guide — Red Seal Interprovincial Exam, 135 questions',
  trade: 'Machinist',
  tradeCode: '429A',
  price: 4999,
  currency: 'CAD',
  totalChapters: 39,
  totalQuestions: 135,
  passingMark: 70,
  examFormat: '135 multiple-choice questions (4 options each)',

  features: [
    "Covers all 8 Major Work Activities (MWA) of the Red Seal standard",
    "Master glossary and trade acronyms for exam reference",
    "Lathes, milling machines, drill presses, saws and precision grinders explained step by step",
    "CNC programming, setup and operation with G-code and offset examples",
    "Speeds, feeds, measurement and shop math drills with worked solutions",
    "Mock exam and exam strategy based on the 135-question Red Seal exam"
  ],

  meta: {
    trade: 'Machinist',
    redSealCode: '72100 (429A)',
    seoTitle: 'Machinist Red Seal Exam Prep — 72100 (429A) Study Guide',
    seoDescription: 'Prepare for the Machinist Red Seal exam with focused study content, exam weighting, and practical practice resources for Trade 72100 (429A).',
    seoKeywords: 'Machinist, 72100 (429A), 72100 (429A) practice exam, Machinist Red Seal exam, 72100 (429A) exam prep, Machinist Red Seal practice test, General Machinist practice test, Machinist certification Canada, Machinist apprenticeship exam, Machinist study guide, Machinist practice questions, Machinist mock exam, Red Seal machinist exam, General Machinist 429A exam, Red Seal exam preparation, Red Seal practice exam, Red Seal practice questions, Red Seal certification, Canada trade certification, Trade exam prep, Apprenticeship exam preparation, Red Seal study guide, Red Seal mock exam, Pass your Red Seal exam',
    ogImage: '/course-images/og/machinist.png',
    totalExamQuestions: 135,
    apprenticeshipLevels: 4,
    totalHours: 7200,
    version: '2024',
    lastUpdated: '2026',
  },

  parts: [
    {
      id: 'part-1',
      number: 1,
      title: 'Common Occupational Skills (MWA A)',
      description: 'Master glossary and acronyms, safety on the job, tools and equipment, and the skills common to every machinist job: reading drawings and planning work, communication and mentoring, processing workpiece material, and maintaining machines, tooling and inspection equipment.',
      weight: '13 questions (9.6% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 1 — MASTER GLOSSARY (FREE)
        // ============================================================
        {
          id: 'ch-01',
          number: 1,
          title: 'Master Glossary',
          subtitle: 'Official Red Seal trade terms and acronyms',
          isFree: true,
          estimatedMinutes: 20,

          sections: [
            {
              id: 'ch01-s1',
              title: 'Glossary of Trade Terms',
              content: [
                { type: 'keyTerm', term: 'Blotter', definition: 'A paper disk placed between the grinding wheel and the retaining flange, often marked with the wheel type and speed rating.' },
                { type: 'keyTerm', term: 'Boring', definition: 'A machining process that enlarges a round hole using a single point cutting tool.' },
                { type: 'keyTerm', term: 'Chamfer', definition: 'Usually a 45 degree angle machined on the start of a bore or a shaft to allow for ease of assembly.' },
                { type: 'keyTerm', term: 'Computer numerical control (CNC)', definition: 'The control of a machine using coded instructions from a programmer or an operator.' },
                { type: 'keyTerm', term: 'Conventional (machines)', definition: 'Manually controlled machines.' },
                { type: 'keyTerm', term: 'Counterbore', definition: 'Enlarging the end of a previously created hole, usually to accept a socket head cap screw (SHCS).' },
                { type: 'keyTerm', term: 'Countersink', definition: 'Creating a tapered hole on the end of an existing hole to accommodate a tapered head screw.' },
                { type: 'keyTerm', term: 'Drill press', definition: 'A machine used to produce holes in workpieces. Reaming, tapping, spot facing and countersinking can also be performed on drill presses.' },
                { type: 'keyTerm', term: 'Grinder', definition: 'A machine that removes material from workpieces using abrasives.' },
                { type: 'keyTerm', term: 'Heat treatment', definition: 'The heating and cooling of metals to modify their mechanical properties.' },
                { type: 'keyTerm', term: 'Knurling', definition: 'Using a tool to produce a pattern on the diameter of a workpiece in a lathe.' },
                { type: 'keyTerm', term: 'Lathe', definition: 'A machine that holds and rotates the workpiece. A cutting tool is moved on ways to cut cylindrical, tapered or threaded features on a workpiece.' },
                { type: 'keyTerm', term: "Machinery's Handbook", definition: "A reference book used by the mechanical engineering disciplines such as engineers, tool and die makers and machinists." },
                { type: 'keyTerm', term: 'Mill', definition: 'A machine that holds the workpiece while a rotating cutter with single or multiple cutting edges cuts surfaces and contours.' },
                { type: 'keyTerm', term: 'Saw', definition: 'A machine used to cut material using a multi-tooth blade.' },
                { type: 'keyTerm', term: 'Spot facing', definition: 'A machining operation that creates a flat surface at 90 degrees to a hole.' },
                { type: 'keyTerm', term: 'Tapping', definition: 'Creating internal threads using a cutting or forming tool called a tap.' }
              ]
            },
            {
              id: 'ch01-s2',
              title: 'Trade Acronyms',
              content: [
                { type: 'acronym', term: 'AGMA', definition: 'American Gear Manufacturers Association' },
                { type: 'acronym', term: 'ANSI', definition: 'American National Standards Institute' },
                { type: 'acronym', term: 'ASME', definition: 'American Society of Mechanical Engineers' },
                { type: 'acronym', term: 'CAD', definition: 'Computer-aided design' },
                { type: 'acronym', term: 'CAM', definition: 'Computer-aided manufacturing' },
                { type: 'acronym', term: 'CMM', definition: 'Coordinate measuring machine' },
                { type: 'acronym', term: 'CNC', definition: 'Computer numerical control' },
                { type: 'acronym', term: 'CRC', definition: 'Cutter radius compensation' },
                { type: 'acronym', term: 'GD&T', definition: 'Geometric dimensioning and tolerancing' },
                { type: 'acronym', term: 'MTR', definition: 'Material test report' },
                { type: 'acronym', term: 'PPE', definition: 'Personal protective equipment' },
                { type: 'acronym', term: 'SAE', definition: 'Society of Automotive Engineers' },
                { type: 'acronym', term: 'SDS', definition: 'Safety data sheet' },
                { type: 'acronym', term: 'WHMIS', definition: 'Workplace Hazardous Materials Information System' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 2 — SAFETY ON THE JOB (FREE)
        // ============================================================
        {
          id: 'ch-02',
          number: 2,
          title: 'Safety on the Job',
          subtitle: 'Safe work environment, PPE, machine guarding, lock-out and hazardous materials (Task A-1)',
          isFree: true,
          estimatedMinutes: 35,

          sections: [
            {
              id: 'ch02-s1',
              title: 'Maintaining a Safe Work Environment (1.01)',
              content: [
                { type: 'text', text: 'A machine shop combines rotating spindles, sharp cutting edges, hot chips, pressurized coolant, heavy workpieces and electrical power in a small space. Almost every injury in the shop comes from a short list of causes: contact with a rotating part, flying chips or abrasive fragments, a dropped or shifting load, slips on oily floors, and skipped procedures. Safe work is therefore a habit of checking the machine, the workpiece and the area before pressing the start button, not a separate task done at the end.' },
                // { type: 'image', src: '/course-images/machinist/machinist-01-safe-shop-floor.png', alt: 'Plan-view diagram of a machine shop floor showing clear aisles, painted machine zones, fire extinguisher, eyewash station, first aid kit, emergency stop buttons and marked exits, all labelled', caption: 'A safe machine shop layout: clear aisles, marked zones and emergency equipment' },
                { type: 'text', text: 'Responsibilities are shared. Employers must provide training, guards and PPE. Workers must follow procedures, use the equipment provided, and report hazards. Under occupational health and safety legislation in every Canadian jurisdiction, workers have the right to know about hazards, the right to participate in safety decisions, and the right to refuse work they believe is dangerous. The exact wording and process differ by province, so exam questions focus on the principle: if a condition is unsafe, stop, report it and do not continue until it is corrected.' },
                {
                  type: 'table',
                  headers: ['Shop hazard', 'Typical example', 'Common controls'],
                  rows: [
                    ['Rotating parts', 'Chuck, spindle, cutter, drill, lathe leadscrew, grinding wheel', 'Guards and interlocks, no loose clothing or jewellery, hair tied back, never reach over a turning part'],
                    ['Flying chips and fragments', 'Chips from turning, broken carbide insert, wheel fragments', 'Safety glasses with side shields, face shield, chip guards and shields, never use compressed air to clean yourself'],
                    ['Hot chips and workpieces', 'Long hot chips from turning steel, freshly milled parts', 'Chip hooks and brushes, gloves only when handling stationary hot parts, let parts cool, never handle chips by hand'],
                    ['Heavy lifting', 'Vise, rotary table, chuck, bar stock, large castings', 'Hoists, lifting aids and slings, team lifts, correct lifting posture, know the weight before lifting'],
                    ['Noise', 'Grinding, sawing, CNC machines, air blow-off', 'Hearing protection when sound levels are high, quieter tooling, enclosures'],
                    ['Slips, trips and falls', 'Coolant and oil on floors, chips, cords and air hoses', 'Clean up spills at once, anti-slip mats, keep aisles clear, chips in bins'],
                    ['Electrical', 'Machine control cabinets, damaged cords, wet floors', 'Lock-out before servicing, only qualified people open electrical cabinets, report damaged cords'],
                    ['Hazardous materials', 'Cutting fluids, solvents, degreasers, metal dust and fumes', 'WHMIS labels and SDS, ventilation, correct storage and disposal']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never wear gloves, rings, watches, loose sleeves or a necktie while operating a lathe, drill press, milling machine or any rotating machine. A glove or sleeve can wrap around a spindle in a fraction of a second and pull your hand in with it. Remove them before starting the machine.' },
                { type: 'callout', style: 'exam-tip', text: 'Exam questions often ask what to do before starting a machine. A safe sequence is: check the area and your clothing, inspect the machine and guards, confirm the workpiece and tooling are secure, remove tools such as chuck keys and wrenches, then start the machine at a safe speed.' }
              ]
            },
            {
              id: 'ch02-s2',
              title: 'Personal Protective Equipment and Safety Equipment (1.02)',
              content: [
                { type: 'text', text: 'PPE is the last line of defence. It does not remove a hazard, it only reduces the injury if the hazard reaches you. It works only if it is the right type, fits properly, is in good condition and is worn all the time the hazard is present. Safety equipment such as eyewash stations, fire extinguishers, first aid kits and emergency stops complements PPE and must be known and accessible before an emergency happens.' },
                // { type: 'image', src: '/course-images/machinist/machinist-02-ppe-machinist.png', alt: 'Front view of a faceless machinist figure wearing safety glasses, hearing protection, safety boots and close-fitting clothing with tied-back hair and no jewellery or gloves, each item labelled', caption: 'Correct PPE for machine shop work' },
                {
                  type: 'table',
                  headers: ['PPE or safety item', 'Protects against', 'Key use or limit'],
                  rows: [
                    ['Safety glasses with side shields', 'Flying chips, fragments, dust', 'Required in the shop at all times, even when you are not running a machine; prescription glasses are not a substitute unless approved'],
                    ['Face shield', 'Flying particles, splash, sparks from grinding', 'Worn over safety glasses, never instead of them'],
                    ['Hearing protection', 'Noise damage', 'Earplugs or earmuffs rated for the noise level; check the fit'],
                    ['Safety footwear', 'Dropped parts, sharp chips, crushing', 'Protective toe and slip-resistant sole; oil and chips damage soft leather over time'],
                    ['Gloves', 'Cuts and heat when handling stationary material', 'Not worn around rotating machines; cut-resistant gloves are for handling sharp stock only'],
                    ['Respirator or dust mask', 'Dust, fumes, mist', 'Must be the correct type for the contaminant, fit-tested and properly stored'],
                    ['Hard hat', 'Overhead hazards', 'Needed when overhead lifting or work above is happening'],
                    ['Close-fitting clothing, tied back hair', 'Entanglement', 'Short or tight sleeves, no loose cuffs, no dangling items']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Safety equipment', 'Use', 'Notes'],
                  rows: [
                    ['Eyewash station', 'Flush chemicals or foreign particles from the eyes', 'Flush for the time required on the label or procedure; know the location without looking'],
                    ['Fire extinguisher', 'Fight a small fire', 'Choose the class that fits the fire; metal fires (Class D) need a special agent, and fine metal chips such as magnesium can ignite'],
                    ['First aid kit', 'Treat minor injuries', 'Report every injury, even a small cut, and keep the kit stocked'],
                    ['Emergency stop (E-stop)', 'Stop a machine quickly', 'Know where it is on each machine; reset only after the hazard is cleared'],
                    ['Machine guards and interlocks', 'Keep hands and clothing away from moving parts', 'Never bypass, remove or tape over a guard or interlock']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'A common question gives a scenario and asks which PPE is required. Match the hazard to the item: flying chips need glasses, a grinding wheel needs a face shield over glasses, noise needs hearing protection, and rotating machines mean no gloves or loose clothing.' }
              ]
            },
            {
              id: 'ch02-s3',
              title: 'Machine Guarding and Lock-Out',
              content: [
                { type: 'text', text: 'Guards are physical barriers that keep hands and clothing away from the point of operation, belts, pulleys, gears and spindles. Interlocks stop the machine when a guard is opened. A chuck guard on a lathe, a belt guard on a drill press, a wheel guard on a grinder and an enclosure on a CNC machine all work the same way: they must be in place, undamaged and working before the machine is started.' },
                // { type: 'image', src: '/course-images/machinist/machinist-03-lockout-tagout.png', alt: 'Close-up of a machine electrical disconnect switch in the off position with a padlock on a lockout hasp and a danger tag, beside a machine with its chuck guard closed, labelled', caption: 'Lock-out and tag-out on a machine disconnect' },
                { type: 'text', text: 'Lock-out and tag-out stops a machine from starting while someone is working on it. When you change a belt, clean inside a gearbox, clear a jam, repair an electrical fault or replace parts that expose you to moving components, the energy source must be isolated and locked. Each worker applies their own personal lock, and the lock is removed only by the person who applied it.' },
                {
                  type: 'list',
                  items: [
                    'Notify others that the machine will be shut down for service.',
                    'Shut the machine down using its normal stop procedure.',
                    'Isolate each energy source: electrical disconnect, air, hydraulic pressure and stored energy such as a spring or a raised load.',
                    'Apply your personal lock and tag to each isolation point.',
                    'Release or block stored energy, then verify zero energy by trying to start the machine (the try-out test) and checking gauges.',
                    'Do the work. When finished, replace guards, check the area, remove your own lock and notify others before restart.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never rely on the stop button alone when servicing. A stopped machine can restart if someone presses start, if a timer or program resumes, or if stored energy releases. Lock out and verify zero energy first.' },
                { type: 'callout', style: 'warning', text: 'Grinding wheels can break apart at speed. Inspect a new wheel for cracks with a ring test, never exceed the maximum speed marked on the wheel or blotter, keep the wheel guard in place and stand to the side during the first start-up after mounting a new wheel.' }
              ]
            },
            {
              id: 'ch02-s4',
              title: 'WHMIS, Labels and Safety Data Sheets',
              content: [
                { type: 'text', text: 'WHMIS (Workplace Hazardous Materials Information System) is the national system for classifying and communicating hazards of workplace chemicals. In a machine shop it applies to cutting fluids, coolants, lubricants, cleaning solvents, rust preventives, adhesives and thread locking compounds. It has three parts: labels on containers, safety data sheets and worker education.' },
                // { type: 'image', src: '/course-images/machinist/machinist-04-whmis-labels.png', alt: 'Reference sheet of the WHMIS hazard pictograms (flame, gas cylinder, corrosion, exclamation mark, health hazard, environment) next to a sample supplier label with product identifier, hazard statements and a Safety Data Sheet icon, labelled', caption: 'WHMIS pictograms and a supplier label' },
                {
                  type: 'table',
                  headers: ['WHMIS element', 'What it provides', 'What you do'],
                  rows: [
                    ['Supplier label', 'Product name, hazard pictograms, signal word, hazard and precautionary statements', 'Read it before use; never use an unlabelled container'],
                    ['Workplace label', 'Applied when a product is transferred to another container or made in the workplace', 'Label every container, including spray bottles and wash tanks'],
                    ['Safety data sheet (SDS)', 'Detailed 16-section sheet with hazards, handling, first aid, spills, fire and disposal', 'Know where SDS are kept and read the sections for first aid and handling before using a new product'],
                    ['Worker education and training', 'How to read labels and SDS and how to handle products safely', 'Complete training before you use a hazardous product']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'If a question asks where to find first aid measures, handling and spill information for a coolant or solvent, the answer is the SDS. If it asks what to do with a decanted solvent in a spray bottle, the answer is a workplace label.' }
              ]
            },
            {
              id: 'ch02-s5',
              title: 'Housekeeping, Fire Safety and Chip Handling',
              content: [
                { type: 'text', text: 'A clean shop is a safe shop. Oil and coolant on a floor create a slip hazard, chips under a machine create a trip and cut hazard, and rags soaked with oil or solvent create a fire hazard. Cleaning is part of the job, not something done after the shift.' },
                // { type: 'image', src: '/course-images/machinist/machinist-05-chip-handling.png', alt: 'Illustration of a lathe with a long stringy chip being removed with a chip hook, plus a brush, chip bin and a clean floor, with labels for chip hook, brush, swarf bin and coolant tray', caption: 'Safe chip handling and shop housekeeping' },
                {
                  type: 'list',
                  items: [
                    'Clean up spills immediately and place warning signs or absorbent until the floor is dry.',
                    'Remove chips with a brush, hook or vacuum, never with bare hands and never with compressed air pointed at people.',
                    'Keep aisles, exits, electrical panels and fire extinguishers clear.',
                    'Store oily or solvent-soaked rags in an approved metal container with a lid.',
                    'Keep tools and measuring instruments on a bench or tray, never on the machine table or ways where they can fall or be crushed.',
                    'Remove chuck keys and wrenches from chucks and arbors before starting.',
                    'Store compressed gas cylinders upright and secured, with valve caps on when not in use.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never use compressed air to blow chips off your clothing or skin, and be careful using it to clean a machine, since it drives chips at high speed into your eyes and into the machine ways and bearings.' },
                { type: 'callout', style: 'exam-tip', text: 'Good housekeeping questions usually have one obvious priority: remove the hazard first (spill, chip pile, loose tool), then report it if it is not something you can fix yourself.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 3 — TOOLS AND EQUIPMENT (FREE)
        // ============================================================
        {
          id: 'ch-03',
          number: 3,
          title: 'Tools and Equipment',
          subtitle: 'Hand tools, power tools, machine tools, layout, cutting, measuring and work holding',
          isFree: true,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch03-s1',
              title: 'Overview of Machinist Tools and Equipment',
              content: [
                { type: 'text', text: 'The Red Seal standard groups the tools and equipment used by machinists into eight categories: safety equipment, hand tools, power tools, machine tools, layout equipment, cutting tools, measuring tools, and setup accessories and work holding devices. Learning what belongs in each category, and what each tool is used for, helps with a large share of exam questions because setup and operation tasks all depend on them.' },
                {
                  type: 'table',
                  headers: ['Category', 'Examples', 'Main purpose'],
                  rows: [
                    ['Safety equipment', 'Safety glasses, face shield, hearing protection, eyewash, guards', 'Protect the machinist and the work area'],
                    ['Hand tools', 'Files, hacksaws, hammers, wrenches, taps and dies, reamers, scrapers, deburring tools', 'Benchwork, assembly, finishing'],
                    ['Power tools', 'Portable drills, angle grinders, bench grinders, die grinders, portable band saws', 'Faster hand-held or bench work'],
                    ['Machine tools', 'Lathes, mills, drill presses, saws, surface grinders, cylindrical grinders, CNC machines, EDM', 'Precision removal of material'],
                    ['Layout equipment', 'Surface plate, height gauge, scriber, combination square, dividers, centre punch, layout dye', 'Marking lines, holes and datums on stock'],
                    ['Cutting tools', 'Drills, end mills, face mills, lathe tool bits and inserts, saw blades, grinding wheels, taps, reamers', 'Remove material from the workpiece'],
                    ['Measuring tools', 'Micrometers, calipers, dial indicators, gauge blocks, thread gauges, bore gauges, CMM', 'Check dimensions, form and surface finish'],
                    ['Setup accessories and work holding', 'Vises, chucks, collets, faceplates, steady rests, parallels, clamps, angle plates, fixtures', 'Hold and locate the workpiece and tools']
                  ]
                }
              ]
            },
            {
              id: 'ch03-s2',
              title: 'Hand Tools and Power Tools',
              content: [
                { type: 'text', text: 'Hand tools and portable power tools do most of the work at the bench before and after a part is machined: cutting stock to length, removing burrs, making and finishing holes, cutting threads, and assembling or pressing parts. Choosing the right tool and using it correctly matters more than how fast it is used.' },
                // { type: 'image', src: '/course-images/machinist/machinist-06-hand-power-tools.png', alt: 'Flat-lay arrangement of machinist hand tools: files, hacksaw, scriber, ball-peen hammer, adjustable wrench, hex key set, screwdrivers, plus a portable drill and die grinder, each labelled', caption: 'Common hand tools and portable power tools' },
                {
                  type: 'table',
                  headers: ['Tool', 'Use', 'Key point'],
                  rows: [
                    ['Hacksaw', 'Cutting bar stock and sections by hand', 'Blade teeth point away from the handle; use a finer pitch for thin material so at least two or three teeth are in contact'],
                    ['Files (flat, half round, round, triangular)', 'Removing material and finishing', 'Cut on the forward stroke, keep the file clean with a file card, never use a file without a handle'],
                    ['Taps and dies', 'Cutting internal and external threads by hand', 'Use cutting fluid, back the tap off to break chips, start straight'],
                    ['Reamers', 'Finishing a hole to size and surface finish', 'Leave only a small allowance, never turn a reamer backwards in the hole'],
                    ['Scrapers and deburring tools', 'Removing sharp edges and burrs', 'Deburring is part of finishing every part'],
                    ['Arbor press and bearing tools', 'Pressing bearings, bushings and pins', 'Support the part, apply force in line, press the correct race of a bearing'],
                    ['Torque wrench', 'Tightening fasteners to a specified value', 'Use the specified value and the correct lubrication state'],
                    ['Portable drill and die grinder', 'Drilling and shaping by hand', 'Secure the work, keep hands clear, use the side handle'],
                    ['Bench grinder', 'Sharpening tool bits and drills, removing burrs', 'Work rest within about 3 mm of the wheel, tongue guard within about 6 mm, wear a face shield'],
                    ['Portable band saw', 'Cutting stock and structural shapes', 'Clamp the work, let the blade reach speed before cutting']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Clearances such as the bench grinder work rest and tongue guard gaps are trade practice values. Exam questions usually ask for the purpose of the adjustment: a close rest prevents the workpiece from being pulled between the wheel and the rest.' }
              ]
            },
            {
              id: 'ch03-s3',
              title: 'Machine Tools',
              content: [
                { type: 'text', text: 'Machine tools are classified by the way they remove material. In a lathe the workpiece rotates and the tool is fed along or across it. In a mill the cutter rotates and the workpiece is fed into it. A drill press rotates the drill into a fixed workpiece. A saw cuts with a multi-tooth blade. A grinder removes tiny amounts of material with abrasive grains. CNC machines do the same operations but follow coded instructions.' },
                // { type: 'image', src: '/course-images/machinist/machinist-07-machine-tools.png', alt: 'Side-by-side line-up of an engine lathe, a vertical milling machine, a drill press, a surface grinder and a horizontal band saw, each labelled by name', caption: 'The main machine tools in a machine shop' },
                {
                  type: 'table',
                  headers: ['Machine', 'What rotates', 'Typical operations'],
                  rows: [
                    ['Engine lathe', 'Workpiece', 'Facing, turning, drilling, boring, reaming, tapers, knurling, grooving, threading, parting'],
                    ['Vertical milling machine', 'Cutter', 'Face milling, profiles, pockets, slots, keyways, drilling, boring, tapping'],
                    ['Horizontal milling machine', 'Cutter (arbor mounted)', 'Slab milling, gang milling, gear cutting, heavy cuts'],
                    ['Drill press', 'Drill or tool', 'Drilling, reaming, tapping, countersinking, counterboring, spot facing'],
                    ['Power saw (horizontal band, cold, vertical band)', 'Blade moves', 'Straight and angle cuts, irregular shapes'],
                    ['Surface grinder', 'Wheel', 'Flat surfaces, profiles, tool and cutter grinding'],
                    ['Cylindrical grinder', 'Workpiece and wheel', 'External and internal cylindrical and tapered surfaces'],
                    ['CNC lathe and machining centre', 'Workpiece or tool', 'Programmed turning, milling, drilling and boring'],
                    ['Electrical discharge machine (EDM)', 'Neither (spark erosion)', 'Hard materials, intricate shapes and dies']
                  ]
                }
              ]
            },
            {
              id: 'ch03-s4',
              title: 'Layout Equipment',
              content: [
                { type: 'text', text: 'Layout puts visible reference lines, centres and hole positions on stock so that machining starts from the correct places. Accuracy of the finished part depends on the flatness of the reference surface and the care taken when scribing and measuring.' },
                // { type: 'image', src: '/course-images/machinist/machinist-08-layout-equipment.png', alt: 'Surface plate carrying a height gauge, angle plate, V-blocks, combination square, scriber, prick punch and surface gauge, all labelled', caption: 'Layout equipment on a surface plate' },
                {
                  type: 'table',
                  headers: ['Layout tool', 'Use', 'Notes'],
                  rows: [
                    ['Surface plate', 'Flat reference surface for layout and inspection', 'Granite plates stay flat and do not rust; keep clean and covered'],
                    ['Height gauge (vernier, dial, digital)', 'Scribing lines at a set height and measuring height', 'Use on a surface plate; check zero before use'],
                    ['Scriber', 'Marking fine lines on metal', 'Keep the point sharp; avoid scribing on finished surfaces'],
                    ['Combination square and protractor', 'Squareness, 45 degree and angle layout', 'Check the blade is clean and square before use'],
                    ['Dividers and trammel points', 'Laying out arcs, circles and hole spacing', 'Prick punch the centre'],
                    ['Centre punch and prick punch', 'Marking hole centres and layout points', 'Use a light blow for the prick punch, heavier for the centre punch'],
                    ['Layout dye (layout fluid)', 'Coating metal so scribed lines show', 'Apply a thin even coat and let it dry'],
                    ['V-blocks and angle plates', 'Holding round or square work for layout', 'Parallels and clamps keep the work from shifting'],
                    ['Sine bar and gauge blocks', 'Setting precise angles', 'Angle is set by stacking gauge blocks to a calculated height']
                  ]
                }
              ]
            },
            {
              id: 'ch03-s5',
              title: 'Cutting Tools',
              content: [
                { type: 'text', text: 'Cutting tool selection affects cutting speed, surface finish, tool life and the accuracy of the part. The tool material must be harder than the workpiece and strong enough to resist the cutting forces and heat. Material grade, geometry and coating are all part of the choice.' },
                // { type: 'image', src: '/course-images/machinist/machinist-09-cutting-tools.png', alt: 'Arranged set of cutting tools: twist drill, end mill, face mill, reamer, tap, die, lathe insert and tool holder, band saw blade, each labelled', caption: 'Common machine shop cutting tools' },
                {
                  type: 'table',
                  headers: ['Tool material', 'Strength', 'Limit', 'Typical use'],
                  rows: [
                    ['High speed steel (HSS)', 'Tough, resists shock, easy to sharpen', 'Softens at lower temperatures than carbide, so lower speeds', 'Drills, taps, reamers, end mills, form tools, general lathe tools'],
                    ['Cobalt HSS', 'Better hot hardness than plain HSS', 'More brittle and costly', 'Tougher materials such as stainless steel'],
                    ['Carbide (cemented carbide)', 'Very hard, high cutting speeds, holds an edge', 'Brittle; needs rigid setups and avoids interrupted shock', 'Inserts for lathes and mills, end mills, drills'],
                    ['Coated carbide', 'Reduces wear and heat', 'Coating wears through; choose the coating for the material', 'High volume machining and tough materials'],
                    ['Ceramic and cermet', 'Very high speed for finishing and hard materials', 'Brittle', 'Hard steels and cast iron at high speed'],
                    ['Diamond and CBN', 'Extremely hard abrasives', 'Specialized use and cost', 'Grinding and finishing hard or non-ferrous materials'],
                    ['Abrasive grinding wheels', 'Many tiny cutting grains', 'Must be dressed and used within the marked speed', 'Precision grinding and tool sharpening']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Remember the trade-off: HSS is tougher and cheaper but cuts slower, carbide is harder and cuts faster but is more brittle. Use carbide in rigid setups and HSS when there is vibration, interrupted cuts or when a custom tool shape is needed.' }
              ]
            },
            {
              id: 'ch03-s6',
              title: 'Measuring Tools',
              content: [
                { type: 'text', text: 'Measuring tools are chosen by the tolerance of the feature. As a rule of thumb, an instrument should read to at least one tenth of the tolerance, so a tolerance of 0.005 inch needs a gauge reading to 0.0005 inch. Instruments must be clean, calibrated and used with correct technique, since a worn or dirty gauge gives a wrong reading as surely as a bad cut.' },
                // { type: 'image', src: '/course-images/machinist/machinist-10-measuring-tools.png', alt: 'Arranged set of measuring tools: outside micrometer, vernier caliper, dial indicator, gauge block set, telescoping gauge, thread pitch gauge and depth micrometer, each labelled', caption: 'Precision measuring tools' },
                {
                  type: 'table',
                  headers: ['Instrument', 'Typical resolution', 'Used for', 'Tip'],
                  rows: [
                    ['Steel rule', '1/64 inch or 0.5 mm', 'Rough measurement and layout', 'Read straight on to avoid parallax'],
                    ['Vernier, dial or digital caliper', '0.001 inch or 0.02 mm (digital 0.01 mm)', 'Outside, inside, depth and step measurement', 'Not for the tightest tolerances'],
                    ['Outside micrometer', '0.001 inch (vernier 0.0001 inch) or 0.01 mm', 'Precise outside diameters and thickness', 'Use the ratchet or friction thimble for consistent force'],
                    ['Inside micrometer and telescoping gauge', '0.001 inch or 0.01 mm', 'Bore diameter', 'Rock the gauge to find the true diameter'],
                    ['Dial bore gauge', '0.0001 inch', 'Bore size and taper', 'Set to a master ring or micrometer'],
                    ['Depth micrometer', '0.001 inch or 0.01 mm', 'Depth of holes and steps', 'Hold the base firmly on the reference surface'],
                    ['Dial test indicator', '0.001 inch to 0.0001 inch', 'Runout, alignment, centring', 'Reads movement, not size'],
                    ['Gauge blocks', 'Calibration grade tolerances in millionths of an inch', 'Setting and calibrating instruments, sine bar angles', 'Wring together, handle with care, store in a case'],
                    ['Thread gauges (pitch gauge, plug, ring, thread micrometer, three-wire)', 'Pitch and fit checks', 'Checking threads', 'Go and no-go gauges confirm the class of fit'],
                    ['Radius, fillet and angle gauges, bevel protractor', 'Form checks', 'Radii and angles', 'Compare against the part with light behind it'],
                    ['Surface roughness comparator or tester', 'Ra values', 'Checking surface finish', 'Compare in the machining direction'],
                    ['Coordinate measuring machine (CMM)', 'Very fine, programmed measurement', 'Complex parts, GD&T verification', 'Probe qualification and temperature are important']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never measure a part while it is still turning or while it is hot from cutting. Wait until it has returned to room temperature, because metal expands as it heats, and a hot part will read larger than its true size.' }
              ]
            },
            {
              id: 'ch03-s7',
              title: 'Setup Accessories and Work Holding Devices',
              content: [
                { type: 'text', text: 'Work holding devices locate the workpiece relative to the machine and hold it against cutting forces. A rigid, correctly located setup gives better accuracy, a better finish and longer tool life, and it is safer. Most scrap and many accidents come from poor work holding, not from poor machining.' },
                // { type: 'image', src: '/course-images/machinist/machinist-11-work-holding.png', alt: 'Arranged work holding devices: machine vise, parallels, T-slot clamp with step block, three-jaw chuck, collet, magnetic chuck and V-blocks, each labelled', caption: 'Work holding devices' },
                {
                  type: 'table',
                  headers: ['Device', 'Machine', 'Use', 'Key point'],
                  rows: [
                    ['Three-jaw self-centring chuck', 'Lathe', 'Round and hex bar stock', 'Quick to use; accuracy is limited by chuck wear'],
                    ['Four-jaw independent chuck', 'Lathe', 'Square, irregular and off-centre work', 'Each jaw adjusts separately; use a dial indicator to centre'],
                    ['Collet', 'Lathe, mill', 'Small round work with very good concentricity', 'Each collet holds only a narrow size range'],
                    ['Faceplate', 'Lathe', 'Large or irregular work', 'Balance the setup with counterweights'],
                    ['Steady rest and follow rest', 'Lathe', 'Supporting long slender work', 'Reduces deflection and chatter'],
                    ['Live and dead centres, drive dog', 'Lathe', 'Turning between centres', 'Keep centres lubricated and aligned'],
                    ['Machine vise', 'Mill, drill press, grinder', 'Holding prismatic stock', 'Use parallels and seat the work; do not hammer it down hard'],
                    ['Parallels and V-blocks', 'Mill, grinder, layout', 'Raising and supporting work, holding round stock', 'Check for burrs and chips on the surfaces'],
                    ['Clamps, T-bolts, step blocks', 'Mill, drill press', 'Clamping to the table', 'Bolt close to the work, clamp over the support'],
                    ['Angle plate and rotary table', 'Mill, grinder', 'Angular and circular work', 'Indicate the centre of the table'],
                    ['Magnetic chuck', 'Surface grinder', 'Holding ferrous flat work', 'Keep both surfaces clean; thin parts need blocking'],
                    ['Jigs and fixtures', 'All', 'Repeatable location for production work', 'A jig guides the tool, a fixture holds the work']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'To remember the difference: a jig guides the cutting tool (a drill jig, for example), and a fixture holds and locates the workpiece while the tool moves relative to it. Exam questions often ask for the correct device to hold a given shape.' }
              ]
            }
          ]
        }
    ,

        // ============================================================
        // CHAPTER 4 — ORGANIZING WORK, DRAWINGS, COMMUNICATION AND MENTORING
        // ============================================================
        {
          id: 'ch-04',
          number: 4,
          title: 'Organizing Work, Communication and Mentoring',
          subtitle: 'Interpreting drawings, planning the sequence of operations, communicating and mentoring (Tasks A-2 and A-3)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch04-s1',
              title: 'Interpreting Documentation (2.01)',
              content: [
                { type: 'text', text: 'Machinists work from engineering drawings, sketches, work orders, process sheets, job travellers, material specifications and, in CNC shops, CAD models. Before touching a machine, read all the documentation: what is the part, what material, how many, what tolerances and finish, and what operations are required. Missing or conflicting information is resolved by asking, not by guessing.' },
                // { type: 'image', src: '/course-images/machinist/machinist-12-engineering-drawing.png', alt: 'Annotated engineering drawing of a simple shaft showing title block, front and side views, dimensions, tolerances, surface finish symbol, a geometric tolerance frame and a general notes area, each element labelled', caption: 'Reading an engineering drawing' },
                {
                  type: 'table',
                  headers: ['Drawing element', 'What it tells you', 'Why it matters'],
                  rows: [
                    ['Title block', 'Part name and number, material, scale, revision, units, general tolerances, drafter and approvals', 'Confirms you have the correct, current revision and the right material'],
                    ['Orthographic views (front, top, right side)', 'Shape of the part from different directions', 'Visualize the part and plan how it will be held and machined'],
                    ['Section and detail views', 'Hidden internal features and enlarged areas', 'Show bore depths, undercuts and thread details'],
                    ['Dimensions and tolerances', 'Size and permitted variation of each feature', 'Decide which operations and measuring tools are needed'],
                    ['Notes and symbols', 'Heat treatment, finish, thread callouts, deburr requirements', 'Specify the work beyond basic dimensions'],
                    ['GD&T feature control frames', 'Form, orientation, location and runout tolerances relative to datums', 'Set where to machine from and how to inspect'],
                    ['Bill of materials', 'Parts and quantities in an assembly', 'Used for assembly and refurbishment work']
                  ]
                },
                { type: 'text', text: 'Tolerance is the total permitted variation of a dimension. A limit dimension is stated as the upper and lower limit, such as 25.00 / 24.98 mm. A bilateral tolerance varies on both sides, such as 25.00 plus or minus 0.01 mm. A unilateral tolerance varies in only one direction, such as 25.00 plus 0.02 minus 0.00 mm. Fits describe the relationship of mating parts: a clearance fit always leaves a gap, an interference fit (press fit) always overlaps, and a transition fit may do either.' },
                {
                  type: 'table',
                  headers: ['Fit type', 'Relationship', 'Typical use'],
                  rows: [
                    ['Clearance fit', 'Shaft is always smaller than the hole', 'Sliding and rotating parts, such as a bushing and shaft'],
                    ['Transition fit', 'Shaft may be slightly smaller or larger than the hole', 'Accurate location with easy assembly or light pressing'],
                    ['Interference (press) fit', 'Shaft is always larger than the hole', 'Permanent assemblies, bearings pressed on shafts']
                  ]
                },
                { type: 'keyTerm', term: 'Geometric dimensioning and tolerancing (GD&T)', definition: 'A symbolic language on drawings that controls the form, orientation, location and runout of features relative to datums.' },
                { type: 'keyTerm', term: 'Datum', definition: 'A theoretically exact point, line or plane used as the reference from which other features are located and measured.' },
                { type: 'callout', style: 'exam-tip', text: 'Calculation questions on tolerances ask for the limits or the total tolerance. Upper limit minus lower limit gives the total tolerance. For a hole 25.00 plus 0.02 minus 0.00 mm, the limits are 25.02 and 25.00 mm and the tolerance is 0.02 mm.' }
              ]
            },
            {
              id: 'ch04-s2',
              title: 'Planning the Sequence of Operations (2.02)',
              content: [
                { type: 'text', text: 'A plan of operations lists what is machined, in what order, on which machine and with what tools and work holding. A good sequence removes bulk material first, leaves finishing for the end, machines features that share a datum in the same setup, and keeps the number of times the part is moved to a minimum, since every re-clamping adds error.' },
                // { type: 'image', src: '/course-images/machinist/machinist-13-operation-sequence.png', alt: 'Horizontal flowchart of a machining sequence: cut material to length, face and turn, drill and mill features, heat treat, grind, deburr, inspect, each step in a box with a small icon', caption: 'Planning the sequence of operations' },
                {
                  type: 'list',
                  items: [
                    'Read the drawing and note the material, tolerances, finishes and quantity.',
                    'Check the stock: size, condition, and whether the material certificate or MTR matches.',
                    'Decide on the datum surfaces and how the part will be held for each setup.',
                    'Order the operations: saw to length, face and rough, drill and bore, thread, heat treat if required, finish machine or grind, deburr, inspect.',
                    'Choose the machine, tooling, speeds, feeds and coolant for each operation.',
                    'Choose the inspection method and when to measure (first piece and in-process).',
                    'Prepare the documentation and check that all tooling, gauges and fixtures are ready.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'A classic planning question asks which feature to machine first. The usual answer is the reference or datum surface that later operations depend on, with roughing done before finishing and heat treatment placed before finish grinding so distortion can be removed.' },
                { type: 'callout', style: 'warning', text: 'Do not begin machining until you are sure the drawing revision is current. Working to an old revision causes scrap and rework and in some cases a safety or quality failure that reaches the customer.' }
              ]
            },
            {
              id: 'ch04-s3',
              title: 'Communication Techniques (3.01)',
              content: [
                { type: 'text', text: 'Machine shops depend on clear communication between machinists, programmers, supervisors, inspectors, purchasers and customers. Poor communication causes wrong parts, missed deadlines and injuries. Good communication is accurate, brief, specific and confirmed.' },
                {
                  type: 'table',
                  headers: ['Method', 'Best used for', 'Good practice'],
                  rows: [
                    ['Verbal (face to face)', 'Quick questions and instructions', 'Confirm understanding by repeating back the key points'],
                    ['Written (work orders, notes, logs)', 'Records and anything that must not be misunderstood', 'State the part number, issue, action taken and date'],
                    ['Shift handover', 'Passing a job from one operator to the next', 'State the status, issues, tooling used, offsets and next steps'],
                    ['Drawings and sketches', 'Showing features and changes', 'Mark changes clearly and obtain approval of any deviation'],
                    ['Hand signals and radio', 'Crane and lifting operations', 'Use agreed signals and a single signaller'],
                    ['Electronic (email, shop system, program files)', 'Programs, revisions and traceability', 'Use version control and do not run unapproved programs']
                  ]
                },
                { type: 'list', items: ['Report nonconforming parts, tool failures and near misses right away.', 'Ask for clarification when a drawing or instruction is unclear.', 'Record what was done, so that the next person does not have to guess.', 'Be respectful and professional with co-workers, inspectors and customers.'] }
              ]
            },
            {
              id: 'ch04-s4',
              title: 'Mentoring Techniques (3.02)',
              content: [
                { type: 'text', text: 'Experienced machinists train apprentices as part of the trade. Mentoring is more than showing a task: it builds knowledge, safe habits and confidence. Effective mentors demonstrate, explain why, let the learner try with supervision, give specific feedback and gradually increase responsibility.' },
                {
                  type: 'list',
                  items: [
                    'Prepare: choose a task that fits the apprentice level and explain the goal and the hazards.',
                    'Demonstrate: show the task at a speed that can be followed and explain each step and the reason for it.',
                    'Practise: let the apprentice do the task with you watching and ready to step in.',
                    'Give feedback: be specific, say what was done well and what to change, and do it privately.',
                    'Follow up: check understanding with questions and watch later work to confirm the skill sticks.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'For mentoring questions, the best answer almost always puts safety first, then demonstrates, then supervises practice, then gives constructive feedback. Doing the task for the apprentice or leaving them alone with a new machine is not good mentoring.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 5 — PROCESSING WORKPIECE MATERIAL
        // ============================================================
        {
          id: 'ch-05',
          number: 5,
          title: 'Processing Workpiece Material',
          subtitle: 'Material selection, hoisting and rigging, marking, heat treatment, quality control, deburring and sketching (Task A-4)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch05-s1',
              title: 'Selecting Workpiece Material (4.01)',
              content: [
                { type: 'text', text: 'Material choice affects strength, wear, corrosion resistance, machinability, cost and what heat treatment is possible. Machinists often select stock based on a drawing callout or a material specification, and verify that the material received matches. Material certification is provided in a material test report (MTR), which confirms the chemical and mechanical properties and the heat or lot number for traceability.' },
                // { type: 'image', src: '/course-images/machinist/machinist-14-spark-test.png', alt: 'Diagram of a bench grinder with spark streams for low carbon steel, high carbon steel, stainless steel and cast iron, each stream labelled with its colour and shape (long straw-coloured streaks, many bursting stars, short red streaks, short dull red sparks)', caption: 'Spark test patterns for common materials' },
                {
                  type: 'table',
                  headers: ['Material family', 'Common examples', 'Machining notes'],
                  rows: [
                    ['Low carbon steel', 'SAE 1018, 1020, 12L14 (free machining)', 'Machines well; 12L14 has lead and gives excellent chips and finish'],
                    ['Medium carbon steel', 'SAE 1045', 'Stronger, can be heat treated, moderate machinability'],
                    ['Alloy steel', 'SAE 4140, 4340', 'Tough and strong; heat treated; needs sharp carbide and rigid setups'],
                    ['Tool steel', 'A2, D2, O1, S7, H13', 'Hard after heat treatment; often ground to finish'],
                    ['Stainless steel', '303, 304, 316, 410, 17-4 PH', 'Work hardens; use sharp tools, positive feed and plenty of coolant; 303 is free machining'],
                    ['Aluminum', '6061, 7075, 2024', 'Cuts fast and gives long stringy chips; use sharp tools and avoid built-up edge'],
                    ['Brass and bronze', 'C360 free machining brass, C932 bearing bronze', 'Machines very well; use zero or low rake tools on brass'],
                    ['Cast iron', 'Grey and ductile iron', 'Produces short broken chips and abrasive dust; usually machined dry'],
                    ['Plastics', 'Nylon, acetal (Delrin), UHMW, PEEK', 'Sharp tools, low heat, watch for expansion and movement']
                  ]
                },
                { type: 'keyTerm', term: 'Machinability', definition: 'A measure of how easily a material can be cut, judged by tool life, surface finish, chip form and the cutting forces required.' },
                { type: 'keyTerm', term: 'Material test report (MTR)', definition: 'A document from the producer that records the chemical composition and mechanical properties of a material lot and links it to a heat or lot number.' },
                { type: 'callout', style: 'exam-tip', text: 'SAE four-digit steel numbers work like this: the first two digits give the alloy family (10 is plain carbon steel, 41 is chromium molybdenum) and the last two give the carbon content in hundredths of a percent. SAE 1045 is plain carbon steel with about 0.45 percent carbon.' }
              ]
            },
            {
              id: 'ch05-s2',
              title: 'Hoisting, Lifting and Rigging Equipment (4.02)',
              content: [
                { type: 'text', text: 'Machinists regularly lift heavy workpieces, vises, chucks and fixtures with overhead cranes, jib cranes, portable hoists, forklifts and lifting aids. A load that is lifted incorrectly can fall, swing or tip. Before any lift, know the weight, the centre of gravity, the rated capacity of the equipment, and the path the load will travel.' },
                // { type: 'image', src: '/course-images/machinist/machinist-15-rigging-slings.png', alt: 'Three-panel diagram of vertical, choker and basket sling hitches on a load, plus a small diagram showing how a smaller sling angle from horizontal increases sling tension, with an overhead crane hook and a shouldered eye bolt, labelled', caption: 'Sling hitches and the effect of sling angle' },
                {
                  type: 'table',
                  headers: ['Equipment', 'Use', 'Inspection and use points'],
                  rows: [
                    ['Overhead crane and hoist', 'Lifting heavy work in the shop', 'Check the hoist limit switches and hook latch; lift only within the rated capacity; keep the hook over the load'],
                    ['Wire rope slings', 'General lifting', 'Remove from service for broken wires, kinks, crushing or heat damage'],
                    ['Chain slings', 'Rough and hot service', 'Check links for stretch, cracks and gouges; use only alloy chain rated for overhead lifting'],
                    ['Synthetic web and round slings', 'Delicate and finished surfaces', 'Cuts, burns and chemical damage mean replace; protect edges with sleeves or corner pads'],
                    ['Shackles, hooks, eyebolts', 'Connecting slings to loads', 'Use the correct size and rating; eyebolts must be seated and lifted in line, not at an angle unless rated'],
                    ['Magnetic lifters and vacuum lifters', 'Lifting plate and flat stock', 'Check surface condition and capacity; do not use on thin or hot work'],
                    ['Forklift and pallet jack', 'Moving bar stock and pallets', 'Only trained and authorized operators'],
                    ['Spreader and lifting beams', 'Lifting long loads evenly', 'Keep the load level and use the specified lift points']
                  ]
                },
                { type: 'text', text: 'Sling angle matters. When the angle between the sling and the horizontal is made smaller, the tension in each sling leg increases. A sling at 60 degrees from horizontal carries about 1.15 times the load share of a vertical lift, and a sling at 30 degrees carries twice the load share. The load on each leg equals the load share divided by the sine of the sling angle measured from the horizontal.' },
                {
                  type: 'table',
                  headers: ['Sling angle from horizontal', 'Load multiplier per leg (relative to its share)', 'Comment'],
                  rows: [
                    ['90 degrees (vertical)', '1.00', 'Best case'],
                    ['60 degrees', '1.15', 'Common and acceptable'],
                    ['45 degrees', '1.41', 'Avoid unless the sling is rated for it'],
                    ['30 degrees', '2.00', 'Avoid; very high tension']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never stand under a suspended load. Inspect slings and hardware before every lift, never lift more than the rated capacity, never shock load, and use tag lines to control the swing of a load. Only competent workers who are trained and authorized may rig or lift.' },
                { type: 'callout', style: 'exam-tip', text: 'A sling at a low angle is more dangerous than the same sling used at a high angle. If a question shows two setups with the same load, the setup with the wider sling angle (smaller angle to the horizontal) puts more tension in each leg.' }
              ]
            },
            {
              id: 'ch05-s3',
              title: 'Marking Workpieces and Quality Control (4.03 and 4.05)',
              content: [
                { type: 'text', text: 'Identification marks keep material and finished parts traceable: part number, heat or lot number, material grade, revision and serial number. The method depends on the part. Stamps and engraving are permanent but can create stress risers on critical parts, so soft marking, laser etching, vibro-etching or tags are used when marks must not damage the part.' },
                // { type: 'image', src: '/course-images/machinist/machinist-16-marking-inspection.png', alt: 'Illustration of a workpiece being marked with a scribe on layout dye and a part identification stamp, next to a three-step inspection chain: first article, in-process check, final inspection, labelled', caption: 'Marking workpieces and inspection checkpoints' },
                { type: 'text', text: 'Quality control confirms that each part meets the drawing. It starts with checking material and drawing revisions, continues with in-process checks, and ends with final inspection. The first piece is measured and approved before running a batch. Measurements are recorded so that trends such as tool wear can be seen before parts go out of tolerance.' },
                {
                  type: 'table',
                  headers: ['QC activity', 'Purpose', 'Example'],
                  rows: [
                    ['Incoming material check', 'Verify material and size', 'Compare the MTR and the stock marking to the drawing'],
                    ['First-piece inspection', 'Prove the setup before a run', 'Measure all key dimensions on the first part and get approval'],
                    ['In-process inspection', 'Catch drift from tool wear or heat', 'Check critical diameters every few parts'],
                    ['Final inspection', 'Confirm all drawing requirements', 'Check dimensions, finish, threads and burrs'],
                    ['Calibration', 'Make sure gauges read correctly', 'Check micrometers with gauge blocks, record dates'],
                    ['Non-conformance handling', 'Contain and fix defects', 'Tag and segregate the part and report it']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'If a measured dimension drifts toward the tolerance limit during a run, the right response is to stop, check the tool for wear and the setup for heat or movement, correct it and re-inspect. Continuing to run parts and sorting them later wastes time and risks scrap.' }
              ]
            },
            {
              id: 'ch05-s4',
              title: 'Heat Treatment (4.04)',
              content: [
                { type: 'text', text: 'Heat treatment is the heating and cooling of metals to change mechanical properties such as hardness, toughness and machinability. Machinists should know the main processes and what each one achieves, and when in the sequence it must happen. Heat treatment can distort parts, so allowance is left for finish grinding or machining after hardening.' },
                // { type: 'image', src: '/course-images/machinist/machinist-17-heat-treatment-cycle.png', alt: 'Temperature versus time graph showing heating, soaking, quench and tempering stages, with annealing, normalizing, hardening and tempering curves shown separately and labelled', caption: 'The heat treatment cycle for steel' },
                {
                  type: 'table',
                  headers: ['Process', 'What it does', 'How it is done (in general terms)'],
                  rows: [
                    ['Annealing', 'Softens the metal, relieves stress, improves machinability', 'Heat to a set temperature, hold, then cool slowly (furnace cool)'],
                    ['Normalizing', 'Refines grain and gives uniform structure', 'Heat above the critical range and cool in still air'],
                    ['Hardening', 'Increases hardness and strength', 'Heat above the critical temperature and quench in oil, water, polymer or air'],
                    ['Tempering', 'Reduces brittleness after hardening and sets final hardness', 'Reheat to a lower temperature and cool; higher temper gives softer, tougher steel'],
                    ['Stress relieving', 'Removes internal stress from machining, welding or forming', 'Heat to a moderate temperature, hold and cool slowly'],
                    ['Case hardening (carburizing, nitriding)', 'Hard wear-resistant surface with a tough core', 'Add carbon or nitrogen to the surface and heat treat'],
                    ['Precipitation hardening', 'Strengthens certain stainless and aluminum alloys', 'Solution treat, then age at a set temperature']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Heat treatment involves furnaces, quench fluids, molten salts and very hot parts. Wear the specified PPE, keep water away from hot oil and salt baths, and never quench in the wrong medium, since water on a hot oil bath can erupt.' },
                { type: 'callout', style: 'exam-tip', text: 'Remember the order: hardening makes steel hard and brittle, and tempering follows to reduce brittleness. Annealing is done to make steel easier to machine, and finish grinding after hardening removes the distortion.' }
              ]
            },
            {
              id: 'ch05-s5',
              title: 'Deburring and Sketching Parts (4.06 and 4.07)',
              content: [
                { type: 'text', text: 'A burr is a raised edge or small piece of material left on a part after cutting. Burrs cause cuts, prevent proper assembly, interfere with measurement and can break off in service. Deburring is part of finishing every part unless the drawing says otherwise, and it must be done without changing critical dimensions or edge breaks.' },
                // { type: 'image', src: '/course-images/machinist/machinist-18-deburring-sketch.png', alt: 'Left panel: hand deburring tool, file and scraper removing a burr from a drilled hole edge. Right panel: a freehand orthographic sketch of a stepped shaft with basic dimensions, labelled', caption: 'Deburring tools and a freehand part sketch' },
                {
                  type: 'table',
                  headers: ['Deburring method', 'Best for', 'Caution'],
                  rows: [
                    ['Hand deburring tool or scraper', 'Edges of holes and outside edges', 'Do not gouge the surface'],
                    ['File or stone', 'Larger edges and corners', 'Use light pressure and keep the angle consistent'],
                    ['Chamfer tool or countersink', 'Hole edges', 'Check the chamfer size against the drawing'],
                    ['Abrasive pad or belt', 'Flat parts', 'Do not round critical edges'],
                    ['Tumbling or vibratory finishing', 'Large batches of small parts', 'Not suitable for parts with tight edge requirements'],
                    ['Thermal or electrochemical methods', 'Internal cross holes and complex parts', 'Specialized process']
                  ]
                },
                { type: 'text', text: 'Sketching is a basic communication skill. A machinist may sketch a part to repair or reproduce it, record a measured part, or show a change to an engineer. A good sketch shows the shape in a clear orthographic view or a simple pictorial view, includes all dimensions, tolerances and notes needed, and is neat enough that another person can machine from it.' },
                {
                  type: 'list',
                  items: [
                    'Measure the part and note the material and any features that cannot be measured directly.',
                    'Choose the views that show the shape with the fewest lines.',
                    'Draw outlines first, then add centrelines, hidden lines and dimensions.',
                    'Add notes for threads, finishes and tolerances.',
                    'Check the sketch against the part and have someone review critical dimensions.'
                  ]
                }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 6 — MAINTAINING MACHINES, TOOLING AND INSPECTION EQUIPMENT
        // ============================================================
        {
          id: 'ch-06',
          number: 6,
          title: 'Maintaining Machines, Tooling and Inspection Equipment',
          subtitle: 'Cleaning, lubrication, sharpening, coolant, troubleshooting and alignment (Task A-5)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch06-s1',
              title: 'Cleaning and Lubricating Machines (5.01 and 5.02)',
              content: [
                { type: 'text', text: 'Regular care keeps machines accurate and extends their life. Chips, dirt and old coolant wear the ways and leadscrews, clog filters and cause rust. Lack of lubrication causes wear, heat and failure of bearings, gears and slideways. A good maintenance routine is built into the day: clean at the end of each shift, lubricate on schedule, and inspect for leaks, noise and unusual wear.' },
                // { type: 'image', src: '/course-images/machinist/machinist-19-lubrication-points.png', alt: 'Engine lathe with numbered lubrication points highlighted: way oil cups, gearbox sight glass, grease fittings, lead screw and tailstock, plus a lubrication chart legend', caption: 'Lubrication points on a machine tool' },
                {
                  type: 'table',
                  headers: ['Machine area', 'Cleaning', 'Lubrication'],
                  rows: [
                    ['Ways and slides', 'Wipe chips with a brush and cloth, never compressed air', 'Way oil applied by hand or auto-lube; slideway oil resists washing and sticking'],
                    ['Leadscrews and ballscrews', 'Brush away chips and wipe clean', 'Light oil or specified grease on schedule'],
                    ['Spindle and bearings', 'Keep covered and free of coolant contamination', 'Use the grease or oil and interval specified by the manufacturer; do not overfill'],
                    ['Gearbox and headstock', 'Drain and refill on schedule; check sight glass', 'Use the specified gear oil and the correct level'],
                    ['Chucks and collets', 'Clean and lightly oil; remove chips from jaws and slots', 'Grease the chuck at the points specified'],
                    ['Coolant tank and filter', 'Remove sludge, clean strainers, check concentration and level', 'Not a lubricant; coolant also lubricates the cut'],
                    ['Electrical cabinet and filters', 'Keep filters clean to prevent overheating', 'Do not lubricate; only qualified people open cabinets']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Stop the machine and lock it out before cleaning inside guards, around moving parts or in a gearbox. Never clean or lubricate a machine that is running unless the manufacturer states it is safe.' },
                { type: 'callout', style: 'exam-tip', text: 'When a question lists the cleaning steps, the order is usually: shut down, lock out if required, remove large chips with a brush or hook, wipe down, lubricate the ways and slides, then return the machine to a safe state with the table or carriage at a rest position.' }
              ]
            },
            {
              id: 'ch06-s2',
              title: 'Sharpening Tooling (5.03)',
              content: [
                { type: 'text', text: 'Dull tools raise cutting forces, heat, chatter and surface roughness, and they break more often. Sharpening restores the correct angles on twist drills, lathe tool bits, end mills and other cutters. Tool geometry is chosen for the material being cut and for the operation, and the machinist must know the names of the angles and what each one does.' },
                // { type: 'image', src: '/course-images/machinist/machinist-20-drill-point-geometry.png', alt: 'Close-up of a twist drill tip showing point angle, lip relief angle, cutting lips, chisel edge and web, with a drill point gauge checking the lips, labelled', caption: 'Drill point geometry for sharpening' },
                {
                  type: 'table',
                  headers: ['Tool', 'Angle or feature', 'Purpose'],
                  rows: [
                    ['Twist drill (general purpose)', 'About 118 degree point angle; 8 to 12 degree lip relief', 'Cuts steel and general materials; relief lets the cutting edge enter the metal'],
                    ['Twist drill for harder materials', 'About 135 to 140 degree point angle, often with a split point', 'Reduces walking and work for harder or tougher materials'],
                    ['Twist drill for soft materials', 'About 90 to 118 degree point angle', 'Suited to plastics, aluminum and brass depending on the grind'],
                    ['Chisel edge and web', 'Short chisel edge, thinned web', 'Reduces thrust and improves centring'],
                    ['HSS lathe tool bit', 'Side and end relief, back rake, side rake, nose radius', 'Relief prevents rubbing; rake controls chip flow and cutting force; nose radius affects finish'],
                    ['End mill', 'Flutes, helix angle, end gashes, relief', 'Sharpened on a tool and cutter grinder to keep the edge and relief']
                  ]
                },
                { type: 'text', text: 'On a bench or pedestal grinder, hold the tool steady on the rest, use light pressure, and cool the tool in water often so that HSS does not overheat and soften. A blue or straw-coloured edge means the tool has been overheated and will lose its edge quickly. Carbide is ground with a green silicon carbide or diamond wheel, never with an ordinary aluminum oxide wheel, and it must not be quenched in water when hot because it can crack.' },
                { type: 'callout', style: 'warning', text: 'Wear a face shield over safety glasses when grinding tools. Keep the tool rest within a few millimetres of the wheel so the tool cannot be pulled between the wheel and rest, and never grind on the side of a straight wheel.' }
              ]
            },
            {
              id: 'ch06-s3',
              title: 'Cutting Fluids and Coolants (5.04)',
              content: [
                { type: 'text', text: 'Cutting fluid reduces heat, reduces friction, washes chips away, extends tool life and improves surface finish. Choosing the right fluid and applying it properly depends on the material and the operation. Some materials, such as cast iron, are usually machined dry, since the chips are powdery and mix with fluid to form an abrasive paste.' },
                // { type: 'image', src: '/course-images/machinist/machinist-21-coolant-system.png', alt: 'Schematic of a machine coolant system: sump tank, pump, filter, hose and nozzle directing coolant at the cutting zone, return trough, with three fluid types (soluble oil, synthetic, straight oil) labelled', caption: 'Cutting fluid delivery and recirculation' },
                {
                  type: 'table',
                  headers: ['Type', 'Main benefit', 'Typical use', 'Notes'],
                  rows: [
                    ['Straight (neat) cutting oil', 'Best lubricity', 'Threading, tapping, deep drilling, tough alloys, stainless steel', 'Smoke and fire risk at high speed; messy'],
                    ['Soluble oil (emulsion)', 'Good cooling and some lubrication', 'General turning and milling', 'Mix with water at the specified ratio and check concentration'],
                    ['Semi-synthetic fluid', 'Good cooling and cleanliness', 'General machining and grinding', 'Check pH and concentration regularly'],
                    ['Synthetic fluid', 'Best cooling, clear to see the cut', 'Grinding and high speed work', 'Less lubrication; can affect some seals'],
                    ['Mist or minimum quantity lubrication', 'Reduces fluid use', 'Light cuts and milling', 'Need ventilation or extraction'],
                    ['Dry machining', 'No fluid cost', 'Cast iron, some high-speed carbide cuts', 'Remove chips and dust safely']
                  ]
                },
                { type: 'list', items: ['Direct the flow at the cutting edge so it reaches the point where chips form.', 'Keep the correct mix ratio and measure concentration with a refractometer.', 'Check the fluid for bacteria and odour; replace or treat as required.', 'Avoid skin contact for long periods and wash hands after handling.', 'Never use flammable fluids at high speed or near sparks.'] },
                { type: 'callout', style: 'exam-tip', text: 'Remember that coolant has two jobs: it cools and lubricates. Water-based fluids cool better, oil-based fluids lubricate better. Heavy cuts and high speeds need cooling, while threading and tapping need lubrication.' }
              ]
            },
            {
              id: 'ch06-s4',
              title: 'Troubleshooting Equipment (5.05)',
              content: [
                { type: 'text', text: 'Troubleshooting starts with observing the symptom, thinking about the likely cause, checking the simplest and cheapest causes first, and testing one change at a time. Most problems come from setup, tooling or speeds and feeds before a machine fault is considered. Do not repair electrical or major mechanical problems unless authorized; report them.' },
                // { type: 'image', src: '/course-images/machinist/machinist-22-troubleshooting-chatter.png', alt: 'Decision-tree style diagram linking symptoms (chatter, taper, poor finish, tool wear) to likely causes (loose gib, worn bearings, dull tool, wrong speed), labelled', caption: 'Troubleshooting common machining faults' },
                {
                  type: 'table',
                  headers: ['Symptom', 'Possible cause', 'Check or correction'],
                  rows: [
                    ['Chatter (vibration marks on surface)', 'Loose setup, too much overhang, dull or wrong tool, wrong speed or feed', 'Shorten overhang, tighten gibs and work holding, sharpen tool, change speed or feed'],
                    ['Taper on a turned diameter', 'Tailstock out of line, headstock out of alignment, work deflection, worn ways', 'Check tailstock offset and alignment, use a steady rest, check for tool wear'],
                    ['Poor surface finish', 'Dull tool, too much feed, small nose radius, built-up edge', 'Sharpen or replace tool, reduce feed, use correct speed and coolant'],
                    ['Oversize or inconsistent holes', 'Drill ground unevenly, loose spindle or work holding, chisel edge off-centre', 'Regrind the drill, check holding, spot drill first'],
                    ['Burnt or discoloured tool edge', 'Speed too high, no coolant, dull tool', 'Reduce speed, add coolant, sharpen'],
                    ['Broken taps and drills', 'Wrong size, chips packing, misalignment, excess force', 'Use correct tap drill, clear chips, align, use cutting fluid'],
                    ['Machine will not start', 'E-stop engaged, guard interlock open, power off, blown fuse', 'Check E-stop and guards, report electrical faults to a qualified person'],
                    ['Excessive noise or heat from spindle', 'Low lubricant, worn bearing, loose belt', 'Stop, check lubrication, report for service'],
                    ['Backlash and loose handwheel feel', 'Worn nut or gib', 'Compensate by approaching from one direction; report wear']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Troubleshooting questions reward the simplest likely cause. Before blaming the machine, check the tool (sharp, correct, tight), the work holding (secure, centred) and the speeds and feeds. Only then suspect bearings, ways or alignment.' }
              ]
            },
            {
              id: 'ch06-s5',
              title: 'Machine Alignment and Inspection Equipment (5.06 and 5.07)',
              content: [
                { type: 'text', text: 'Machine alignment determines how accurately parts can be made. The machine is levelled and aligned when installed and checked on a schedule. Typical checks include levelling the bed with a precision level, checking spindle runout, checking tailstock alignment on a lathe, checking squareness of a mill head or table, and checking parallelism of spindle to table. Alignment is checked with a dial indicator, test bar, precision level or test cut.' },
                // { type: 'image', src: '/course-images/machinist/machinist-23-alignment-runout.png', alt: 'Dial indicator on a magnetic base measuring spindle runout on a test bar in a lathe headstock, and a second small view checking tailstock alignment, labelled', caption: 'Checking alignment and runout with a dial indicator' },
                {
                  type: 'table',
                  headers: ['Check', 'Tool', 'What it confirms'],
                  rows: [
                    ['Machine level', 'Precision level', 'The bed is not twisted or tilted'],
                    ['Spindle runout', 'Dial indicator on a test bar or the spindle nose', 'Bearings and tool holding are running true'],
                    ['Tailstock alignment (lathe)', 'Test bar and indicator, or a trial cut', 'Taper is not produced when turning between centres'],
                    ['Mill head tramming', 'Dial indicator swept in a circle', 'The head is square to the table'],
                    ['Table and way parallelism', 'Indicator on the table or a test block', 'Travel is straight and parallel to the spindle'],
                    ['Backlash', 'Dial indicator on a slide', 'Wear in the lead screw and nut']
                  ]
                },
                { type: 'text', text: 'Inspection equipment must also be cared for. Clean instruments before and after use, store them in cases with a light film of oil on bare steel, never drop or force them, and check them against a known standard. Calibration confirms that an instrument reads correctly and is done on a schedule with traceable standards, with records kept. If an instrument is damaged or out of calibration, it is tagged and removed from service.' },
                {
                  type: 'table',
                  headers: ['Instrument', 'Care', 'Check'],
                  rows: [
                    ['Micrometer', 'Wipe clean, keep the faces free of dirt, back off the spindle before storing', 'Check zero and use a gauge block or standard to check reading'],
                    ['Caliper', 'Clean the jaws and slide, keep from chips', 'Check zero with jaws closed and check against a gauge block'],
                    ['Dial indicator', 'Protect from impact and coolant', 'Check for sticking, repeatability and accuracy'],
                    ['Gauge blocks', 'Handle with clean hands or gloves, clean and oil after use', 'Check wear and flatness'],
                    ['Surface plate', 'Keep clean and covered', 'Check flatness on a calibration cycle']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Do not use a damaged or uncalibrated instrument to accept parts. Tag it, remove it from service and report it. Parts accepted with a bad gauge can turn out to be scrap after delivery and may have to be recalled.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-2',
      number: 2,
      title: 'Performs Benchwork (MWA B)',
      description: 'Hand processes and refurbishing: layout, hand sawing and filing, hole making, tapping and threading, thread inserts, broaching, pressing, forming and finishing, and disassembling, analyzing and assembling components.',
      weight: '11 questions (8.1% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 7 — LAYOUT, SAWING AND FILING
        // ============================================================
        {
          id: 'ch-07',
          number: 7,
          title: 'Layout, Sawing and Filing',
          subtitle: 'Marking out stock, hand sawing and filing to size (Sub-tasks 6.01, 6.02 and 6.03)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch07-s1',
              title: 'Performing Layout (6.01)',
              content: [
                { type: 'text', text: 'Benchwork is the hand work done before, between and after machine operations. It begins with layout: transferring the dimensions on a drawing to the stock so that cutting, drilling and machining start from the right place. Layout is only as accurate as the reference surface, the measuring tools and the care taken. A mistake in layout is repeated in every operation that follows, so check it twice before cutting.' },
                // { type: 'image', src: '/course-images/machinist/machinist-24-layout-on-plate.png', alt: 'Workpiece coated with layout dye on a surface plate, a height gauge scribing a line, hole centre crossings and a prick punch mark, with a combination square, labelled', caption: 'Layout on a surface plate' },
                {
                  type: 'list',
                  items: [
                    'Read the drawing and identify the datum edges and surfaces that dimensions are measured from.',
                    'Clean the stock, remove burrs and check that the reference surfaces are flat and square.',
                    'Apply a thin coat of layout dye so that scribed lines are easy to see.',
                    'Set the workpiece on a surface plate, supported by parallels, V-blocks or an angle plate.',
                    'Scribe the datum lines first, then work outward from them with a height gauge, square or dividers.',
                    'Locate hole centres where lines cross, mark with a prick punch, check the position, then enlarge with a centre punch.',
                    'Scribe a witness circle around important holes so that drilling can be checked for drift.',
                    'Verify the layout against the drawing before cutting.'
                  ]
                },
                { type: 'keyTerm', term: 'Datum', definition: 'A reference point, line or surface from which other dimensions are measured, so that errors do not add up from one feature to the next.' },
                { type: 'keyTerm', term: 'Witness mark', definition: 'A light circle or line scribed around a layout point so that any drift or error during drilling or cutting can be seen and corrected.' },
                {
                  type: 'table',
                  headers: ['Layout task', 'Tool', 'Key point'],
                  rows: [
                    ['Scribe a line at a given height', 'Height gauge on a surface plate', 'Zero the gauge on the plate and check against a gauge block if the layout is tight'],
                    ['Scribe a line square to an edge', 'Combination or machinist square', 'Hold the stock edge firmly against the square beam'],
                    ['Find the centre of round stock', 'Centre head on a combination square, or V-block and height gauge', 'Check the centre from two directions at right angles'],
                    ['Space equal holes on a circle', 'Dividers, protractor, or chord table', 'Calculate the chord for the number of holes and check the last hole closes the circle'],
                    ['Layout of angles', 'Bevel protractor or sine bar', 'Sine bar height equals the length times the sine of the angle'],
                    ['Mark hole centres', 'Prick punch and centre punch', 'Light blow first; correct any off-centre mark before it is deepened']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'To set a sine bar to an angle, stack gauge blocks to a height equal to the centre distance of the bar times the sine of the angle. For a 5 inch bar set to 30 degrees, the block stack is 5 times 0.5, or 2.500 inches. A formula list is provided at the exam, but you must know how to apply the sine relationship.' }
              ]
            },
            {
              id: 'ch07-s2',
              title: 'Sawing Workpieces by Hand (6.02)',
              content: [
                { type: 'text', text: 'Hand hacksawing is used for cutting small stock, trimming parts at the bench and making cuts where a power saw is not practical. A hacksaw cuts only on the forward stroke. The blade is installed with the teeth pointing away from the handle, tensioned so that it does not wander, and used with long, steady strokes at a moderate pace.' },
                // { type: 'image', src: '/course-images/machinist/machinist-25-hand-hacksaw.png', alt: 'Hacksaw frame with the blade teeth pointing forward away from the handle, blade tension wing nut, workpiece in a vise with cut near the jaws, arrow showing cutting stroke on the forward push, labelled', caption: 'Hand hacksaw blade and technique' },
                {
                  type: 'table',
                  headers: ['Material or section', 'Blade pitch (teeth per inch)', 'Why'],
                  rows: [
                    ['Soft steel, aluminum, brass, thick sections', '14 TPI', 'Coarse teeth clear chips and cut faster'],
                    ['General purpose steel and bar stock', '18 TPI', 'Good balance of speed and finish'],
                    ['Thin tubing, angle iron, sheet', '24 TPI', 'Two or three teeth must always touch the work to prevent stripping'],
                    ['Very thin sheet and thin wall tube', '32 TPI', 'Finest pitch for thin material']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Hold the work firmly in a vise with the cut line close to the jaws to prevent vibration.',
                    'Start the cut with a few light strokes on the far corner and use a thumb nail guide if needed.',
                    'Use the full length of the blade, applying pressure on the forward stroke only and lifting slightly on the return.',
                    'Use about 40 to 60 strokes per minute for steel and lighter pressure on softer materials.',
                    'Slow down near the end of the cut and support the offcut so it does not break off and pinch the blade.',
                    'Do not twist the saw in the cut and replace a dull blade rather than forcing it.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Blade breaks quickly', 'Too much pressure, loose work, blade too tight or too loose', 'Clamp the work, correct the tension, reduce pressure'],
                    ['Teeth strip off', 'Pitch too coarse for thin work', 'Use a finer blade so that at least two teeth are cutting'],
                    ['Cut wanders off the line', 'Blade too loose or work not square', 'Re-tension the blade and keep the frame square'],
                    ['Blade dulls fast', 'Speed too high or cutting hard material without lubricant', 'Slow down and use cutting fluid on tough alloys']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A breaking hacksaw blade can throw sharp fragments, and a slipping saw can cut your hand. Keep your free hand clear of the line of the cut, wear safety glasses, and always clamp the work.' }
              ]
            },
            {
              id: 'ch07-s3',
              title: 'Filing Workpieces (6.03)',
              content: [
                { type: 'text', text: 'Filing removes small amounts of material, shapes edges, breaks sharp corners and fits parts together. A file cuts only on the forward stroke and is lifted slightly or relieved on the return. Files are chosen by shape, by cut (the coarseness of the teeth) and by whether the teeth are single cut or double cut.' },
                // { type: 'image', src: '/course-images/machinist/machinist-26-file-types.png', alt: 'Row of file cross-sections (flat, half-round, round, square, triangular), tooth cuts (single cut, double cut, rasp) and a small view of draw filing, labelled', caption: 'File shapes, cuts and filing technique' },
                {
                  type: 'table',
                  headers: ['File cut', 'Teeth', 'Use'],
                  rows: [
                    ['Coarse and bastard', 'Coarse, aggressive', 'Fast material removal on rough work'],
                    ['Second cut', 'Medium', 'General filing and shaping'],
                    ['Smooth', 'Fine', 'Finishing and close fits'],
                    ['Dead smooth', 'Very fine', 'Final finish before polishing']
                  ]
                },
                {
                  type: 'table',
                  headers: ['File shape', 'Typical use'],
                  rows: [
                    ['Flat and hand file', 'General flat surfaces and edges'],
                    ['Mill file (single cut)', 'Finishing, draw filing and sharpening cutting tools'],
                    ['Half round', 'Large concave curves and flat surfaces'],
                    ['Round and rat tail', 'Small holes and slots, internal radii'],
                    ['Square', 'Square holes and keyways'],
                    ['Triangular (three square)', 'Corners, sharpening saws, internal angles'],
                    ['Knife and warding', 'Narrow slots and sharp internal angles']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Always fit the file with a handle so that the tang cannot injure your hand.',
                    'Hold the work low in a vise so that it does not chatter, with soft jaws for finished surfaces.',
                    'Cross filing removes material quickly and shows high spots; draw filing with a single cut file gives a fine finish.',
                    'Clean the file often with a file card because pins (metal lodged in the teeth) scratch the work.',
                    'Rub chalk on the file for soft metals such as aluminum to reduce loading.',
                    'Do not use a file as a pry bar or hammer; files are hard and brittle.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Draw filing means holding the file at right angles to the work and pushing and pulling along the surface. It produces a smooth finish and is used after cross filing. It should be done with a single cut mill file.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 8 — HOLE MAKING, THREADING AND THREAD INSERTS
        // ============================================================
        {
          id: 'ch-08',
          number: 8,
          title: 'Hole Making, Threading and Thread Inserts',
          subtitle: 'Hand drilling and reaming, tapping and die threading, and installing thread inserts (Sub-tasks 6.04, 6.05 and 6.06)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch08-s1',
              title: 'Hole Making Operations (6.04)',
              content: [
                { type: 'text', text: 'Bench hole making includes drilling with portable or bench drills, enlarging with a larger drill or reamer, and finishing the end of the hole with a countersink, counterbore or spot face. A hole that starts off position cannot be moved back, so accurate layout, centre punching and an accurate start are essential.' },
                // { type: 'image', src: '/course-images/machinist/machinist-27-hole-making-operations.png', alt: 'Cross-section diagrams side by side of a drilled hole, reamed hole, counterbore, countersink and spot face, each shown with its tool, labelled', caption: 'Hole making operations compared' },
                {
                  type: 'table',
                  headers: ['Operation', 'Tool', 'Purpose'],
                  rows: [
                    ['Drilling', 'Twist drill', 'Produces a round hole slightly rough in size and finish'],
                    ['Spot drilling or centre drilling', 'Short rigid drill', 'Starts the hole accurately and prevents the drill from walking'],
                    ['Reaming', 'Hand or machine reamer', 'Finishes the hole to size and improves surface finish'],
                    ['Counterboring', 'Counterbore with a pilot', 'Flat bottom recess so a socket head cap screw sits below the surface'],
                    ['Countersinking', 'Countersink, usually 82 or 90 degrees', 'Tapered recess for flat head screws'],
                    ['Spot facing', 'Spot facer or counterbore', 'Flat seat at 90 degrees to the hole for a bolt head or nut'],
                    ['Deburring and chamfering', 'Chamfer tool or countersink', 'Removes burrs and breaks the hole edge']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Mark the centre with a prick punch and enlarge it with a centre punch.',
                    'Clamp the work securely or hold it in a vise; never hold it by hand.',
                    'Start with a centre drill or a short drill and check that the hole is on location.',
                    'For larger holes, drill a pilot hole first so that the main drill has less to cut.',
                    'Use cutting fluid for steel; retract the drill often in deep holes to clear chips (pecking).',
                    'Reduce pressure as the drill breaks through the back of the work to prevent grabbing and burrs.',
                    'Ream with a slow speed and plenty of cutting fluid, always turning the reamer in the cutting direction.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A drill that grabs on breakthrough can spin the work out of your hand. Clamp the work, back it with a wood block when drilling sheet, and never hold small parts with your fingers. Remove chuck keys before starting the drill.' },
                { type: 'callout', style: 'exam-tip', text: 'A reamer removes only a small amount of material. As a rule of thumb, leave about 0.005 to 0.015 inch on small holes (roughly 0.1 to 0.4 mm). Too little and the reamer rubs and work hardens the hole, too much and the reamer chatters and cuts oversize.' }
              ]
            },
            {
              id: 'ch08-s2',
              title: 'Tapping Internal Threads (6.05)',
              content: [
                { type: 'text', text: 'Tapping cuts or forms an internal thread in a drilled hole. The hole must be drilled to the correct tap drill size, since too small a hole breaks the tap and too large a hole leaves a weak thread. Tap drill sizes come from a chart in the Machinery Handbook or from a simple rule: for a unified thread, tap drill equals the major diameter minus one divided by the number of threads per inch; for a metric thread, tap drill equals the major diameter minus the pitch. These give about a 75 percent thread.' },
                // { type: 'image', src: '/course-images/machinist/machinist-28-tap-types.png', alt: 'Three hand taps (taper, plug, bottoming) with chamfer lengths, and a cross-section of a tapped hole showing tap drill diameter, major diameter and thread depth, labelled', caption: 'Hand taps and tap drill size' },
                {
                  type: 'table',
                  headers: ['Thread size', 'Tap drill', 'Decimal size', 'Comment'],
                  rows: [
                    ['1/4-20 UNC', '#7', '0.201 in', 'Major 0.250 minus 1/20 (0.050) gives 0.200'],
                    ['1/4-28 UNF', '#3', '0.213 in', 'Major 0.250 minus 1/28 (0.036) gives 0.214'],
                    ['5/16-18 UNC', 'F', '0.257 in', 'Major 0.3125 minus 1/18 (0.0556) gives 0.2569'],
                    ['3/8-16 UNC', '5/16', '0.3125 in', 'Major 0.375 minus 1/16 (0.0625) gives 0.3125'],
                    ['1/2-13 UNC', '27/64', '0.4219 in', 'Major 0.500 minus 1/13 (0.0769) gives 0.4231'],
                    ['M6 x 1', '5.0 mm', '5.0 mm', 'Major 6 minus pitch 1'],
                    ['M8 x 1.25', '6.8 mm', '6.8 mm', 'Major 8 minus pitch 1.25 gives 6.75'],
                    ['M10 x 1.5', '8.5 mm', '8.5 mm', 'Major 10 minus pitch 1.5'],
                    ['M12 x 1.75', '10.2 mm', '10.2 mm', 'Major 12 minus pitch 1.75 gives 10.25']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tap type', 'Chamfer', 'Use'],
                  rows: [
                    ['Taper tap', '8 to 10 threads chamfered', 'Starting threads, hard materials, easy start'],
                    ['Plug tap', '3 to 5 threads chamfered', 'General purpose, through holes and blind holes with room'],
                    ['Bottoming tap', '1 to 2 threads chamfered', 'Cutting threads close to the bottom of a blind hole after a plug tap'],
                    ['Spiral point (gun) tap', 'Angled flutes push chips ahead', 'Through holes; chips go out the far end'],
                    ['Spiral flute tap', 'Flutes pull chips back out', 'Blind holes'],
                    ['Forming (roll) tap', 'No chips, material is displaced', 'Soft, ductile materials; needs a larger drill than a cutting tap']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Drill the tap drill size, chamfer the hole edge, and clean out the chips.',
                    'Choose the tap type and use cutting fluid suited to the material.',
                    'Start the tap square to the surface, checking with a square from two directions.',
                    'Turn the tap forward about a half turn, then back about a quarter turn to break the chips.',
                    'In blind holes, withdraw the tap often, clear chips and stop before bottoming.',
                    'Never force a tap; if turning becomes hard, back off, clear the chips and check alignment.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A broken tap is difficult to remove and can ruin the workpiece. Use the correct tap drill size, ample cutting fluid, and a tap wrench that gives a feel for the resistance. A tap handle that is too large invites over-torque.' },
                { type: 'callout', style: 'exam-tip', text: 'Know the tap drill rule: drill size equals major diameter minus the pitch, where pitch for a unified thread is one divided by threads per inch. For a 3/8-16 thread, the drill is 0.375 minus 0.0625, which is 0.3125 inch or 5/16 inch.' }
              ]
            },
            {
              id: 'ch08-s3',
              title: 'Cutting External Threads with Dies (6.05)',
              content: [
                { type: 'text', text: 'A die cuts an external thread on a rod or bolt. A round split die can be adjusted slightly for fit and is held in a die stock. A hex rethreading die is used to clean up or repair damaged threads. The stock must be chamfered at the end so that the die starts squarely, and the diameter of the rod should be close to the major diameter of the thread, no larger.' },
                // { type: 'image', src: '/course-images/machinist/machinist-29-die-threading.png', alt: 'Round split die in a die stock being turned onto a chamfered steel rod held in a vise, with an adjusting screw and lead chamfer labelled, plus an arrow showing forward turn and back-off turn', caption: 'Cutting external threads with a die' },
                {
                  type: 'list',
                  items: [
                    'Chamfer the end of the rod at about 30 to 45 degrees so the die can start.',
                    'Hold the rod firmly in a vise with soft jaws, keeping the cut close to the jaws.',
                    'Start with the die tapered side (the side with the lead chamfer) against the work.',
                    'Apply cutting fluid and turn the die about a half turn forward, then back a quarter turn to break the chip.',
                    'Check the thread with a nut or a thread gauge and adjust the die for fit if it is adjustable.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Thread problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Torn or rough thread', 'Dull die, no cutting fluid, rod too large', 'Use a sharp die, add fluid, check rod diameter'],
                    ['Thread too tight', 'Die not adjusted, rod oversize', 'Adjust a split die slightly open and re-cut'],
                    ['Thread cut crooked', 'Die started at an angle', 'Re-start square to the rod and check alignment'],
                    ['Thread shallow or incomplete', 'Rod undersize or die worn', 'Check rod diameter and die condition']
                  ]
                },
                { type: 'text', text: 'Pipe threads are tapered so that they seal as they tighten. National pipe taper (NPT) threads taper about 3/4 inch per foot on the diameter (a 1 to 16 taper), so a tapered tap and reamer are used. The tap drill sizes for common pipe taps include 7/16 for 1/4 NPT, 37/64 for 3/8 NPT and 23/32 for 1/2 NPT. A thread sealant such as PTFE tape or paste is used to fill small gaps.' },
                { type: 'callout', style: 'exam-tip', text: 'Do not confuse straight threads and tapered threads. Straight threads (UNC, UNF, metric) hold fasteners together and are tightened until they clamp. Tapered pipe threads (NPT) seal by wedging as they tighten.' }
              ]
            },
            {
              id: 'ch08-s4',
              title: 'Installing Thread Inserts (6.06)',
              content: [
                { type: 'text', text: 'A thread insert repairs a stripped or damaged hole, or strengthens threads in soft materials such as aluminum, magnesium and cast iron. The most common is the wire coil (helical) insert, which is a diamond-section stainless steel wire wound into a spring. Solid inserts, such as key-locking and thin-wall bushings, are used where more strength or a locking action is needed. In all cases, the hole is enlarged and tapped with special tools and the insert is installed with a matching installation tool.' },
                // { type: 'image', src: '/course-images/machinist/machinist-30-thread-insert-install.png', alt: 'Four-step panel: drill oversize hole, tap with insert tap, install insert with installation tool, break off the tang, each step labelled', caption: 'Installing a helical wire thread insert' },
                {
                  type: 'table',
                  headers: ['Insert type', 'Description', 'Typical use'],
                  rows: [
                    ['Wire coil (helical) insert', 'Spring-like coil; tang is broken off after installation', 'Repair of stripped threads and wear resistance in soft metals'],
                    ['Key-locking insert', 'Solid bushing with keys that are driven in to lock it', 'Heavy duty repairs and high vibration'],
                    ['Thin-wall solid insert', 'Solid threaded sleeve, internal and external threads', 'Strong, permanent thread reinforcement'],
                    ['Self-tapping insert', 'Cuts its own thread in the hole', 'Castings and thick plastic or soft metal']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Drill out the damaged thread to the drill size specified for the insert, and clear the chips.',
                    'Tap the hole with the special insert tap and check with the thread gauge for the insert.',
                    'Choose the correct insert length, usually 1 to 3 times the diameter.',
                    'Load the insert on the installation tool and thread it in until it sits about one quarter to one half pitch below the surface.',
                    'Break off the driving tang (if used) with a tang break-off tool, and remove the tang.',
                    'Check the thread with a gauge, then use the original bolt or screw size.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Remove the broken tang from blind holes so that it cannot be caught under a bolt or jam in the hole. Always wear eye protection when breaking the tang, since small pieces can fly.' },
                { type: 'callout', style: 'exam-tip', text: 'The special tap for a coil insert is larger than the bolt it will hold. The insert fills the space and returns the hole to its original thread size. Using an ordinary tap of the original size will not take the insert.' }
              ]
            }
          ]
        }
    ,

        // ============================================================
        // CHAPTER 9 — BROACHING, PRESSING, FORMING AND FINISHING
        // ============================================================
        {
          id: 'ch-09',
          number: 9,
          title: 'Broaching, Pressing, Forming and Finishing',
          subtitle: 'Keyway broaching, press fits, bending and forming, and finishing the workpiece (Sub-tasks 6.07, 6.08, 6.09 and 6.10)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch09-s1',
              title: 'Broaching a Workpiece (6.07)',
              content: [
                { type: 'text', text: 'A broach is a long tool with a row of cutting teeth that increase slightly in height from the front to the back. Each tooth removes a thin layer, so the entire shape is cut in a single pass. At the bench, broaching most often means cutting a keyway or a spline in a bore using an arbor press and a keyway broach set. Broaches may also be used on a machine to cut square, hex or splined holes.' },
                // { type: 'image', src: '/course-images/machinist/machinist-31-broaching-keyway.png', alt: 'Cross-section of an arbor press pushing a keyway broach through a bushing and workpiece with a shim behind the broach, progressive tooth rise visible, labelled', caption: 'Broaching a keyway' },
                {
                  type: 'table',
                  headers: ['Item', 'Purpose', 'Key point'],
                  rows: [
                    ['Keyway broach', 'Cuts a keyway slot in a bore', 'Chosen by the key width'],
                    ['Bushing', 'Guides the broach into the hole', 'Sized to the bore diameter'],
                    ['Shims', 'Raise the broach after each pass to increase cut depth', 'Added as required until the keyway is the specified depth'],
                    ['Arbor press', 'Pushes or pulls the broach through the work', 'Keep the work aligned and supported'],
                    ['Cutting fluid', 'Reduces friction and heat', 'Use a heavy oil or specified fluid and clear chips between passes']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Support the work on the press base so that the hole lines up with the press ram.',
                    'Place the guide bushing in the bore and insert the broach with the teeth pointing in the cutting direction.',
                    'Apply cutting fluid and push the broach through the work with steady pressure.',
                    'Clean the broach and the slot, add a shim behind the broach, and make another pass.',
                    'Repeat until the keyway reaches the required depth, checking with a depth gauge or the mating key.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Broaches are brittle and can shatter if forced. Use steady, smooth pressure, never hammer a broach, and wear a face shield. Keep your hands clear of the broach path and the press ram.' },
                { type: 'callout', style: 'exam-tip', text: 'Remember that a broach is a one-pass cutter. The teeth are staged to get larger so that the final tooth finishes the shape. If a broach binds or the cut is heavy, stop, clean the chips, and add lubricant rather than pushing harder.' }
              ]
            },
            {
              id: 'ch09-s2',
              title: 'Performing Pressing Operations (6.08)',
              content: [
                { type: 'text', text: 'Pressing assembles or removes parts that have an interference fit, such as bearings, bushings, pins and gears pressed onto shafts or into housings. The force needed rises with the amount of interference, the length of engagement and the material. Correct alignment, support and lubrication prevent damage. Pressing is done with an arbor press, a hydraulic press or specialty tools, never with a hammer on bearings.' },
                // { type: 'image', src: '/course-images/machinist/machinist-32-arbor-press.png', alt: 'Arbor press with a bearing being pressed onto a shaft using a sleeve that contacts the inner race, with a support plate beneath, labelled with ram, sleeve, bearing and support', caption: 'Pressing a bearing onto a shaft' },
                {
                  type: 'table',
                  headers: ['Pressing task', 'Correct practice', 'Common error'],
                  rows: [
                    ['Pressing a bearing onto a shaft', 'Apply force to the inner race only', 'Pressing on the outer race damages the balls and races'],
                    ['Pressing a bearing into a housing', 'Apply force to the outer race only', 'Pressing on the inner race damages the bearing'],
                    ['Pressing a bushing', 'Use a pilot and driver with a lead chamfer on the bushing and bore', 'Starting crooked and shaving the bore'],
                    ['Pressing a pin or dowel', 'Align and use a slight lubricant', 'Driving at an angle bends or shears the pin'],
                    ['Removing a part from a shaft', 'Support the part under the hub and press the shaft out', 'Supporting on the shaft end or using a hammer']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Clean the parts and remove burrs and nicks that could cause scoring.',
                    'Check the dimensions and the fit: the shaft should be larger than the bore by the specified interference.',
                    'Lubricate the mating surfaces lightly with oil or assembly lubricant.',
                    'Align the parts and start them straight, supporting the work properly under the press.',
                    'Press slowly and steadily until the part seats against the shoulder, then stop; do not overload the press.',
                    'Check seating, squareness and that the part turns freely where required.'
                  ]
                },
                { type: 'text', text: 'Thermal methods can help with tight fits. Heating the outer part (a bearing, gear or hub) in an oven or induction heater makes it grow so that it slides on easily, and chilling the inner part makes it shrink. Heat bearings only to the temperature specified by the manufacturer, commonly no more than about 120 degrees Celsius (250 degrees Fahrenheit), and never use an open flame.' },
                { type: 'callout', style: 'warning', text: 'Pressing stores energy and parts can shoot out under load. Use guards, keep your face and hands out of the line of force, do not exceed the rated capacity of the press, and wear a face shield. Hot parts must be handled with proper gloves or tongs.' },
                { type: 'callout', style: 'exam-tip', text: 'The rule for bearings is the key exam fact: press on the race that has the interference fit. Pressing on the inner race when the bearing goes on a shaft and on the outer race when it goes into a housing keeps the load off the balls.' }
              ]
            },
            {
              id: 'ch09-s3',
              title: 'Forming a Workpiece (6.09)',
              content: [
                { type: 'text', text: 'Forming changes the shape of a workpiece without removing material. At the bench, this usually means bending bar, sheet, strip or tube using a vise, a bending brake, a press or a bending fixture. When metal is bent, the outside stretches and the inside compresses. The neutral axis, which neither stretches nor compresses, lies part way through the thickness, and this is used to calculate the length of material needed for a bend.' },
                // { type: 'image', src: '/course-images/machinist/machinist-33-sheet-bending.png', alt: 'Press brake bending a sheet metal strip, with a diagram showing bend radius, bend allowance, neutral axis and springback, labelled', caption: 'Forming and bending sheet metal' },
                { type: 'text', text: 'Bend allowance is the length of the neutral axis through the bend. It is calculated as the bend angle in degrees times pi divided by 180, times the sum of the inside radius and the K-factor times the thickness. The K-factor is typically between 0.33 and 0.5 depending on the material and the radius, with 0.4 a common value for general work. The flat length of a part equals the sum of the straight legs plus the bend allowance for each bend.' },
                {
                  type: 'table',
                  headers: ['Bending term', 'Meaning', 'Practical point'],
                  rows: [
                    ['Inside radius', 'Radius on the inside of the bend', 'Too small a radius can crack the outside, especially in hard or thick material'],
                    ['Neutral axis', 'Layer that does not change length', 'Moves toward the inside as the bend gets tighter'],
                    ['Bend allowance', 'Neutral axis length in the bend', 'Add to the straight legs to find the flat length'],
                    ['Springback', 'Partial return of the metal after bending', 'Overbend slightly; harder materials spring back more'],
                    ['Grain direction', 'Direction of rolling in sheet', 'Bend across the grain where possible to prevent cracking']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Calculate the developed (flat) length and lay out the bend lines on the stock.',
                    'Support the work in a vise or die so that the bend line is exactly where the bend is to be made.',
                    'Anneal hard or brittle material if needed and form with steady pressure.',
                    'Check the angle with a protractor or template and correct for springback.',
                    'Avoid scratching the surface and do not bend repeatedly at the same line.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Worked example: a 90 degree bend with a 6 mm inside radius in 3 mm material and a K-factor of 0.4 has a bend allowance of 90 times 3.1416 divided by 180 times (6 plus 0.4 times 3), which is 1.5708 times 7.2, or 11.31 mm. Use pi as 3.1416, the value provided on the exam.' }
              ]
            },
            {
              id: 'ch09-s4',
              title: 'Finishing the Workpiece (6.10)',
              content: [
                { type: 'text', text: 'Finishing is the last stage of benchwork and gives the part the surface condition required by the drawing. It includes removing burrs, smoothing machine marks, polishing, applying a coating or protective film and marking. Surface finish is specified by roughness average (Ra) in micrometres or microinches, and a finishing method is chosen to reach that value without changing size or shape.' },
                // { type: 'image', src: '/course-images/machinist/machinist-34-surface-finishing.png', alt: 'Four small panels: abrasive cloth polishing a shaft, hand stoning, lapping plate, burnishing roller, plus a surface roughness scale from rough to mirror, labelled', caption: 'Surface finishing methods' },
                {
                  type: 'table',
                  headers: ['Finishing method', 'Result', 'Notes'],
                  rows: [
                    ['Draw filing', 'Smooth flat surface and straight grain', 'Use a single cut file and light pressure'],
                    ['Abrasive cloth and emery paper', 'Smoother finish, polished look', 'Move from coarser to finer grits and clean between grades'],
                    ['Stoning and lapping', 'Very smooth and flat or round surfaces', 'Use a fine stone or lapping compound; keep the surface flat'],
                    ['Polishing with compound', 'Mirror-like finish', 'Remove the previous scratches before moving to a finer grade'],
                    ['Bluing or black oxide', 'Protective colour and corrosion resistance', 'Clean and oil the part afterward'],
                    ['Oil or rust preventive', 'Short-term protection', 'Apply to bare steel after cleaning'],
                    ['Plating and anodizing', 'Corrosion resistance and wear resistance', 'Normally done by an outside process; allow for coating thickness in fits']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Abrasive dust and polishing compounds can be hazardous. Wear eye protection and a dust mask where needed, and never hold abrasive cloth wrapped around your fingers on a rotating part.' },
                { type: 'callout', style: 'exam-tip', text: 'Do not remove critical dimensions during finishing. If the drawing gives a tolerance on a surface, polishing or filing should leave the part inside the limits, so measure before and after finishing.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 10 — REFURBISHING COMPONENTS
        // ============================================================
        {
          id: 'ch-10',
          number: 10,
          title: 'Refurbishing Components',
          subtitle: 'Disassembling, analyzing and reassembling machine components (Task B-7)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch10-s1',
              title: 'Disassembling Components (7.01)',
              content: [
                { type: 'text', text: 'Refurbishing restores worn or damaged machinery to working condition. It starts with careful disassembly. The aim is to take the assembly apart without causing more damage, to keep the parts organized, and to learn why the component failed. Before any part is loosened, know how the assembly goes together and record the condition in which it arrived.' },
                // { type: 'image', src: '/course-images/machinist/machinist-35-exploded-view.png', alt: 'Exploded view of a simple gearbox or pump with housing, cover, shaft, gear, bearings, seal and fasteners, numbered in disassembly order, with a magnetic parts tray, labelled', caption: 'Disassembly sequence and exploded view' },
                {
                  type: 'list',
                  items: [
                    'Review the drawings, manuals and work order, and note any special tools required.',
                    'Lock out and isolate the equipment, release stored energy and drain fluids into a container.',
                    'Clean the outside of the component before opening it to keep dirt from entering.',
                    'Photograph or sketch the assembly and mark mating parts so that they go back in the same position and orientation.',
                    'Remove fasteners in the correct sequence, loosening bolts in a cross pattern to avoid distortion.',
                    'Use pullers, presses and bearing separators rather than hammers and pry bars, and never pry on a sealing or machined surface.',
                    'Tag and store parts in order, keeping shims, keys and small parts in labelled containers.',
                    'Record clearances and play (backlash, end float) before they are disturbed.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tool', 'Use', 'Caution'],
                  rows: [
                    ['Gear and bearing puller', 'Draws a gear, bearing or pulley off a shaft', 'Use the correct jaw size and keep the screw centred on the shaft'],
                    ['Bearing separator', 'Supports the inner race to pull a bearing', 'Do not pull a used bearing you plan to reuse by the outer race'],
                    ['Slide hammer', 'Extracts bushings and seals', 'Use a hammer designed for the task'],
                    ['Snap ring pliers', 'Removes retaining rings', 'Wear eye protection because rings can fly off'],
                    ['Penetrating oil', 'Frees seized fasteners', 'Allow time to soak and keep away from flame'],
                    ['Impact wrench', 'Speeds fastener removal', 'Not for final tightening to a torque specification']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Stored energy in springs, hydraulic accumulators, raised loads and pressurized lines can cause serious injury. Release or block the energy before disassembly, and wear eye and face protection when removing spring loaded parts and retaining rings.' }
              ]
            },
            {
              id: 'ch10-s2',
              title: 'Analyzing Components (7.02)',
              content: [
                { type: 'text', text: 'Analysis decides whether each part can be reused, repaired or must be replaced, and finds the cause of the failure so that it does not repeat. Parts are cleaned, inspected visually, and measured against the drawing or the manufacturer limits. A repair is worthwhile only if the cost and risk are lower than a replacement and the part will meet specification afterward.' },
                // { type: 'image', src: '/course-images/machinist/machinist-36-wear-patterns.png', alt: 'Grid of close-up illustrations of component damage: pitted gear tooth, scored shaft, spalled bearing race, fatigue crack, corrosion, each labelled with its name', caption: 'Recognizing wear and failure patterns' },
                {
                  type: 'table',
                  headers: ['Failure mode', 'What it looks like', 'Common cause'],
                  rows: [
                    ['Abrasive wear', 'Scratches, scoring, polished tracks', 'Dirt and chips in lubricant, poor filtration'],
                    ['Adhesive wear (galling or scuffing)', 'Material transfer, torn or smeared surfaces', 'Lack of lubrication, overload, wrong material pair'],
                    ['Fatigue', 'Cracks that start at a stress raiser and spread; beach marks on the break surface', 'Repeated loading, sharp corners, poor surface finish'],
                    ['Spalling and pitting', 'Flaking or pits on bearing and gear surfaces', 'Surface fatigue, overload, contamination'],
                    ['Corrosion', 'Rust, pitting, discolouration', 'Moisture, chemicals, poor protection'],
                    ['Fretting', 'Fine reddish-brown powder at press fits', 'Small relative motion between tight parts'],
                    ['Brinelling', 'Dents in bearing races at ball spacing', 'Shock load or impact while stationary'],
                    ['Overheating', 'Blue or brown discolouration, softened material', 'Lack of lubrication, overload, wrong clearance'],
                    ['Overload fracture', 'Bent or sheared parts', 'Load above the design capacity']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Inspection method', 'Finds', 'Notes'],
                  rows: [
                    ['Visual inspection and magnification', 'Surface wear, cracks, damage', 'Use good light and a magnifier'],
                    ['Dimensional measurement', 'Wear, taper, out of round', 'Compare with drawing limits; measure at several points'],
                    ['Dial indicator runout check', 'Bent shafts, eccentricity', 'Mount between centres or in V-blocks'],
                    ['Dye penetrant inspection', 'Surface cracks in any material', 'Clean, apply dye, remove excess, apply developer'],
                    ['Magnetic particle inspection', 'Surface and near-surface cracks in magnetic steels', 'Not for aluminum or austenitic stainless'],
                    ['Hardness testing', 'Heat treatment condition', 'Compare to specification']
                  ]
                },
                { type: 'text', text: 'The decision to repair, rework or replace depends on how far the part is out of limits. Typical repairs include regrinding a worn shaft journal and fitting an undersize bearing, boring a worn housing and pressing in a bushing, welding and remachining, metal spraying, or installing a thread insert. Components that carry critical loads, show cracks or have lost heat treatment are normally replaced.' },
                { type: 'callout', style: 'exam-tip', text: 'When an analysis question asks for the first step, the answer is usually to clean the part and inspect it visually before measuring. A cracked part is not measured to decide whether to reuse it; it is rejected or repaired by an approved method.' }
              ]
            },
            {
              id: 'ch10-s3',
              title: 'Assembling Components (7.03)',
              content: [
                { type: 'text', text: 'Reassembly follows the reverse of disassembly, but it demands more care. Every part must be clean, undamaged and in the correct position. Fits, clearances, lubrication, torque and sequence all affect how long the component will last. The goal is to return the assembly to the specified condition and record the results.' },
                // { type: 'image', src: '/course-images/machinist/machinist-37-assembly-torque-sequence.png', alt: 'Circular flange with bolts numbered in a star tightening pattern, next to a torque wrench and a bearing being seated with a sleeve, labelled', caption: 'Assembly practice and bolt tightening sequence' },
                {
                  type: 'list',
                  items: [
                    'Clean all parts, remove burrs and nicks, and check them again for size and condition.',
                    'Replace seals, gaskets, O-rings, locking devices and worn fasteners with new ones.',
                    'Lubricate rotating parts, bearings, seals and threads with the specified lubricant before assembly.',
                    'Install parts in the marked positions and in the correct order, using shims and spacers where required.',
                    'Tighten fasteners in the specified pattern, in steps (for example, to 30, 60 and then 100 percent of the specified torque).',
                    'Check clearances, end float and backlash, and rotate the assembly by hand to confirm free turning without binding.',
                    'Test run the component if possible and look for noise, heat or leaks.',
                    'Record the work done, parts replaced and the readings taken.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Assembly point', 'Correct practice', 'Why'],
                  rows: [
                    ['Bolt tightening sequence', 'Work from the centre outward in a cross pattern in stages', 'Avoids warping covers and flanges and gives even gasket loading'],
                    ['Torque wrench use', 'Use the specified value and the specified thread condition (dry or lubricated)', 'Lubrication changes the preload at the same torque'],
                    ['Bearing installation', 'Press the correct race and keep bearings clean until installation', 'Prevents damage and contamination'],
                    ['Seal installation', 'Use a seal driver, lubricate the lip, protect the lip from keyways and sharp edges', 'A cut lip leaks'],
                    ['Shimming', 'Use shims to set end float or alignment and record the thickness used', 'Sets running clearance and preload'],
                    ['Gear mesh', 'Check backlash and the contact pattern', 'Poor mesh causes noise and rapid wear'],
                    ['Threaded fasteners', 'Use thread locker or locking devices where specified', 'Prevents loosening from vibration']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never reuse locking devices that have been bent or lost their grip, such as locknuts, cotter pins, tab washers and some self-locking bolts. Fasteners that are stretched beyond their yield point must be replaced. A reused part that fails can cause injury or machine damage.' },
                { type: 'callout', style: 'exam-tip', text: 'Questions about assembly tend to ask which action prevents damage. Typical answers are cleaning first, lubricating, using the correct tool and force, tightening in sequence and to the specified torque, and checking free rotation before putting the equipment back in service.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-3',
      number: 3,
      title: 'Machines Using Power Saws (MWA C)',
      description: 'Selecting and setting up power saws, choosing and installing blades, setting speeds and feeds, securing the workpiece, and operating saws for straight, angle and irregular cuts.',
      weight: '8 questions (5.9% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 11 — SELECTING POWER SAWS AND SAW BLADES
        // ============================================================
        {
          id: 'ch-11',
          number: 11,
          title: 'Selecting Power Saws, Saw Blades and Installing Blades',
          subtitle: 'Saw types, blade selection and blade installation (Sub-tasks 8.01, 8.02 and 8.03)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch11-s1',
              title: 'Selecting Power Saw Types (8.01)',
              content: [
                { type: 'text', text: 'Power saws cut stock to length, cut off sections and rough out shapes before further machining. A saw is a machine that cuts material using a multi-tooth blade. The right saw depends on the size and shape of the stock, the material, the accuracy and finish needed, and the number of parts. Choosing the right saw saves time and material, and reduces the amount of finish machining needed afterward.' },
                // { type: 'image', src: '/course-images/machinist/machinist-38-power-saw-types.png', alt: 'Four-panel illustration of a vertical band saw, horizontal band saw, cold saw and abrasive cut-off saw, each labelled and showing blade type', caption: 'Types of power saws' },
                {
                  type: 'table',
                  headers: ['Saw type', 'How it cuts', 'Best used for', 'Limits'],
                  rows: [
                    ['Horizontal band saw', 'Continuous band blade moves past the work; the head lowers into it', 'General cut-off of bar, tube and structural shapes, straight and angled cuts', 'Cut surface is rougher than a cold saw; blade can wander on thick work'],
                    ['Vertical band saw (contour saw)', 'Continuous band blade runs vertically through a table', 'Cutting curves, irregular shapes and internal profiles', 'Not intended for long straight cut-off of large sections'],
                    ['Cold saw (circular saw)', 'Slow-turning circular blade with a flood of coolant', 'Accurate square cuts, good finish, production cutting of bar and tube', 'Blades are costly; usually straight or mitre cuts only'],
                    ['Abrasive cut-off saw', 'Thin abrasive wheel grinds through the material', 'Hard materials, tool steels, hardened sections, thin tube', 'Sparks and heat; burrs and heat effect on the cut edge'],
                    ['Power hacksaw (reciprocating)', 'Straight blade cuts on the forward stroke only', 'Simple cut-off of bar and pipe where speed is not critical', 'Slow; mostly replaced by band saws'],
                    ['Portable band saw', 'Hand-held band blade', 'Cutting in place or large work that cannot be moved', 'Less accurate; work must be clamped']
                  ]
                },
                { type: 'keyTerm', term: 'Kerf', definition: 'The width of the slot that a saw blade removes. Kerf must be allowed for when stock is cut to length, since the material that becomes the kerf is lost.' },
                { type: 'callout', style: 'exam-tip', text: 'A quick way to choose a saw: a vertical band saw for shapes and curves, a horizontal band saw for general cut-off, a cold saw for accurate production cutting, and an abrasive saw for very hard material. Questions usually give the job and ask for the saw.' }
              ]
            },
            {
              id: 'ch11-s2',
              title: 'Selecting Saw Blades (8.02)',
              content: [
                { type: 'text', text: 'A blade is chosen for its material, tooth form, pitch (teeth per inch), set, width and thickness. The blade must suit the workpiece material and the size of the cut. A blade that is too coarse strips teeth on thin sections, and a blade that is too fine clogs with chips and cuts slowly on solid material.' },
                // { type: 'image', src: '/course-images/machinist/machinist-39-saw-blade-anatomy.png', alt: 'Enlarged band saw blade segment showing tooth, gullet, set, pitch and kerf, plus tooth forms (raker, wavy, straight) and variable pitch, labelled', caption: 'Saw blade anatomy and tooth forms' },
                {
                  type: 'table',
                  headers: ['Blade feature', 'Choices', 'Selection guide'],
                  rows: [
                    ['Blade material', 'Carbon steel, bi-metal (HSS teeth welded to a flexible backing), carbide-tipped', 'Bi-metal is the common choice for general machining; carbide for hard alloys and long production runs; carbon steel for soft materials and low cost'],
                    ['Tooth form', 'Regular (raker), skip, hook', 'Regular for general work and steel; skip and hook for soft, thick materials such as aluminum, plastics and wood to give chip room'],
                    ['Tooth pitch (TPI)', 'Coarse to fine, or variable pitch', 'At least 3 teeth in the cut at all times; use fewer teeth per inch for thick sections and more for thin sections'],
                    ['Set', 'Raker set (straight, left, right), wavy set', 'Raker set for general work and solid stock; wavy set for thin sections and tubing'],
                    ['Blade width and thickness', 'Narrow to wide', 'Wider blades cut straighter on large sections; narrower blades are needed for curves'],
                    ['Variable pitch', 'Teeth spaced unevenly', 'Reduces noise and vibration, and works across a range of section sizes']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Workpiece', 'Suggested pitch', 'Why'],
                  rows: [
                    ['Solid bar, large section (over about 100 mm or 4 in)', 'Coarse (about 2 to 3 TPI)', 'Needs chip space in a long cut'],
                    ['Medium solid bar and structural shapes', 'Medium (about 4 to 6 TPI) or variable', 'Balance of speed and finish'],
                    ['Thin wall tubing, angle, sheet', 'Fine (about 10 to 14 TPI or more)', 'Keep at least three teeth in contact to prevent stripping'],
                    ['Aluminum and soft metals', 'Coarse with skip or hook teeth', 'Chips are stringy and need room']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The rule of thumb for any saw blade is at least three teeth in contact with the work at all times. A thin section needs a finer pitch, and a thick section needs a coarser pitch. If teeth are stripped from the blade on tubing, the pitch was too coarse.' }
              ]
            },
            {
              id: 'ch11-s3',
              title: 'Installing Saw Blades (8.03)',
              content: [
                { type: 'text', text: 'A correctly installed blade is tensioned properly, tracks on the wheels, and runs in properly set guides. An incorrect installation causes poor cuts, early blade wear and sometimes a broken blade. Blade changes require the saw to be stopped, locked out and the guards opened.' },
                // { type: 'image', src: '/course-images/machinist/machinist-40-band-saw-blade-change.png', alt: 'Band saw with wheels, blade guides, blade tension handle and tracking adjustment shown, blade being threaded through guides with teeth pointing toward the cut, labelled', caption: 'Installing a band saw blade' },
                {
                  type: 'list',
                  items: [
                    'Stop the saw, isolate and lock out the power, and wait for all movement to stop.',
                    'Open or remove the wheel guards and release the blade tension.',
                    'Remove the old blade carefully; handle blades with care and wear cut-resistant gloves while the machine is stopped.',
                    'Check the new blade for the correct length, width and tooth form, and for damage such as cracks or a poor weld.',
                    'Install the blade with the teeth pointing in the direction of cutting travel, and seat it against the wheel flanges and between the guides.',
                    'Set the blade tension according to the saw manufacturer, using the tension gauge or scale.',
                    'Adjust the guides so that they are close to the work and the blade is supported, and adjust the back-up bearings.',
                    'Replace the guards, remove the lock-out, and run the blade without a load to check tracking.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A band blade stores a lot of energy and can break and whip out of the saw. Keep all guards in place while the saw is running and never stand in line with the blade. Wear safety glasses, and cut-resistant gloves only when handling a stopped blade.' },
                { type: 'text', text: 'A new bi-metal or carbide blade should be broken in. Run a new blade at about half the normal feed rate for the first few cuts (typically the first 50 to 100 square inches of cutting) so that the fine edge of the teeth does not chip. Skipping the break-in is a common cause of early blade failure.' },
                { type: 'callout', style: 'exam-tip', text: 'If the blade tracks off the wheel or the cut wanders, check three things in order: blade tension, guide setting and worn or damaged guides, then feed pressure.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 12 — SPEEDS, FEEDS, ADJUSTMENTS AND WORKPIECE SETUP
        // ============================================================
        {
          id: 'ch-12',
          number: 12,
          title: 'Speeds, Feeds, Adjustments and Workpiece Setup on Power Saws',
          subtitle: 'Setting speed and feed, adjusting the saw and securing the work (Sub-tasks 8.04, 8.05 and 8.06)',
          isFree: false,
          estimatedMinutes: 40,

          sections: [
            {
              id: 'ch12-s1',
              title: 'Selecting Power Saw Speeds and Feeds (8.04)',
              content: [
                { type: 'text', text: 'Blade speed is how fast the teeth move through the material, measured in surface feet per minute (SFPM) or metres per minute. Feed is how fast the blade advances into the work, controlled by the feed rate or the weight on the head. Speed and feed must be balanced: too much speed with too little feed rubs and work hardens the material, and too much feed with too little speed overloads the teeth and wanders the cut.' },
                // { type: 'image', src: '/course-images/machinist/machinist-41-saw-speed-feed.png', alt: 'Chart graphic of blade speed versus material (aluminum high, mild steel medium, stainless low), and a diagram showing at least three teeth in contact with the workpiece, labelled', caption: 'Speed and feed selection for sawing' },
                { type: 'text', text: 'Band speed is the blade travel in feet per minute. It is calculated as pi times the wheel diameter in inches times the wheel speed in revolutions per minute, divided by 12. For example, a 14 inch wheel turning at 90 revolutions per minute gives 3.1416 times 14 times 90 divided by 12, which is about 330 feet per minute.' },
                {
                  type: 'table',
                  headers: ['Material', 'Approximate band speed (SFPM) with a bi-metal blade', 'Notes'],
                  rows: [
                    ['Low carbon steel', '200 to 300', 'Good machinability; moderate feed'],
                    ['Alloy steel', '150 to 250', 'Slower speed, steady feed'],
                    ['Tool steel', '60 to 120', 'Slow speed, plenty of coolant'],
                    ['Stainless steel', '60 to 150', 'Work hardens; keep a positive feed and never let the blade rub'],
                    ['Cast iron', '100 to 200', 'Usually cut dry or with light coolant'],
                    ['Brass and bronze', '200 to 400', 'Fast, light feed'],
                    ['Aluminum', '600 to 1500', 'Fast speed, coarse blade and plenty of lubricant']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'These speeds are typical trade practice values, and the actual values come from the saw or blade maker chart. The pattern is what matters for the exam: harder and tougher materials need slower speeds, and soft non-ferrous materials need faster speeds.' },
                {
                  type: 'table',
                  headers: ['What the chips show', 'Meaning', 'Correction'],
                  rows: [
                    ['Thin, light, silvery curled chips', 'Correct speed and feed', 'No change'],
                    ['Fine powder or dust', 'Feed too light or blade dull', 'Increase feed or replace the blade'],
                    ['Thick heavy chips or blue chips', 'Feed too heavy or speed too high', 'Reduce speed and feed, check coolant'],
                    ['Burnt, blue or discoloured chips', 'Overheating', 'Lower speed, add coolant, check blade condition']
                  ]
                },
                { type: 'text', text: 'Coolant lowers blade temperature, lubricates the cut and flushes chips. Flood coolant is common on band saws and essential on cold saws. Use the type and mix recommended for the material, and aim the flow at the cut. Some materials, such as cast iron, are cut dry.' }
              ]
            },
            {
              id: 'ch12-s2',
              title: 'Making Power Saw Adjustments (8.05)',
              content: [
                { type: 'text', text: 'Adjustments set the saw for the work and keep the cut accurate. Most can be made quickly on the saw, but they must be made with the machine stopped. A saw that is out of adjustment gives crooked cuts, tapered cuts, short blade life and an unsafe machine.' },
                // { type: 'image', src: '/course-images/machinist/machinist-42-saw-adjustments.png', alt: 'Close-up of a band saw blade guide assembly with guide spacing, back-up roller, blade tension gauge and wheel tracking adjustment, labelled', caption: 'Band saw adjustments' },
                {
                  type: 'table',
                  headers: ['Adjustment', 'What it controls', 'Notes'],
                  rows: [
                    ['Blade speed (pulley or variable drive)', 'Surface speed of the blade', 'Change speed only as recommended and with the saw stopped on step pulleys'],
                    ['Feed rate or down feed control', 'How fast the head lowers into the cut', 'Use hydraulic feed control for steady results'],
                    ['Blade tension', 'Stiffness of the blade between the wheels', 'Too little causes wandering, too much shortens blade and bearing life'],
                    ['Blade guides', 'Support and alignment of the blade at the cut', 'Set as close to the work as possible; worn guides cause crooked cuts'],
                    ['Blade tracking', 'Position of the blade on the wheels', 'Adjust the wheel tilt until the blade runs with the back against the flange'],
                    ['Back-up bearings', 'Support behind the blade against feed pressure', 'Adjust a hair clearance from the blade back when not cutting'],
                    ['Vise and mitre angle', 'Angle of the cut', 'Check with a protractor or test cut'],
                    ['Length stop', 'Repeat length of cut parts', 'Lock the stop and check the first cut'],
                    ['Coolant flow and chip brush', 'Cooling and chip clearance', 'Keep the brush against the blade so that chips are cleared']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cutting problem', 'Possible cause', 'Check or correction'],
                  rows: [
                    ['Cut is crooked or out of square', 'Blade dull, guides worn or set wide, vise not square, feed too heavy', 'Replace the blade, adjust guides, square the vise, reduce feed'],
                    ['Blade breaks early', 'Too much tension, feed too heavy, work loose, blade rubbing in a kerf', 'Check tension, clamp the work, reduce feed'],
                    ['Teeth strip off', 'Pitch too coarse for thin section, or work moves in the vise', 'Use a finer pitch and clamp the work'],
                    ['Blade wears fast on one side', 'Guides worn or too tight', 'Re-set or replace the guides'],
                    ['Rough finish', 'Blade dull, wrong pitch, vibration', 'Replace the blade, adjust speed, support the work'],
                    ['Blade stalls in the cut', 'Feed too heavy or blade dull', 'Reduce feed and check the blade']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never adjust guides, tension or the vise while the blade is moving. Stop the saw and wait until it has come to rest before making any adjustment or clearing a jam.' }
              ]
            },
            {
              id: 'ch12-s3',
              title: 'Setting Up the Workpiece on the Power Saw (8.06)',
              content: [
                { type: 'text', text: 'The workpiece must be held rigidly and supported on both sides of the cut. A loose part can shift, pinch the blade, strip teeth or be thrown. Setup includes allowing for the blade kerf and for the material that will be removed later when the part is faced or finished to size.' },
                // { type: 'image', src: '/course-images/machinist/machinist-43-saw-workpiece-setup.png', alt: 'Horizontal band saw with round bar clamped in a vise, a length stop, outboard support stand and blade descending, labelled', caption: 'Setting up the workpiece on a horizontal band saw' },
                {
                  type: 'list',
                  items: [
                    'Check the layout or length and determine the allowance for kerf and for finishing operations that follow.',
                    'Support long or heavy stock on roller stands or a stock support so that the weight does not fall on the vise or the blade.',
                    'Place the work in the vise with the cut line square to the blade and the stock firmly against the jaw, and set the mitre angle when needed.',
                    'Use a length stop for repeat lengths and for cutting several pieces the same size.',
                    'For bundle cutting, bind or clamp the pieces so that they cannot shift against each other.',
                    'Clamp the work tightly, and give extra support for round and thin-wall stock so that it does not roll or crush.',
                    'Check that the saw is clear of obstructions, start the blade, and begin the cut with light feed until a groove is established.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Workpiece', 'Setup point'],
                  rows: [
                    ['Round bar', 'Clamp firmly so that it cannot roll; use a shaped vise jaw if available'],
                    ['Thin-wall tube', 'Do not over-clamp; use a fine pitch blade and a slow feed'],
                    ['Angle iron and channel', 'Position so that the blade starts through the thinnest section and keeps at least three teeth in the cut; use a fine or variable pitch blade to prevent stripped teeth'],
                    ['Bundled bar or tube', 'Bind tightly and place square in the vise'],
                    ['Large or heavy stock', 'Support with roller stands and keep the centre of mass over the supports']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never hold small parts by hand against a saw and never lean over the blade. Stock that sticks out beyond the machine can strike people, so mark it or barricade it. If the cut-off piece can fall into the path of the blade, support it.' },
                { type: 'callout', style: 'exam-tip', text: 'A typical stock allowance is a few millimetres (about 1/8 inch) on each end for facing, in addition to the kerf. If a part is to be machined to 100 mm, saw it at about 105 to 106 mm, depending on the facing allowance specified.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 13 — OPERATING POWER SAWS
        // ============================================================
        {
          id: 'ch-13',
          number: 13,
          title: 'Operating Power Saws',
          subtitle: 'Straight and angle cuts, irregular shapes and safe saw operation (Sub-tasks 9.01 and 9.02)',
          isFree: false,
          estimatedMinutes: 35,

          sections: [
            {
              id: 'ch13-s1',
              title: 'Sawing Straight and Angle Cuts (9.01)',
              content: [
                { type: 'text', text: 'Straight and angle cuts are the most common saw operations. A good cut is square or at the correct angle, on the correct line, with a finish that needs only light machining. Accuracy comes from a good setup, a sharp blade of the right pitch, steady feed and correct speed.' },
                // { type: 'image', src: '/course-images/machinist/machinist-44-angle-cuts.png', alt: 'Top view of a horizontal band saw head swivelled to a mitre angle cutting flat bar, plus a vertical band saw following a scribed line, labelled', caption: 'Straight and angle cuts' },
                {
                  type: 'list',
                  items: [
                    'Confirm the blade, speed, feed and coolant settings for the material and size.',
                    'Check the length stop or layout line, and mark the cut location.',
                    'Start the saw and let the blade reach full speed before it contacts the work.',
                    'Lower the head slowly until the blade touches, then apply the set feed; do not drop the saw onto the work.',
                    'Watch the chips and the sound and listen for any change that signals a dull blade or too much feed.',
                    'Near the end of the cut, reduce the feed so that the offcut does not break away and pinch the blade.',
                    'Raise the head, stop the blade, and then remove the cut piece.',
                    'Check the first cut for length and squareness before running the rest of the pieces.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cut type', 'How it is made', 'Check'],
                  rows: [
                    ['Square cut', 'Vise square to the blade and work square in the vise', 'Check with a square against the cut face'],
                    ['Mitre (angle) cut', 'Rotate the vise or head to the required angle', 'Check the angle with a protractor and test cut a scrap'],
                    ['Repeat length cuts', 'Set a length stop and clamp each piece against it', 'Measure the first piece and check every few pieces'],
                    ['Cutting tube and pipe', 'Use a fine pitch blade and gentle clamping', 'Check that the cut is square and that the wall has not been crushed'],
                    ['Cutting structural shapes', 'Position the shape so that the blade cuts through the smallest section at the start', 'Bundle or support carefully']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The first cut is always checked. If the first part is off-square or the wrong length, the setup is corrected before the rest of the material is cut. This is the same first-piece rule used on every machine in the shop.' },
                { type: 'callout', style: 'warning', text: 'Never remove chips with your hands and never reach into the cutting area while the blade is running. Use a brush or a hook after the blade has stopped. Do not force a cut; forcing can break the blade or throw the workpiece.' }
              ]
            },
            {
              id: 'ch13-s2',
              title: 'Cutting Irregular Shapes (9.02)',
              content: [
                { type: 'text', text: 'Irregular shapes, curves and internal cut-outs are cut on a vertical band saw (a contour saw). The operator guides the work into the blade by hand, following a scribed layout line, while the blade runs vertically through a flat table. The blade width limits how tight a curve can be cut: a narrow blade turns tighter than a wide blade.' },
                // { type: 'image', src: '/course-images/machinist/machinist-45-contour-sawing.png', alt: 'Vertical band saw cutting a curved profile in plate, showing relief cuts and a radius chart for blade width versus minimum radius, labelled', caption: 'Cutting irregular shapes with a band saw' },
                {
                  type: 'list',
                  items: [
                    'Scribe the shape on the work and leave a small allowance outside the line for finish machining.',
                    'Choose a narrow enough blade for the smallest radius, with a pitch that keeps at least three teeth in the work.',
                    'Set the upper guide just above the work so that the blade is supported as much as possible.',
                    'Feed the work steadily, turning it gently so that the blade follows the line; do not twist the blade by forcing a sharp turn.',
                    'For tight corners, make relief cuts, or cut away the waste in sections and back out the blade rather than twisting it.',
                    'For an internal cut-out, drill a starting hole, cut the blade, thread it through the hole and re-weld it if the saw has a blade welder; otherwise cut in from the edge.',
                    'Keep your fingers clear of the blade path by using a push stick or holding blocks on small parts.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Situation', 'Technique', 'Reason'],
                  rows: [
                    ['Tight inside curve', 'Make short relief cuts into the waste', 'Prevents the blade twisting in the kerf'],
                    ['Cut with a sharp corner', 'Cut up to the corner, back out, then re-enter from another direction', 'A narrow blade cannot turn a sharp corner in a single pass'],
                    ['Thick material', 'Use a coarser blade and slower feed', 'Gives chip room and prevents overheating'],
                    ['Thin sheet', 'Use a fine blade and backing support, and take light feed', 'Prevents tearing and teeth stripping'],
                    ['Hard materials', 'Slow the speed and use lubricant', 'Avoids overheating the blade']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'On a vertical band saw, keep your fingers well clear of the blade path, and always use a push stick or holding block for small pieces. Never back the work out of a long cut while the blade is moving, since the blade can be pulled off the wheels.' },
                { type: 'callout', style: 'exam-tip', text: 'A narrower blade cuts a tighter radius but wanders more on a straight cut. A wider blade cuts straighter but cannot follow a small radius. If a question asks which blade to use for a small curve, choose the narrowest blade that has enough strength for the job.' }
              ]
            },
            {
              id: 'ch13-s3',
              title: 'Safe Operation and Finishing the Cut',
              content: [
                { type: 'text', text: 'Power saws are involved in cuts, struck-by and entanglement injuries. Most can be avoided with a stable setup, correct guards, and good habits. After the cut, parts are deburred, since a saw leaves sharp burrs and hot edges.' },
                // { type: 'image', src: '/course-images/machinist/machinist-46-band-saw-safety.png', alt: 'Vertical band saw with guard set just above the workpiece, hands kept clear of the blade line, a push stick, and a danger zone marked in red, labelled', caption: 'Safe band saw operation' },
                {
                  type: 'table',
                  headers: ['Hazard', 'Typical cause', 'Control'],
                  rows: [
                    ['Blade contact', 'Reaching into the blade area, removing chips by hand', 'Guards in place, stop before clearing, use a brush'],
                    ['Blade break', 'Over-tension, bad weld, jammed work, wrong feed', 'Inspect blades, check tension and keep guards closed'],
                    ['Flying chips and sparks', 'Abrasive saws, dry cutting, coolant spray', 'Face shield and safety glasses, shields in place'],
                    ['Struck by workpiece', 'Work not clamped or supported, long stock', 'Clamp, support and mark long stock'],
                    ['Noise', 'Cutting solid stock, abrasive saws', 'Hearing protection'],
                    ['Hot burrs and chips', 'Fresh cut edges and chips', 'Let parts cool and deburr before handling'],
                    ['Coolant exposure and slips', 'Splashing coolant on skin and floor', 'Clean spills, use guards, wash skin']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'For an abrasive cut-off saw, use only wheels rated for the speed of the machine and the material being cut. Inspect the wheel for cracks before use, never use a cracked wheel, never cut with the side of the wheel, and always keep the wheel guard in place.' },
                { type: 'text', text: 'After the saw cut, check the length and squareness, deburr the cut ends, identify the material if it is traceable, and clean the saw, removing chips from the table, the coolant tank and the chip brush area. Leave the saw stopped, with the head down or in the safe position specified by the maker.' },
                { type: 'callout', style: 'exam-tip', text: 'A short end-of-job routine appears often on the exam: stop the blade, remove and check the part, deburr, clean the chips and leave the machine safe. The safe action is always to stop the machine before clearing or cleaning.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-4',
      number: 4,
      title: 'Machines Using Drill Presses (MWA D)',
      description: 'Selecting and planning drill press operations, calculating speeds and feeds, setting up work holding and tooling, and drilling, countersinking, counterboring, tapping and finishing holes.',
      weight: '9 questions (6.7% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 14 — SELECTING, PLANNING AND SPEEDS AND FEEDS
        // ============================================================
        {
          id: 'ch-14',
          number: 14,
          title: 'Drill Press Types, Operation Planning, Speeds and Feeds',
          subtitle: 'Selecting the drill press, planning the operation and calculating speeds and feeds (Sub-tasks 10.01, 10.02 and 10.03)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch14-s1',
              title: 'Selecting Drill Press Types (10.01)',
              content: [
                { type: 'text', text: 'A drill press is a machine used to produce holes in workpieces. Reaming, tapping, spot facing and countersinking can also be performed on drill presses. The tool rotates and is fed straight into the stationary workpiece, which is held on the table. The machine is chosen by the size of the work, the size of the hole, the accuracy needed and the number of holes.' },
                // { type: 'image', src: '/course-images/machinist/machinist-47-drill-press-types.png', alt: 'Line-up of a bench drill press, floor drill press, radial arm drill and gang drill, each labelled with its main feature', caption: 'Types of drill presses' },
                {
                  type: 'table',
                  headers: ['Drill press type', 'Description', 'Typical use'],
                  rows: [
                    ['Bench drill press', 'Small machine mounted on a bench; belt-driven speed changes', 'Light work and small holes, toolroom and bench work'],
                    ['Floor (pedestal) drill press', 'Larger machine standing on the floor, with more power and a bigger table', 'General shop drilling, larger holes and larger workpieces'],
                    ['Sensitive drill press', 'Light machine with a hand-fed spindle that gives the operator a feel for the cut', 'Small drills where the drill can break easily'],
                    ['Radial arm drill press', 'The head moves along an arm that swings around a column', 'Large or heavy work that cannot be moved easily; many holes in one setup'],
                    ['Gang and multiple spindle drill', 'Several spindles in a row or a group, each with a different tool', 'Production runs with several operations'],
                    ['Magnetic base drill', 'Portable drill that clamps by magnet to steel', 'Drilling large structures that cannot be brought to a machine'],
                    ['CNC drilling machine or machining centre', 'Programmed positioning and feeds', 'Production and complex hole patterns']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Main part', 'Function'],
                  rows: [
                    ['Base and column', 'Support the machine and keep the table square to the spindle'],
                    ['Table', 'Holds the workpiece or vise; it raises, lowers and swings on the column; many have T-slots and a centre hole'],
                    ['Head and motor', 'Contain the motor and the speed change mechanism (step pulleys or a variable-speed drive)'],
                    ['Spindle and quill', 'The spindle turns the tool; the quill moves it up and down by the feed handle'],
                    ['Depth stop', 'Limits the quill travel to drill to a set depth'],
                    ['Chuck or taper socket', 'Holds the tool; a Jacobs chuck mounts on a taper, and larger tools use a Morse taper shank'],
                    ['Feed handle', 'Hand feed of the quill, or a power feed lever on larger machines']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'A good way to choose the machine is by work size and hole size. Small holes and light work belong on a bench or sensitive drill press, heavy work that is awkward to move belongs under a radial arm drill, and many different operations in a production run suit a gang or CNC machine.' }
              ]
            },
            {
              id: 'ch14-s2',
              title: 'Planning the Drilling Operation (10.02)',
              content: [
                { type: 'text', text: 'Planning decides the sequence of operations, the tools needed, how the work will be held, and how the hole will be checked. A good plan reduces setup time, avoids scrapped parts and leads to a safe operation. Read the drawing for the hole size, tolerance, depth, location, surface finish and any chamfer, thread or counterbore.' },
                // { type: 'image', src: '/course-images/machinist/machinist-48-drilling-sequence.png', alt: 'Cross-section sequence: centre drill, pilot drill, then final size drill for a large hole, with depth stop and workpiece clamped, labelled', caption: 'Planning a drilling operation' },
                {
                  type: 'list',
                  items: [
                    'Identify the hole requirements: size, tolerance, depth, finish, position and whether it is through or blind.',
                    'Decide on the process: drill only, drill and ream, drill and tap, drill and counterbore, and so on.',
                    'Choose the drill type and size, taking account of any later operation (tap drill size, or reaming allowance).',
                    'Decide on pilot holes for large drills; spot or centre drill first for accurate location.',
                    'Choose the work holding and the supports, and plan for backing material under the hole to protect the table.',
                    'Calculate the speed and feed for each tool and select coolant.',
                    'Plan the inspection: gauge pins, plug gauge, calliper or other tools to check hole size, depth and position.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Hole requirement', 'Planned operations', 'Comment'],
                  rows: [
                    ['Rough clearance hole', 'Spot drill, drill', 'Size to the nearest drill; tolerance is loose'],
                    ['Hole with a close tolerance (for example H7)', 'Spot drill, drill slightly undersize, ream', 'Drilling alone does not hold close size or finish'],
                    ['Tapped hole', 'Spot drill, drill the tap drill size, chamfer, tap', 'Use the correct tap drill size and chamfer the hole edge'],
                    ['Hole for a socket head cap screw', 'Spot drill, drill, counterbore', 'Counterbore diameter and depth come from the screw size'],
                    ['Hole for a flat head screw', 'Spot drill, drill, countersink', 'Match the countersink angle to the screw'],
                    ['Large hole (above about 12 mm or 1/2 in)', 'Spot drill, pilot hole, drill to size', 'Pilot hole about the size of the web of the large drill reduces thrust'],
                    ['Deep hole (depth more than about 3 to 4 times diameter)', 'Spot drill, drill with pecking and coolant', 'Retract often to clear chips']
                  ]
                },
                { type: 'text', text: 'For blind holes, remember that the drill has a conical point. The point adds about 0.3 times the diameter to the hole length. When a depth to the full diameter is specified, drill deeper by this amount so that the full-diameter depth is reached. Set the depth stop or the depth dial accordingly and check the depth with a depth gauge.' },
                { type: 'callout', style: 'exam-tip', text: 'Planning questions often ask what comes first. Spot drill or centre drill to start the hole in the right place, then a pilot or the finished drill size, then any reaming, counterboring or tapping. Always chamfer or deburr the hole entry before tapping.' }
              ]
            },
            {
              id: 'ch14-s3',
              title: 'Selecting Drill Press Speeds and Feeds (10.03)',
              content: [
                { type: 'text', text: 'Spindle speed is set in revolutions per minute (RPM) and depends on the drill diameter and the cutting speed that suits the material. Feed is how far the drill advances per revolution of the spindle. If the speed is too high the drill overheats and dulls, and if the feed is too heavy the drill can break or the hole oversize. As the drill diameter increases, the RPM must go down to keep the same cutting speed at the drill edge.' },
                // { type: 'image', src: '/course-images/machinist/machinist-49-drill-speed-chart.png', alt: 'Table-style graphic of cutting speed versus material with the RPM formula and a worked example for a drill, plus a small graphic showing larger drills run slower, labelled', caption: 'Drill speed and feed relationships' },
                { type: 'text', text: 'The formula for spindle speed in inch units is RPM equals cutting speed in feet per minute times 12, divided by pi times the diameter in inches. This is about 3.82 times the cutting speed divided by the diameter. In metric units, RPM equals cutting speed in metres per minute times 1000, divided by pi times the diameter in millimetres.' },
                {
                  type: 'table',
                  headers: ['Material', 'Cutting speed with an HSS drill (ft/min)', 'Cutting speed (m/min)'],
                  rows: [
                    ['Aluminum alloys', '200 to 300', '60 to 90'],
                    ['Brass', '150 to 300', '45 to 90'],
                    ['Bronze', '80 to 150', '25 to 45'],
                    ['Cast iron', '70 to 100', '20 to 30'],
                    ['Low carbon steel', '80 to 100', '25 to 30'],
                    ['Medium carbon and alloy steel', '50 to 80', '15 to 25'],
                    ['Tool steel', '30 to 50', '10 to 15'],
                    ['Stainless steel', '30 to 50', '10 to 15'],
                    ['Plastics', '100 to 300', '30 to 90']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Drill diameter', 'Feed per revolution (inch)', 'Feed per revolution (mm)'],
                  rows: [
                    ['Under 1/8 in (3 mm)', '0.001 to 0.002', '0.025 to 0.05'],
                    ['1/8 to 1/4 in (3 to 6 mm)', '0.002 to 0.004', '0.05 to 0.10'],
                    ['1/4 to 1/2 in (6 to 12 mm)', '0.004 to 0.007', '0.10 to 0.18'],
                    ['1/2 to 1 in (12 to 25 mm)', '0.007 to 0.015', '0.18 to 0.38'],
                    ['Over 1 in (25 mm)', '0.015 to 0.025', '0.38 to 0.64']
                  ]
                },
                { type: 'text', text: 'Worked example 1: a 1/2 inch HSS drill in low carbon steel at 90 feet per minute. RPM equals 90 times 12 divided by (3.1416 times 0.5), which is 1080 divided by 1.5708, or about 688 RPM. Select the nearest available speed. Worked example 2: a 12 mm drill in steel at 25 metres per minute. RPM equals 25 times 1000 divided by (3.1416 times 12), or about 663 RPM. Feed rate in inches per minute equals the feed per revolution times RPM, so at 0.005 inch per revolution and 688 RPM the feed is about 3.4 inches per minute.' },
                {
                  type: 'table',
                  headers: ['Condition', 'Effect on speed or feed'],
                  rows: [
                    ['Harder or tougher material', 'Lower the cutting speed'],
                    ['Softer material', 'Higher speed and heavy but clean feed'],
                    ['Larger drill diameter', 'Lower RPM, higher feed per revolution'],
                    ['Deep hole', 'Reduce feed, peck and use more coolant'],
                    ['Poor machine rigidity or long drill', 'Lower speed and feed'],
                    ['Carbide drill', 'Higher speed than HSS and a rigid setup']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The cutting speeds in the table are typical trade practice values, and your cutting tool supplier or the Machinery Handbook gives the exact figures. On the exam, pi is given as 3.1416, and the formulas list is available, so concentrate on using the RPM formula correctly with the right units.' },
                { type: 'callout', style: 'warning', text: 'Change the speed only with the machine stopped when using step pulleys and belts. Close the belt guard before restarting. Never change a belt with the machine running.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 15 — WORK HOLDING AND TOOLING SETUP
        // ============================================================
        {
          id: 'ch-15',
          number: 15,
          title: 'Work Holding Devices and Tooling for Drill Presses',
          subtitle: 'Jigs, fixtures, work holding and setting up tooling on the drill press (Sub-tasks 10.04 and 10.05)',
          isFree: false,
          estimatedMinutes: 35,

          sections: [
            {
              id: 'ch15-s1',
              title: 'Jigs, Fixtures and Work Holding Devices (10.04)',
              content: [
                { type: 'text', text: 'The work must be held firmly against the torque of the drill. When a drill grabs, a loose workpiece spins with the drill and can cause serious injury and ruin the part. The work holding device must resist the rotation, support the part against the thrust, and locate the part accurately under the spindle.' },
                // { type: 'image', src: '/course-images/machinist/machinist-50-drill-jig.png', alt: 'Drill jig with a hardened drill bushing guiding a drill into a workpiece, beside a vise and a T-bolt clamp setup on a drill press table, labelled', caption: 'Drill jig and work holding on a drill press' },
                {
                  type: 'table',
                  headers: ['Work holding device', 'Use', 'Key point'],
                  rows: [
                    ['Drill press vise', 'Prismatic parts and bar stock', 'Bolt the vise to the table for large drills; seat the work on parallels so the drill exits clear of the vise'],
                    ['Strap clamps and T-bolts', 'Larger work or parts that do not fit a vise', 'Place the bolt close to the work, and the support block as high as the work'],
                    ['V-blocks and clamps', 'Round bars', 'Hold the bar firmly so that it cannot roll when the drill breaks through'],
                    ['Angle plate', 'Holes in a vertical face', 'Clamp securely and check squareness'],
                    ['Parallels and backing plate', 'Raise the work so the drill clears the table', 'Wood or aluminum backing for thin sheet'],
                    ['Jigs (drill jigs with bushings)', 'Repeat holes in the same positions', 'The bushing guides the tool; a jig guides the tool and holds the work'],
                    ['Fixtures', 'Hold and locate parts for repeat operations', 'Positioned by stops and locators'],
                    ['Hold-down clamps and toggle clamps', 'Quick holding on production jigs', 'Check that the clamp does not move under thrust']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Never hold the work by hand; sheet metal and small parts can spin with the drill.',
                    'Clamp sheet metal against a block of wood and drill from the top, so the drill exits into the backing.',
                    'Support the part under the hole, and do not drill into the table or the vise jaws.',
                    'Position the clamp so that it clears the drill path, and secure the work before starting the machine.',
                    'Clean chips and dirt from the table and vise before mounting.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A drill can grab suddenly as it breaks through the bottom of the hole, especially in sheet metal and soft materials. Always clamp the work, even for small holes, and keep your hands clear. Never hold the work by hand, and do not wear gloves, loose sleeves or jewellery near a spinning spindle.' },
                { type: 'callout', style: 'exam-tip', text: 'To remember the difference: a jig guides the cutting tool and holds the work, and a fixture holds and locates the work. A drill jig has hardened bushings to guide the drill. For one-off holes, layout and a clamped workpiece are enough.' }
              ]
            },
            {
              id: 'ch15-s2',
              title: 'Setting Up Tooling for Drill Presses (10.05)',
              content: [
                { type: 'text', text: 'The tool must be held on centre, secure and running true. A drill that runs out makes an oversize and out-of-round hole and breaks easily. Tool holders connect the cutting tool to the spindle through a taper, a chuck or a collet. The most common systems are the Jacobs taper, used for drill chucks, and the Morse taper, which holds tools by friction in the spindle.' },
                // { type: 'image', src: '/course-images/machinist/machinist-51-drill-tooling.png', alt: 'Drill chuck, Morse taper sleeve, drift, taper shank and collet shown separately and assembled into a spindle, labelled', caption: 'Drill press tooling and tapers' },
                {
                  type: 'table',
                  headers: ['Tool holder', 'Description', 'Notes'],
                  rows: [
                    ['Keyed drill chuck (Jacobs)', 'Three jaws tighten with a chuck key', 'Tighten in all three key holes; remove the key before starting'],
                    ['Keyless drill chuck', 'Tightened by hand or by a ratchet', 'Convenient; check the grip on large drills'],
                    ['Morse taper shank', 'Tapered shank that fits the spindle by friction; may have a tang', 'Clean the taper, and remove with a drift, never with a hammer on the tool'],
                    ['Taper sleeve or socket', 'Adapts a smaller taper to a larger spindle taper', 'Clean and seat firmly'],
                    ['Collet and tool holder', 'Holds tools accurately with less runout', 'Use the correct collet size for the shank'],
                    ['Tapping head or attachment', 'Holds a tap and reverses automatically', 'Used for production tapping'],
                    ['Quick-change chuck', 'Allows changing tools without stopping the setup', 'Convenient for several operations']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cutting tool', 'Use', 'Setup point'],
                  rows: [
                    ['Twist drill', 'Making holes', 'Use the shortest drill that reaches the depth; insert the shank fully into the chuck'],
                    ['Centre drill and spot drill', 'Starting accurate holes', 'Short and rigid; spot drill angle at least that of the drill'],
                    ['Reamer', 'Finishing holes', 'Use a floating holder if the spindle runout is large'],
                    ['Counterbore with pilot', 'Flat bottom recess', 'The pilot must fit the hole; use low speed'],
                    ['Countersink', 'Tapered recess for flat head screws', 'Use low speed and light feed to avoid chatter'],
                    ['Spot facer', 'Flat seat on rough surfaces', 'Rigid setup and slow speed'],
                    ['Tap', 'Cutting internal threads', 'Hold in a tapping attachment, or by hand with a tap wrench']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Check that the spindle taper and the chuck taper are clean and free of burrs before mounting.',
                    'Seat the chuck or tool with a firm push; do not hammer.',
                    'Insert the drill at least about 2/3 of the jaw length, and tighten in all three chuck key holes.',
                    'Check runout by spinning the spindle by hand with the drill in place; correct a bent drill or a poorly seated chuck.',
                    'Set the table height and the depth stop, then clamp the table to the column.',
                    'Align the work with the drill by bringing the point down to the punch mark and checking the position.',
                    'Always remove the chuck key and wrenches before starting the machine.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A chuck key left in the chuck becomes a projectile when the spindle starts. Make it a habit to remove the key as soon as you tighten the chuck, and never leave the key in the chuck when you walk away.' },
                { type: 'callout', style: 'exam-tip', text: 'If a drill makes an oversize hole, check the runout first, then the drill point (unequal lips), then the work holding. A drill with lips of unequal length or angle cuts on only one lip and makes the hole larger than the drill.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 16 — OPERATING DRILL PRESSES
        // ============================================================
        {
          id: 'ch-16',
          number: 16,
          title: 'Operating Drill Presses',
          subtitle: 'Drilling, countersinking, counterboring, tapping and finishing holes (Sub-tasks 11.01 to 11.04)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch16-s1',
              title: 'Drilling Holes Using a Drill Press (11.01)',
              content: [
                { type: 'text', text: 'Drilling is the basic operation on the drill press. A twist drill has two cutting lips at the point, a chisel edge at the centre, flutes that carry the chips out, and a web that gives the drill its strength. The cutting lips cut the metal, while the chisel edge does not cut and pushes the metal aside, which is why a drill needs a large thrust unless the web is thinned or a pilot hole is used.' },
                // { type: 'image', src: '/course-images/machinist/machinist-52-drilling-holes.png', alt: 'Workpiece clamped on a backing board on a drill press table, centre punch mark, drill entering, chip clearing with peck motion arrows, labelled', caption: 'Drilling a hole on a drill press' },
                {
                  type: 'table',
                  headers: ['Drill part', 'Function'],
                  rows: [
                    ['Point and lips', 'Cut the material; the point angle is commonly 118 degrees for general use'],
                    ['Chisel edge', 'Centre of the point; it displaces rather than cuts the metal'],
                    ['Flutes', 'Carry chips out of the hole and let coolant in'],
                    ['Web', 'Core of the drill; thickens toward the shank'],
                    ['Margin and body clearance', 'Guide the drill in the hole and reduce friction'],
                    ['Shank (straight or taper)', 'Held in the chuck or spindle']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Punch and spot drill the hole location, then bring the point of the drill down to check the alignment.',
                    'Set the speed, feed and depth stop, and select cutting fluid for the material.',
                    'Start the machine and bring the drill to the work with a steady feed so that the lips cut and do not rub.',
                    'Keep a constant feed pressure; do not stop feeding in the hole because rubbing work hardens the metal.',
                    'For deep holes, retract (peck) the drill to clear chips and add cutting fluid.',
                    'Ease the feed as the drill is about to break through to reduce grabbing and burrs.',
                    'Stop the machine, remove the work and chips, and deburr the hole.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Drill walks off the mark', 'No centre punch or spot drill, dull drill, work not rigid', 'Spot drill first and clamp the work'],
                    ['Oversize hole', 'Unequal lips, bent drill, runout, loose work', 'Regrind the drill, check runout and secure the work'],
                    ['Drill burns or dulls quickly', 'Speed too high or no coolant', 'Reduce speed and add cutting fluid'],
                    ['Drill breaks', 'Feed too heavy, chips packed in flutes, work shifting', 'Peck drill, reduce feed, clamp the work'],
                    ['Rough or tapered hole', 'Dull drill, loose spindle, wrong feed', 'Sharpen the drill and check the setup'],
                    ['Chips are blue and stringy', 'Speed too high', 'Lower the speed'],
                    ['Burrs on exit', 'Dull drill or backing missing', 'Use a backing block and sharp drill']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Keep your hands away from the drill and the spinning chuck. Do not clear chips by hand; stop the machine and use a brush or hook. Long stringy chips are sharp and can cut, so wear safety glasses and use a chip breaker or peck drilling.' },
                { type: 'callout', style: 'exam-tip', text: 'A drill with unequal lip lengths or angles will cut an oversize hole. Equal lip length and angle are essential to a true hole. A drill sharpened with uneven lips cuts on one lip only and wobbles.' }
              ]
            },
            {
              id: 'ch16-s2',
              title: 'Countersinks, Counterbores, Chamfers and Spot Faces (11.02)',
              content: [
                { type: 'text', text: 'These operations shape the end of a hole. Because the cutting tool has large cutting edges in contact with the work, chatter is a common problem. Reduce the speed to about one half or one third of the drilling speed for the same material, use light and steady feed, a rigid setup and cutting fluid.' },
                // { type: 'image', src: '/course-images/machinist/machinist-53-countersink-counterbore.png', alt: 'Cross-section views showing a counterbore holding a socket head cap screw, a countersink holding a flat head screw, a spot face and a chamfer, labelled', caption: 'Countersink, counterbore, spot face and chamfer' },
                {
                  type: 'table',
                  headers: ['Operation', 'Tool', 'Purpose', 'Setup point'],
                  rows: [
                    ['Countersink', 'Countersink, usually 82 degrees (inch) or 90 degrees (metric)', 'Taper recess for a flat head screw', 'Cut until the screw head sits flush or slightly below the surface'],
                    ['Counterbore', 'Counterbore with a pilot that fits the hole', 'Flat-bottom recess for a socket head cap screw', 'Set the depth stop to the head height plus a small clearance'],
                    ['Spot face', 'Spot facer or counterbore', 'Flat seat at 90 degrees to the hole', 'Remove only enough material to clean up the surface'],
                    ['Chamfer', 'Countersink or chamfer tool', 'Break the hole edge and ease assembly or tapping', 'Chamfer about 45 degrees; do not cut more than required']
                  ]
                },
                { type: 'text', text: 'The countersink angle must match the screw: 82 degrees for unified (inch) flat head screws, and 90 degrees for metric flat head screws. A counterbore diameter must give clearance around the head of the cap screw, and the depth must allow the head to sit below the surface. A chamfer on a hole to be tapped should be about the size of the major diameter of the thread so that the tap starts cleanly.' },
                { type: 'callout', style: 'exam-tip', text: 'If a countersink chatters, slow the spindle, use light feed, and make sure the work is clamped. Remember the two common angles: 82 degrees for inch flat head screws, and 90 degrees for metric.' }
              ]
            },
            {
              id: 'ch16-s3',
              title: 'Tapping Using a Drill Press (11.03)',
              content: [
                { type: 'text', text: 'A drill press helps to start a tap straight and square to the surface. Tapping is done by hand, using the spindle to align the tap, or with a tapping attachment that reverses the tap automatically. The hole must be drilled to the correct tap drill size and chamfered first, and the correct cutting fluid used for the material.' },
                // { type: 'image', src: '/course-images/machinist/machinist-54-tapping-on-drill-press.png', alt: 'Drill press with a tap held in a chuck and being turned by hand for alignment, tapping fluid applied, workpiece clamped, labelled', caption: 'Tapping with a drill press' },
                {
                  type: 'list',
                  items: [
                    'Drill the tap drill size and chamfer the hole edge on the same setup, without moving the work.',
                    'Mount the tap in a tap wrench, with a centre in the spindle bearing on the tap end to keep it straight; or mount it in a tapping head.',
                    'Apply cutting fluid and start the tap square, turning the wrench by hand, with the machine switched off.',
                    'Turn the tap forward and back off to break the chip, and clear chips in blind holes.',
                    'Never stop or back up under power; use the spindle only to line up the tap unless a tapping attachment is used.',
                    'Stop before the tap bottoms in a blind hole and finish with a bottoming tap if needed.',
                    'Clean the thread and check it with a thread gauge or the mating screw.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tapping method', 'How it works', 'Use'],
                  rows: [
                    ['Hand tapping with a drill press alignment', 'Tap held in a wrench and guided by a centre in the spindle', 'One-off holes where accuracy matters'],
                    ['Tapping attachment with a clutch', 'The attachment reverses the tap when the spindle is raised', 'Production tapping and many holes'],
                    ['CNC or tapping machine', 'The machine drives and reverses the tap under program or clutch control', 'Production tapping with spiral point or forming taps']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A tap snaps if it bottoms in a blind hole or if chips pack in the flutes. Use the right tap type, a slow speed, plenty of cutting fluid and reverse often to break chips. Never use a drill press under power to tap without a proper tapping attachment.' },
                { type: 'callout', style: 'exam-tip', text: 'Typical tapping speeds are slow, about 20 to 30 feet per minute for steel with HSS taps, much slower than drilling. Tap drill size equals the major diameter minus the pitch, which is the rule used for both inch and metric threads.' }
              ]
            },
            {
              id: 'ch16-s4',
              title: 'Finishing Holes Using a Drill Press (11.04)',
              content: [
                { type: 'text', text: 'A drilled hole is rarely accurate enough for a close fit. Reaming, boring, and burnishing or honing finish the hole to size, round it and improve the surface finish. For a reamed hole, drill slightly undersize, then ream at a slower speed with a heavier feed than drilling. The reamer follows the existing hole, so it improves size and finish but does not correct position.' },
                // { type: 'image', src: '/course-images/machinist/machinist-55-reaming-holes.png', alt: 'Cross-section of a reamer finishing a drilled hole with a small stock allowance, showing the drilled hole slightly undersize, reamer flutes and lead, labelled', caption: 'Finishing holes by reaming' },
                {
                  type: 'table',
                  headers: ['Finishing operation', 'Tool', 'Setup and speed'],
                  rows: [
                    ['Machine reaming', 'Chucking reamer (straight or spiral flute)', 'About one half of the drilling speed and two to three times the drilling feed; use plenty of cutting fluid'],
                    ['Hand reaming', 'Hand reamer with a tap wrench', 'Slow, steady turning in the cutting direction only'],
                    ['Boring on a drill press', 'Boring head or a small boring bar', 'Rigid setup and light cuts; precise bores are normally done on a lathe or mill'],
                    ['Burnishing and light honing', 'Burnishing tool or hone', 'Improves finish; rarely changes size much'],
                    ['Deburring and chamfering', 'Chamfer tool or deburring tool', 'Remove burrs on both sides of the hole']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Reamed hole problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Oversize hole', 'Too much stock, runout, wrong speed', 'Check drill size, setup and use of a floating holder'],
                    ['Chatter marks', 'Speed too high or loose setup', 'Reduce speed and secure the work'],
                    ['Poor finish', 'Dull reamer, too little cutting fluid', 'Sharpen or replace the reamer and use cutting fluid'],
                    ['Tapered hole', 'Work not square or misaligned', 'Check alignment and clamp the work properly'],
                    ['Reamer wears quickly', 'Too little stock removed so the reamer rubs', 'Leave enough stock (about 0.005 to 0.015 inch on smaller holes)']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never reverse the spindle while a reamer is in the hole, and do not turn a reamer backward by hand. Turning a reamer backward dulls the cutting edges and can chip them.' },
                { type: 'callout', style: 'exam-tip', text: 'A reamer follows the existing hole. If the drilled hole is out of position, the reamer will not correct it. A reamer is a finishing tool, so it sets size and finish. Position and straightness come from the drilling set-up.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-5',
      number: 5,
      title: 'Machines Using Conventional Lathes (MWA E)',
      description: 'Selecting and planning lathe operations, work holding, tooling and accessories, mounting the workpiece, speeds and feeds, and operating the lathe: facing, turning, drilling, boring, reaming, tapers, knurling, grooving, threading and parting off.',
      weight: '28 questions (20.7% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 17 — LATHE TYPES, PARTS AND PLANNING
        // ============================================================
        {
          id: 'ch-17',
          number: 17,
          title: 'Lathe Types, Parts and Planning Lathe Operations',
          subtitle: 'Selecting the lathe, understanding its controls and planning the sequence of operations (Sub-tasks 12.01 and 12.02)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch17-s1',
              title: 'Selecting Conventional Lathe Types (12.01)',
              content: [
                { type: 'text', text: 'A lathe is a machine that holds and rotates the workpiece. A cutting tool is moved on ways to cut cylindrical, tapered or threaded features on a workpiece. Conventional lathes are manually controlled machines: the operator moves the carriage and cross slide by hand or by power feed, and sets speeds and feeds with levers and dials. The right lathe depends on the size and weight of the workpiece, the accuracy required and the operations needed.' },
                // { type: 'image', src: '/course-images/machinist/machinist-56-lathe-types.png', alt: 'Line-up of an engine lathe, tool room lathe, bench lathe, turret lathe and gap bed lathe, each labelled with a short feature note', caption: 'Types of conventional lathes' },
                {
                  type: 'table',
                  headers: ['Lathe type', 'Description', 'Typical use'],
                  rows: [
                    ['Engine lathe', 'General purpose lathe with a gearbox, leadscrew and power feeds', 'Most turning, boring, threading and tapering work in the shop'],
                    ['Toolroom lathe', 'High accuracy engine lathe with finer speed and feed ranges', 'Precision tooling and close tolerance work'],
                    ['Bench lathe', 'Small lathe mounted on a bench', 'Small parts, instrument and model work'],
                    ['Gap bed lathe', 'Engine lathe with a removable section in the bed near the headstock', 'Larger diameter work that would not clear the normal bed'],
                    ['Turret lathe', 'Lathe with a turret that holds several tools in order', 'Repeat production of parts'],
                    ['Vertical lathe (boring mill)', 'Workpiece mounted on a horizontal rotating table', 'Large, heavy and wide parts'],
                    ['Chucking lathe', 'Lathe designed for holding the work in a chuck, with no tailstock', 'Short work and production runs'],
                    ['CNC lathe', 'Program controlled turning machine', 'Production and complex shapes']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Size rating', 'Meaning', 'Why it matters'],
                  rows: [
                    ['Swing over the bed', 'Largest diameter that can be turned over the ways', 'Sets the maximum work diameter'],
                    ['Swing over the cross slide', 'Largest diameter that clears the cross slide', 'Smaller than the swing over the bed; limits work near the carriage'],
                    ['Distance between centres', 'Maximum length of work that can be held between the headstock and tailstock centres', 'Sets the maximum work length'],
                    ['Spindle bore', 'Diameter of the hole through the headstock spindle', 'Limits the bar stock that can pass through the spindle'],
                    ['Spindle nose type', 'Method of mounting the chuck (threaded, cam-lock D1, taper key drive)', 'Determines chuck and faceplate mounting']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Do not confuse swing and capacity. A lathe with a 14 inch swing can turn work up to about 14 inches in diameter over the ways, but over the cross slide the limit is smaller. Choose a lathe whose swing and centre distance comfortably exceed the work size.' }
              ]
            },
            {
              id: 'ch17-s2',
              title: 'Parts and Controls of the Engine Lathe',
              content: [
                { type: 'text', text: 'Knowing the parts and controls is the base for every lathe question. The headstock holds the spindle and the speed change gears. The carriage carries the tool along the bed and across the work. The tailstock supports the other end of long work and holds drills and centres. The gearbox and leadscrew control the feed and the thread pitch.' },
                // { type: 'image', src: '/course-images/machinist/machinist-57-engine-lathe-parts.png', alt: 'Labelled diagram of an engine lathe identifying headstock, spindle, chuck, bed and ways, carriage, apron, cross slide, compound rest, tool post, tailstock, lead screw and feed rod', caption: 'Parts of an engine lathe' },
                {
                  type: 'table',
                  headers: ['Part', 'Function', 'Notes'],
                  rows: [
                    ['Bed and ways', 'Support and guide the carriage and tailstock', 'Keep clean and oiled; damage affects accuracy and causes taper'],
                    ['Headstock and spindle', 'Hold and drive the workpiece or chuck', 'Spindle speed is selected with levers or a variable drive; stop the spindle before changing gears'],
                    ['Quick-change gearbox', 'Sets the feed per revolution and the thread pitch', 'Use the chart on the lathe to select feeds and threads'],
                    ['Leadscrew', 'Drives the carriage for threading', 'Used for threading only, not for turning'],
                    ['Feed rod', 'Drives the carriage and cross slide feeds', 'Protects the leadscrew from wear'],
                    ['Carriage and saddle', 'Moves along the bed', 'Lock the carriage when facing or parting for rigidity'],
                    ['Apron', 'Contains the feed controls and the half-nut lever', 'Half-nut engages the leadscrew for threading'],
                    ['Cross slide', 'Moves the tool in and out across the work', 'Handwheel dial shows the infeed'],
                    ['Compound rest', 'Sets angles for short tapers and threads', 'Swivels and has its own feed handle and dial'],
                    ['Tool post', 'Holds the cutting tool', 'A quick-change tool post lets tools be changed quickly with repeatable height'],
                    ['Tailstock and quill', 'Supports work and holds drills and centres', 'The quill is graduated; it can be set over to turn tapers'],
                    ['Thread dial indicator', 'Shows when to close the half-nut for threading', 'Follow the chart on the lathe']
                  ]
                },
                { type: 'text', text: 'Handwheel dials are graduated in thousandths of an inch or hundredths of a millimetre. On most cross slides a movement of 0.001 inch on the dial moves the tool 0.001 inch toward the centre, which reduces the diameter by 0.002 inch. Some lathes have direct-reading dials graduated in diameter, where one division reduces the diameter by 0.001 inch (so the tool moves 0.0005 inch). Always know which type of dial the lathe has before taking a cut.' },
                { type: 'text', text: 'Backlash is the free movement in the screw and nut before the slide begins to move. To remove its effect, always approach the final dial setting from the same direction. If you overshoot, back off by a full turn or more and approach again.' },
                { type: 'callout', style: 'exam-tip', text: 'Worked example: a bar is 1.250 inch in diameter and must be turned to 1.000 inch. The diameter change is 0.250 inch, so the tool must move in 0.125 inch on a standard (radial) cross slide dial, or 0.250 on a direct-reading diameter dial.' }
              ]
            },
            {
              id: 'ch17-s3',
              title: 'Planning the Operation of Conventional Lathes (12.02)',
              content: [
                { type: 'text', text: 'A plan lists the operations in order, the tools, the speeds and feeds, how the work will be held, and how each feature will be measured. A good plan minimizes the number of setups and holds the reference surfaces so that the finished features are concentric and square. Read the drawing for the size, tolerance, finish, material and quantity before beginning.' },
                // { type: 'image', src: '/course-images/machinist/machinist-58-lathe-planning.png', alt: 'Side view comparing a workpiece held in a chuck, supported by a live centre and held between centres, with a note about length to diameter ratio, labelled', caption: 'Planning a lathe operation' },
                {
                  type: 'list',
                  items: [
                    'Check the stock size and material and decide on the allowance for facing and finishing.',
                    'Decide how to hold the work: chuck, collet, between centres, faceplate, mandrel, with or without tailstock or steady rest support.',
                    'Plan to machine as many features as possible in one setup to keep them concentric.',
                    'Start by facing the end and centre drilling when the tailstock will be used.',
                    'Rough turn the major diameters, leaving a small amount of stock for finishing.',
                    'Drill, bore and ream internal features; thread after the diameters are finished.',
                    'Finish turn, chamfer and groove; then part off or reverse the work to machine the other end.',
                    'Plan inspection: measure after the first cut, before finishing, and after finishing.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Planning point', 'Guideline', 'Reason'],
                  rows: [
                    ['Overhang of the work in the chuck', 'Keep the length no more than about 3 times the diameter when unsupported', 'Longer work needs tailstock support or it will deflect and chatter'],
                    ['Long slender work', 'Support with the tailstock, and use a steady rest or follow rest beyond about 5 to 6 diameters', 'Prevents bending away from the tool'],
                    ['Roughing then finishing', 'Remove most of the material with heavy cuts, then take one or two light finishing cuts', 'Saves time and gives a better finish and size'],
                    ['Machine both ends', 'Hold the finished diameter in soft jaws or a collet when reversing', 'Avoids marking and loss of concentricity'],
                    ['Grooves, threads and parting last', 'Do them after the main diameters are finished', 'Keeps the part strong during turning'],
                    ['Internal before external', 'Bore and ream before finish turning outside when concentricity matters', 'Keeps the work rigid when cutting']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The most common planning question gives a part and asks for the first or the next operation. Face the end, centre drill if the tailstock is used, rough turn, then finish. For concentric features, machine them in a single setup.' },
                { type: 'callout', style: 'warning', text: 'Check the stock for straightness before putting it in the chuck. A bent bar passing through the spindle can whip at speed. Keep long bar stock supported at the back of the headstock and use a stock tube or bar support.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 18 — WORK HOLDING, TOOLING AND ACCESSORIES
        // ============================================================
        {
          id: 'ch-18',
          number: 18,
          title: 'Lathe Work Holding, Tooling and Accessories',
          subtitle: 'Chucks, collets, centres, tool bits, inserts, tool holders and accessories (Sub-tasks 12.03, 12.04 and 12.05)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch18-s1',
              title: 'Setting Up Work Holding Devices (12.03)',
              content: [
                { type: 'text', text: 'The work holding device must grip firmly, locate the part accurately and avoid damaging the finish. It must also be mounted on the spindle correctly and be safe to use. A worn or poorly mounted chuck is a common cause of taper and runout.' },
                // { type: 'image', src: '/course-images/machinist/machinist-59-lathe-work-holding.png', alt: 'Panels showing a three-jaw chuck, four-jaw chuck, collet chuck, faceplate and work held between centres with a lathe dog, each labelled', caption: 'Lathe work holding devices' },
                {
                  type: 'table',
                  headers: ['Device', 'Description', 'Best used for', 'Key point'],
                  rows: [
                    ['Three-jaw self-centring (scroll) chuck', 'Three jaws move together on a scroll', 'Round and hexagonal stock', 'Quick; accuracy is limited and the work may run out slightly'],
                    ['Four-jaw independent chuck', 'Each jaw moves separately', 'Square, rectangular and eccentric work, heavy work, and accurate centring', 'Centre with a dial indicator; slower to set up'],
                    ['Collet chuck (5C or draw-in)', 'Collet closes evenly around the work', 'Small bar stock and finished surfaces with high concentricity', 'Each collet size fits a small range of diameters'],
                    ['Faceplate', 'Flat disk with slots, mounted on the spindle', 'Large or irregular work clamped to the face', 'Balance the work with counterweights'],
                    ['Between centres with a drive dog or driveplate', 'Work is supported at both ends on centres', 'Long shafts and work that must be turned end for end', 'Lubricate the dead centre; do not overtighten the tailstock'],
                    ['Mandrel', 'Part is pressed or expanded onto the mandrel and held between centres', 'Finish turning a bored part concentric to its bore', 'Use a mandrel with a slight taper or an expanding type'],
                    ['Soft jaws', 'Jaws bored to fit the finished diameter', 'Holding finished surfaces without marking', 'Bore at the same clamping pressure as use'],
                    ['Steady rest', 'Three adjustable fingers on the bed', 'Supporting long work near the centre or end', 'Adjust with light contact and lubricate'],
                    ['Follow rest', 'Mounted on the carriage and follows the cutting tool', 'Supporting slender work while turning', 'Keep the fingers lubricated'],
                    ['Live centre', 'Rotating bearing centre in the tailstock', 'Supporting the end of the work at speed', 'Not as accurate as a dead centre but avoids heat']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Clean the spindle nose and the chuck back, and check for burrs before mounting.',
                    'Support the chuck with a board or chuck cradle across the ways to avoid injury and damage when mounting.',
                    'Seat the chuck fully and lock the cam-lock studs or tighten the threaded backplate as specified.',
                    'Close the chuck jaws on the work using the key in each socket and tighten in a sequence.',
                    'Remove the chuck key and check that it is out before starting the spindle.',
                    'Check the runout of the work with a dial indicator, and if needed, tap the work true in a four-jaw chuck.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Chucks are heavy, so use a cradle or lift aid. Do not run a chuck at a speed above the maximum marked on it. Never start the lathe with the chuck key in the chuck, and use a chuck guard when it is fitted.' },
                { type: 'callout', style: 'exam-tip', text: 'When the work must run true to a high accuracy, the four-jaw chuck with a dial indicator or a collet is preferred over a three-jaw chuck. A three-jaw chuck is fast but can leave a few thousandths of runout.' }
              ]
            },
            {
              id: 'ch18-s2',
              title: 'Cutting Tools and Tool Holders (12.04)',
              content: [
                { type: 'text', text: 'Lathe tools are either solid HSS tool bits that the machinist grinds to shape, or carbide inserts held in a holder. Both need a correct geometry for the material and the operation, and both must be set at the centre height and secured with minimal overhang.' },
                // { type: 'image', src: '/course-images/machinist/machinist-60-lathe-tool-geometry.png', alt: 'Close-up of a single-point lathe tool showing back rake, side rake, side relief, end relief, nose radius and cutting edge, plus an indexable insert in a holder, labelled', caption: 'Lathe cutting tool geometry' },
                {
                  type: 'table',
                  headers: ['Tool angle', 'What it does', 'Effect of too much or too little'],
                  rows: [
                    ['Back rake', 'Slopes the tool face back, helps chip flow and reduces cutting force', 'Too much weakens the edge; too little raises heat and force'],
                    ['Side rake', 'Slopes the tool face sideways, directs the chip', 'More rake for soft materials; less for hard materials and cast iron'],
                    ['End relief (front clearance)', 'Prevents the end of the tool from rubbing under the cutting edge', 'Too little rubs and heats; too much weakens the tool'],
                    ['Side relief', 'Prevents the flank from rubbing against the work', 'Too little rubs; too much weakens the edge'],
                    ['Side cutting edge angle', 'Sets the direction of the cut and chip thickness', 'Larger angle reduces cutting thickness and shock'],
                    ['Nose radius', 'Rounded tip that strengthens the point and affects finish', 'Larger radius gives a better finish but more chatter risk']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Material cut', 'Rake guidance', 'Notes'],
                  rows: [
                    ['Aluminum and soft materials', 'Large positive rake', 'Sharp tool and polished face to avoid built-up edge'],
                    ['Low and medium carbon steel', 'Moderate positive rake', 'Good all-round geometry'],
                    ['Stainless steel', 'Positive rake with a sharp edge and a chip breaker', 'Work hardens, so avoid rubbing'],
                    ['Cast iron', 'Small positive or zero rake', 'Short chips; the edge needs strength'],
                    ['Brass and bronze', 'Zero or slightly negative rake', 'Prevents the tool from digging in and chattering'],
                    ['Hard and abrasive materials', 'Negative rake carbide with a strong edge', 'Rigid setup and slower speed']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tool type', 'Use', 'Note'],
                  rows: [
                    ['Right-hand turning tool', 'Turns toward the headstock (cutting from right to left)', 'Most common roughing and finishing tool'],
                    ['Left-hand turning tool', 'Turns toward the tailstock', 'Used for shoulders and work that must be cut away from the chuck'],
                    ['Facing tool', 'Faces the end of the work', 'Has a side cutting edge angle to clear the face'],
                    ['Boring bar', 'Enlarges holes', 'Use the largest diameter bar and the shortest overhang'],
                    ['Threading tool', 'Cuts external or internal threads', 'Ground to a 60 degree point for unified and metric threads'],
                    ['Grooving and parting tool', 'Cuts grooves and parts off', 'Narrow blade, ground square and accurately on centre'],
                    ['Form tool', 'Produces a shape (radius or profile) in one pass', 'Used with slow speeds and plenty of cutting fluid'],
                    ['Knurling tool', 'Forms a pattern on the work diameter', 'Pressed into the surface, not cut']
                  ]
                },
                { type: 'text', text: 'Carbide inserts are identified by a code that gives the shape, relief angle, tolerance, type, size, thickness and nose radius. For example, CNMG 432 describes a C-shaped (80 degree rhombic) insert, with a negative (N) 0 degree relief, medium tolerance (M), a hole with a chip breaker (G), a size of 4 (1/2 inch inscribed circle), a thickness of 3 (3/16 inch) and a nose radius of 2 (1/32 inch). A larger nose radius gives a better finish but can cause chatter in a weak setup.' },
                {
                  type: 'table',
                  headers: ['Insert shape letter', 'Shape', 'Typical use'],
                  rows: [
                    ['C', '80 degree rhombic', 'General turning and facing'],
                    ['D', '55 degree rhombic', 'Profiling and copying'],
                    ['T', 'Triangular', 'General turning and facing, three cutting edges per side'],
                    ['V', '35 degree rhombic', 'Fine profiling'],
                    ['S', 'Square', 'Heavy roughing, strong edge'],
                    ['R', 'Round', 'Roughing and finishing with strong edge and good finish']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Set the tool exactly on the centre line of the workpiece; use the tailstock centre or a trial facing cut to check.',
                    'Keep the tool overhang as short as possible, no more than about 1.5 times the shank thickness.',
                    'Square the tool to the work: the front cutting edge angle and the side clearance are set by the tool grind and the tool post angle.',
                    'Tighten the tool post and the tool holder securely with the specified wrench.',
                    'Keep the cutting face clean and check the cutting edge for chips and wear.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Tool height is a favourite exam topic. A tool set above centre reduces the clearance and rubs the work. A tool set below centre leaves a small nub in the middle when facing. The tool is set on centre for best results.' }
              ]
            },
            {
              id: 'ch18-s3',
              title: 'Setting Up Conventional Lathe Accessories (12.05)',
              content: [
                { type: 'text', text: 'Accessories extend the capabilities of the lathe. They must be correctly mounted, adjusted and used safely. A badly set up accessory can damage the work, the accessory or the machine, or cause injury.' },
                // { type: 'image', src: '/course-images/machinist/machinist-61-lathe-accessories.png', alt: 'Steady rest, follow rest, live centre, mandrel and tailstock chuck shown mounted on or near a lathe, each labelled', caption: 'Lathe accessories' },
                {
                  type: 'table',
                  headers: ['Accessory', 'Purpose', 'Setup point'],
                  rows: [
                    ['Tailstock centre and drill chuck', 'Support the work and hold drills', 'Clean the tapers; tailstock locked on the bed before drilling'],
                    ['Tailstock set-over', 'Offsets the tailstock to turn long shallow tapers between centres', 'Offset by the calculated amount and check with a dial indicator or test cut'],
                    ['Taper attachment', 'Guides the cross slide to cut a taper over a long length', 'Set the angle or taper per foot, lock and check'],
                    ['Steady rest', 'Supports long work near the middle or end', 'Set the fingers lightly against the work and lubricate'],
                    ['Follow rest', 'Supports slender work next to the cutting tool', 'Mount on the saddle, adjust after a first cut'],
                    ['Carriage stop and micrometer stop', 'Repeat positioning of the carriage for length and shoulders', 'Lock firmly and check against a gauge'],
                    ['Dial indicator on the carriage', 'Measures carriage movement and length', 'Check for backlash and zero carefully'],
                    ['Digital readout (DRO)', 'Shows the position of the slides', 'Zero at a known position and check regularly'],
                    ['Thread dial indicator', 'Shows when to engage the half-nut', 'Follow the dial chart for the pitch'],
                    ['Tool post grinder', 'Grinds on the lathe', 'Guard and protect the ways from grit'],
                    ['Collet closer, draw bar', 'Operates collets in the spindle', 'Check the closing force and the stock size'],
                    ['Coolant system', 'Lubricates and cools the cut', 'Aim at the cutting edge and keep the concentration correct']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never use emery cloth wrapped around your fingers on turning work, and never reach over the work or the chuck while the spindle is turning. If a file is used on a lathe, it must have a handle, and the work and chuck must be kept clear of your hands and sleeves.' },
                { type: 'callout', style: 'exam-tip', text: 'A steady rest supports from the bed and stays in one place. A follow rest is attached to the carriage and moves with the tool. If the question mentions the support moving along with the tool, it is a follow rest.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 19 — WORKPIECE SETUP, SPEEDS AND FEEDS
        // ============================================================
        {
          id: 'ch-19',
          number: 19,
          title: 'Setting Up the Workpiece, Speeds and Feeds on a Lathe',
          subtitle: 'Mounting and truing the work, calculating speeds and feeds, and selecting depth of cut (Sub-tasks 12.06 and 12.07)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch19-s1',
              title: 'Setting Up the Workpiece on a Conventional Lathe (12.06)',
              content: [
                { type: 'text', text: 'The way the work is mounted decides how accurate the finished part will be. A workpiece must run true, be held firmly and be supported against the cutting forces. The three main setups are chucking, mounting between centres and mounting on a faceplate or mandrel.' },
                // { type: 'image', src: '/course-images/machinist/machinist-62-lathe-setup.png', alt: 'Dial indicator touching a workpiece held in a four-jaw chuck to true it, and a lathe tool set at centre height against the tailstock centre, labelled', caption: 'Setting up the workpiece on a lathe' },
                {
                  type: 'list',
                  items: [
                    'Chucking: open the jaws slightly wider than the stock, insert the stock to the required depth, and tighten the jaws evenly with the key in each socket.',
                    'Check the stock overhang; keep it as short as practical, and support with the tailstock if it is long.',
                    'Four-jaw truing: bring the jaws to approximate centre using the concentric rings, then use a dial indicator to find the high spot and adjust opposite jaws until runout is within the tolerance.',
                    'Between centres: face both ends, centre drill them, mount the drive dog on one end, and set the tailstock centre with light pressure so that the work turns freely without play.',
                    'Faceplate: clamp the work with straps, or fit angle plates, and balance with counterweights.',
                    'Mandrel: press or expand the mandrel into the bored part, then mount between centres to turn the outside concentric with the bore.',
                    'Rotate the work by hand to check for clearance of the tool, the carriage and the chuck jaws before turning the power on.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Work length to diameter ratio (L/D)', 'Support needed', 'Reason'],
                  rows: [
                    ['Up to about 3', 'Chuck only', 'Rigid enough for normal cuts'],
                    ['About 3 to 5', 'Chuck and tailstock (live centre)', 'Reduces deflection at the free end'],
                    ['More than about 5 to 6', 'Chuck and tailstock plus a steady rest or follow rest', 'Prevents bending and chatter on slender work']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Centre drilling point', 'Correct practice'],
                  rows: [
                    ['Size of centre hole', 'Use a combination drill and countersink (centre drill) sized to the work diameter'],
                    ['Depth of the centre hole', 'Drill the countersink deep enough that the centre seats on the 60 degree cone, leaving clearance at the bottom of the pilot hole'],
                    ['Lubrication of a dead centre', 'Use a heavy grease or centre lube and check the fit regularly because heat expands the work'],
                    ['Adjustment of the tailstock', 'Tight enough to hold without play, loose enough to avoid overheating or bending']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Rotate the chuck by hand through a full revolution before starting the lathe, to check that nothing will hit the carriage or the tool. Keep the work well supported, because heavy or long work can be thrown from a chuck at speed.' },
                { type: 'callout', style: 'exam-tip', text: 'When truing work in a four-jaw chuck, an indicator that moves 0.004 inch total across a full revolution means the work is off by 0.002 inch (half of the total indicator reading, TIR). Adjust the jaws toward the high spot, and recheck.' }
              ]
            },
            {
              id: 'ch19-s2',
              title: 'Selecting Conventional Lathe Speeds and Feeds (12.07)',
              content: [
                { type: 'text', text: 'Spindle speed is set in revolutions per minute (RPM) and is chosen from the cutting speed for the material and tool, and the diameter of the work. Feed on a lathe is the distance the tool moves along or across the work for each revolution of the spindle, in inches or millimetres per revolution. Depth of cut is the amount of material removed on each pass, measured as the radial depth.' },
                // { type: 'image', src: '/course-images/machinist/machinist-63-lathe-speeds-feeds.png', alt: 'Diagram of a rotating workpiece with labels for cutting speed, RPM, feed per revolution and depth of cut, and the RPM formula with a worked example, labelled', caption: 'Lathe speeds and feeds' },
                { type: 'text', text: 'The RPM formula for inch units is RPM equals cutting speed in feet per minute times 12, divided by pi times the work diameter in inches. This is about 3.82 times cutting speed divided by diameter. For metric units, RPM equals cutting speed in metres per minute times 1000, divided by pi times the diameter in millimetres. Feed rate in inches per minute equals feed per revolution times RPM. Time to cut equals the length of cut divided by the feed rate.' },
                {
                  type: 'table',
                  headers: ['Material', 'HSS cutting speed (ft/min)', 'Carbide cutting speed (ft/min)'],
                  rows: [
                    ['Low carbon steel', '90 to 100', '300 to 600'],
                    ['Medium carbon steel', '70 to 90', '250 to 450'],
                    ['Alloy steel', '50 to 70', '200 to 350'],
                    ['Stainless steel', '50 to 80', '200 to 350'],
                    ['Cast iron', '60 to 80', '200 to 400'],
                    ['Brass and bronze', '150 to 300', '400 to 800'],
                    ['Aluminum', '200 to 300', '600 to 1500'],
                    ['Plastics', '200 to 500', '400 to 1000']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cut', 'Typical feed per revolution (inch)', 'Typical depth of cut (inch)', 'Notes'],
                  rows: [
                    ['HSS roughing', '0.010 to 0.020', '0.050 to 0.125', 'Remove stock quickly within the lathe power'],
                    ['HSS finishing', '0.003 to 0.006', '0.005 to 0.020', 'Higher speed and light feed for a smooth finish'],
                    ['Carbide roughing', '0.010 to 0.025', '0.060 to 0.200', 'Rigid setup required'],
                    ['Carbide finishing', '0.002 to 0.008', '0.005 to 0.030', 'Large nose radius and fine feed for finish'],
                    ['Grooving and parting', '0.002 to 0.005', 'Width of the tool', 'Slow feed and steady hand pressure']
                  ]
                },
                { type: 'text', text: 'Worked example 1: turn a 2 inch bar of low carbon steel with an HSS tool at 90 feet per minute. RPM equals 90 times 12 divided by (3.1416 times 2), or 1080 divided by 6.2832, which is about 172 RPM. Worked example 2: the same bar with a carbide tool at 400 feet per minute gives 4800 divided by 6.2832, or about 764 RPM. Worked example 3: at 0.010 inch per revolution and 172 RPM, the feed rate is 1.72 inches per minute, so a 6 inch cut takes 6 divided by 1.72, or about 3.5 minutes.' },
                { type: 'text', text: 'Surface finish depends mostly on feed and nose radius. The theoretical peak-to-valley height of the feed marks is the feed squared divided by 8 times the nose radius. For example, a 0.005 inch feed with a 1/32 inch (0.031) nose radius gives 0.000025 divided by 0.25, which is about 0.0001 inch. Halving the feed reduces the roughness to a quarter, and doubling the nose radius halves it.' },
                {
                  type: 'table',
                  headers: ['Situation', 'Adjustment'],
                  rows: [
                    ['Larger diameter', 'Lower the RPM to keep the same cutting speed'],
                    ['Harder material', 'Lower the cutting speed'],
                    ['Long or slender work', 'Reduce depth of cut and feed to avoid deflection and chatter'],
                    ['Chatter', 'Change speed, reduce overhang, and check tool height and rigidity'],
                    ['Poor surface finish', 'Reduce feed, increase speed for carbide, use a larger nose radius, sharpen the tool'],
                    ['Facing', 'Set the speed for the largest diameter, since the cutting speed falls toward the centre'],
                    ['Threading, knurling, parting, boring', 'Use lower speeds than for plain turning']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The speeds in these tables are typical trade values. The exam provides pi as 3.1416 and a formulas list, but you must know how to apply RPM, feed rate and cutting time. Hard materials and large diameters mean lower RPM, and carbide runs at much higher speeds than HSS.' },
                { type: 'callout', style: 'warning', text: 'Never run the work faster than the chuck rating or the speed limit for the unbalanced work held on a faceplate. Reduce speed for work held on a faceplate, long bar stock and heavy or unbalanced parts.' }
              ]
            }
          ]
        }
    ,

        // ============================================================
        // CHAPTER 20 — FACING, TURNING, DRILLING, BORING AND REAMING
        // ============================================================
        {
          id: 'ch-20',
          number: 20,
          title: 'Facing, Turning, Drilling, Boring and Reaming on a Lathe',
          subtitle: 'Basic lathe operations and internal diameters (Sub-tasks 13.01 to 13.05)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch20-s1',
              title: 'Facing Surfaces Using a Conventional Lathe (13.01)',
              content: [
                { type: 'text', text: 'Facing machines a flat surface at right angles to the axis of the work. It is the first operation on most parts: it squares the end, sets the overall length and creates a clean reference face. The tool feeds across the end of the work with the cross slide, from the outside toward the centre or from the centre outward.' },
                // { type: 'image', src: '/course-images/machinist/machinist-64-facing-operation.png', alt: 'Top view of a lathe tool facing the end of a bar, showing feed direction from outside to centre, tool at centre height and the finished face, labelled', caption: 'Facing on a lathe' },
                {
                  type: 'list',
                  items: [
                    'Mount the work with as little overhang as practical and set the tool on the centre line with a facing tool or a turning tool angled slightly.',
                    'Lock the carriage so that it cannot move along the bed during the cut.',
                    'Set the speed for the largest diameter; the cutting speed falls as the tool approaches the centre.',
                    'Touch the tool to the end of the work, and set the cross slide dial or the compound as the reference for the depth of cut.',
                    'Take a rough cut across the face with a light depth (about 0.010 to 0.030 inch per pass) and use power cross feed if available.',
                    'Take a light finishing cut at a fine feed, with cutting fluid when needed, to get a smooth surface.',
                    'Measure the length; take more cuts as needed until the length is correct.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Facing problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Small nub or pip left at the centre', 'Tool is below centre or has too little clearance', 'Raise the tool to the centre line'],
                    ['Face is concave or convex (not flat)', 'Carriage not locked, tool deflection, loose gibs', 'Lock the carriage, check the gibs and reduce the cut'],
                    ['Chatter on the face', 'Overhang, speed too high or too much tool stick-out', 'Reduce overhang and tool stick-out, change speed and feed'],
                    ['Poor finish', 'Dull tool, feed too coarse, tool not sharp or on centre', 'Sharpen or replace the tool and reduce the feed'],
                    ['Work slips in the chuck', 'Chuck pressure too low or cut too heavy', 'Tighten the chuck and reduce the cut']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'A tool below centre leaves a pip at the centre when facing, and a tool above centre cuts a little short of the centre or rubs. If the question mentions a nub left in the middle of the face, the answer is that the tool is set too low.' }
              ]
            },
            {
              id: 'ch20-s2',
              title: 'Turning External Surfaces (13.02)',
              content: [
                { type: 'text', text: 'Turning reduces the outside diameter of the work as the tool feeds along the axis. Roughing removes most of the stock with heavy cuts and fast feed. Finishing takes one or two light cuts to bring the diameter to size and give the required surface finish. A trial cut is made and measured before the final cut.' },
                // { type: 'image', src: '/course-images/machinist/machinist-65-turning-operation.png', alt: 'Lathe tool turning a diameter with roughing pass, finishing pass, shoulder and depth of cut shown, with a micrometer measuring the result, labelled', caption: 'Turning external surfaces' },
                {
                  type: 'list',
                  items: [
                    'Face the end, centre drill if the tailstock is to be used, and set up the speed and feed for roughing.',
                    'Rough turn the diameter, leaving 0.010 to 0.030 inch (about 0.25 to 0.75 mm) for finishing.',
                    'Take a trial finishing cut a short distance (about 1/4 inch), stop the spindle, and measure the diameter with a micrometer.',
                    'Calculate the remaining stock and set the cross slide infeed to take off half that amount on the radius (remember that the diameter changes by twice the infeed).',
                    'Finish turn to size with a fine feed and high speed, leaving the tool in position and the carriage in the cut until the pass is complete.',
                    'Chamfer the edges, and deburr.',
                    'Check the diameter at both ends and the middle to confirm that the work is not tapered.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Turning operation', 'Description', 'Point to note'],
                  rows: [
                    ['Straight turning', 'Constant diameter along the length', 'Check for taper by measuring both ends'],
                    ['Shoulder turning', 'Step in the diameter with a square or radiused corner', 'Leave a radius at the inside corner to reduce stress; use a tool with a corner relief'],
                    ['Chamfering', 'Angle of about 45 degrees at an edge', 'Breaks the edge and eases assembly'],
                    ['Filleting and radius turning', 'Rounded corner', 'Use a radius tool or form tool'],
                    ['Turning between centres', 'Work supported on centres with a drive dog', 'Reverse the work end for end to turn the whole length']
                  ]
                },
                { type: 'text', text: 'Worked example: a bar measures 1.250 inch and must be turned to 1.000 inch. A trial cut leaves it at 1.012 inch. The remaining stock on the diameter is 0.012 inch, so the cross slide should be advanced 0.006 inch if the dial reads in radial movement, or 0.012 inch if the dial reads in diameter. The tool must come back to the same dial setting approached from the same direction to avoid backlash.' },
                { type: 'table', headers: ['Turning problem', 'Likely cause', 'Correction'], rows: [
                    ['Taper along the length', 'Tailstock out of line (between centres), headstock misaligned, work deflection, worn ways', 'Check tailstock alignment, support long work, check the setup for deflection'],
                    ['Chatter marks', 'Work not supported, tool overhang, wrong speed, dull tool', 'Add a steady rest or tailstock, shorten overhang, change speed'],
                    ['Poor surface finish', 'Dull tool, coarse feed, built-up edge', 'Sharpen the tool, reduce the feed, use cutting fluid'],
                    ['Oversize diameter', 'Backlash or a misread dial, tool wear', 'Approach the dial from one direction and check the micrometer'],
                    ['Work climbs or is pulled out of the chuck', 'Too heavy a cut, tool below centre or wrong holding', 'Reduce the cut and re-clamp']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Chips from turning steel can be long, hot and sharp. Use a chip breaker or step-feed to break the chips, wear safety glasses, and never clear chips by hand. Use a brush or hook after the spindle has stopped.' },
                { type: 'callout', style: 'exam-tip', text: 'The standard measuring routine is: take a trial cut, stop the lathe, measure, then calculate the remaining stock. The infeed is half the diameter change when the dial reads radially. Leave the tool where it is when you stop the spindle for measuring so that the setting is not lost.' }
              ]
            },
            {
              id: 'ch20-s3',
              title: 'Drilling, Boring and Reaming on a Lathe (13.03, 13.04 and 13.05)',
              content: [
                { type: 'text', text: 'Internal diameters are produced by drilling, boring and reaming. Drilling in the lathe makes the starting hole. Boring is a machining process that enlarges a round hole using a single point cutting tool. It corrects the position and straightness of a drilled hole and sets the hole to the finished diameter. Reaming then finishes the hole to a precise size and smooth surface.' },
                // { type: 'image', src: '/course-images/machinist/machinist-66-lathe-drill-bore-ream.png', alt: 'Cross-section sequence of a drill in the tailstock, a boring bar enlarging the hole, and a reamer finishing it, labelled', caption: 'Drilling, boring and reaming on a lathe' },
                {
                  type: 'table',
                  headers: ['Operation', 'Tool', 'Setup', 'Key point'],
                  rows: [
                    ['Centre drilling', 'Centre drill (combination drill and countersink)', 'In a drill chuck in the tailstock, face the end first', 'Starts the drill accurately and prevents walking'],
                    ['Drilling', 'Twist drill', 'Drill held in the tailstock chuck or a Morse taper; tailstock locked to the bed', 'Feed with the tailstock handwheel; peck to clear chips'],
                    ['Boring', 'Boring bar and insert', 'Bar held in the tool post, on centre or slightly above, with minimum overhang', 'Enlarges, trues and sizes the hole'],
                    ['Reaming', 'Chucking reamer', 'Held in the tailstock, usually in a floating holder', 'Hole is drilled and bored slightly undersize first']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Drilling: calculate the RPM for the drill diameter, apply cutting fluid, feed steadily, and back out often in deep holes. Use the tailstock quill graduations to control depth.',
                    'For large holes, drill a pilot hole first and then follow with the finish drill, to reduce thrust and wandering.',
                    'Boring: use the largest boring bar that fits the hole and keep the overhang as short as possible; the maximum overhang is about 4 times the bar diameter for a steel bar, and carbide bars can go longer.',
                    'Set the boring tool on the centre line or very slightly above it, and make sure the bar can clear the sides of the bore on the return.',
                    'Take a trial cut, measure the bore with a telescoping gauge, inside micrometer or bore gauge, and sneak up on the size.',
                    'Reaming: leave about 0.005 to 0.015 inch (0.1 to 0.4 mm) on small holes, run the lathe at about half the drilling speed, feed steadily at two to three times the drilling feed, and use plenty of cutting fluid.',
                    'Never reverse the spindle with the reamer in the hole.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Internal machining problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Bored hole is tapered', 'Bar deflection, tool wear, too heavy a cut', 'Use a stiffer bar, reduce overhang and take a light spring pass'],
                    ['Chatter in the bore', 'Bar too long, speed too high', 'Shorten overhang, use a larger bar, change speed'],
                    ['Bell-mouthed bore (larger at the entry)', 'Bar deflecting away at the end of the cut or tool wear', 'Use a stiffer setup'],
                    ['Drilled hole is oversize or off centre', 'Drill off centre or lips uneven, tailstock out of line', 'Centre drill first, regrind the drill, check tailstock alignment'],
                    ['Reamer leaves a poor finish', 'Dull reamer, speed too high, not enough cutting fluid', 'Use a slower speed and more fluid'],
                    ['Hole is undersize after boring', 'Dial misread or heat expansion', 'Allow the work to cool and re-measure']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A drill that grabs in the tailstock can pull the tailstock off the bed or spin the chuck from the quill. Lock the tailstock to the bed, clear chips often, and keep your hand off the chuck. Never hold the drill chuck by hand to stop it from turning.' },
                { type: 'callout', style: 'exam-tip', text: 'Boring corrects the position and straightness of a drilled hole, while a reamer follows the existing hole. If the question asks which operation corrects a hole that is off centre or crooked, the answer is boring.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 21 — TAPERS, KNURLING, GROOVING AND PARTING
        // ============================================================
        {
          id: 'ch-21',
          number: 21,
          title: 'Turning Tapers, Knurling, Grooving and Parting Off',
          subtitle: 'Taper calculations and methods, knurling, grooving and parting off the workpiece (Sub-tasks 13.06, 13.07, 13.08 and 13.10)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch21-s1',
              title: 'Turning Tapers (13.06)',
              content: [
                { type: 'text', text: 'A taper is a gradual change in diameter along the length of a part. Tapers are used for tool holding (such as Morse tapers), for self-locking fits, and for sealing. Taper is described as taper per inch (or per foot), as an included angle, or as a half angle (the angle between one side and the centre line).' },
                // { type: 'image', src: '/course-images/machinist/machinist-67-taper-methods.png', alt: 'Three-panel diagram: compound rest set to half the taper angle, tailstock set-over, and a taper attachment, each labelled with the setting direction', caption: 'Methods of turning tapers' },
                {
                  type: 'table',
                  headers: ['Taper quantity', 'Formula', 'Example (large diameter 1.000, small diameter 0.750, length 4.000 inch)'],
                  rows: [
                    ['Taper per inch', '(D minus d) divided by L', '0.250 divided by 4.000 = 0.0625 inch per inch'],
                    ['Taper per foot', 'Taper per inch times 12', '0.0625 times 12 = 0.750 inch per foot'],
                    ['Half angle', 'Tangent of half angle = (D minus d) divided by 2L', '0.125 divided by 4 = 0.03125, so the half angle is about 1.79 degrees'],
                    ['Included angle', 'Twice the half angle', 'About 3.58 degrees'],
                    ['Missing small diameter', 'd = D minus (taper per inch times L)', '1.000 minus (0.0625 times 4) = 0.750 inch']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Method', 'How it works', 'Best for', 'Limitation'],
                  rows: [
                    ['Compound rest set over', 'Swivel the compound to the half angle and feed by hand with the compound handle', 'Short steep tapers and bevels, internal and external', 'Length of the taper limited by the travel of the compound'],
                    ['Tailstock set-over', 'Offset the tailstock so that the work is turned between centres at an angle', 'Long shallow tapers on work between centres', 'Cannot be used for internal tapers; centres wear'],
                    ['Taper attachment', 'A guide bar makes the cross slide follow the taper angle while the carriage feeds', 'Long accurate tapers and repeat work, internal and external', 'Need the attachment; set to the taper per foot or angle'],
                    ['Form tool', 'Ground to the taper angle and plunged', 'Short tapers and chamfers', 'Chatter on wide tapers'],
                    ['Taper reamer', 'Finishes an internal taper', 'Standard tapers such as Morse', 'Drill or bore close to the size first'],
                    ['CNC lathe', 'Programmed path', 'Production', 'Not on a conventional lathe']
                  ]
                },
                { type: 'text', text: 'Tailstock set-over calculation: when a taper is cut over only part of the work, the offset equals the overall length of the work times (D minus d) divided by twice the length of the taper. If the taper runs the full length of the work, the offset is simply half of (D minus d). Worked example: a taper from 1.000 to 0.750 inch over a 4 inch section in a bar that is 8 inches long needs an offset of 8 times 0.250 divided by (2 times 4), which is 0.250 inch.' },
                { type: 'text', text: 'Common standard tapers are the Morse taper (about 5/8 inch per foot, used in lathe and drill press spindles and tailstock quills), the Jacobs taper (used for drill chucks), the Brown and Sharpe taper (about 1/2 inch per foot) and the steep machine taper (3.5 inches per foot, used in milling machine spindles). Taper must be tested by fit with a gauge or the mating part, because a taper that measures the right angle can still be wrong in diameter.' },
                {
                  type: 'list',
                  items: [
                    'Calculate the taper per inch and the half angle from the drawing dimensions.',
                    'Choose the method: compound for a short steep taper, tailstock set-over or taper attachment for a long shallow taper.',
                    'Set the tool exactly on centre; a tool above or below centre makes the taper inaccurate.',
                    'Set the angle or offset, and take a light trial cut.',
                    'Check the taper with a micrometer at two points, with a taper gauge, or with layout dye and the mating part (the contact pattern shows the fit).',
                    'Adjust the setting a little at a time, and take the finish cut.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'The compound rest angle must be set precisely, and the compound and cross slide gibs should be adjusted to eliminate play. Make sure the compound is locked and that the tool clears the chuck when it is run at the end of the cut.' },
                { type: 'callout', style: 'exam-tip', text: 'Remember the two taper formulas: taper per inch is (D minus d) divided by L, and the half angle comes from tan of the half angle equals (D minus d) divided by 2L. The compound is set to the half angle, not the full included angle.' }
              ]
            },
            {
              id: 'ch21-s2',
              title: 'Knurling (13.07)',
              content: [
                { type: 'text', text: 'Knurling uses a hardened tool with patterned wheels to press a regular pattern onto the diameter of a workpiece in a lathe. It does not cut: it displaces metal and raises the diameter slightly. Knurling gives a grip on handles, thumbscrews and tool shanks, and can also be used to build up a worn surface for a press fit.' },
                // { type: 'image', src: '/course-images/machinist/machinist-68-knurling.png', alt: 'Straight and diamond knurl patterns on a cylinder, a push-type knurling tool with two wheels pressing on the work, labelled', caption: 'Knurling patterns and tools' },
                {
                  type: 'table',
                  headers: ['Knurl pattern or pitch', 'Description', 'Use'],
                  rows: [
                    ['Straight', 'Parallel ridges along the axis', 'Grips and gears; resists twisting'],
                    ['Diamond', 'Crossing right-hand and left-hand ridges', 'Most common pattern for handles and knobs'],
                    ['Coarse (about 14 TPI)', 'Large pattern', 'Large handles and heavy work'],
                    ['Medium (about 21 TPI)', 'General pattern', 'General purpose'],
                    ['Fine (about 33 TPI)', 'Fine pattern', 'Small diameters and finishing']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Knurling tool', 'How it works', 'Notes'],
                  rows: [
                    ['Push (bump) knurl holder', 'Rolls pressed into the work; the tool is fed in until the pattern forms', 'Needs a rigid setup and more force; best for small diameters'],
                    ['Cut (scissor) knurl holder', 'Two wheels pinch the work from opposite sides', 'Reduces the load on the spindle; better for long and slender work'],
                    ['Radial knurler', 'Fed into the work like a form tool', 'Short knurls']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Turn the diameter slightly under the finished size, because knurling raises the outside diameter.',
                    'Set the knurling tool square to the work with the centre of the rolls at centre height.',
                    'Run the lathe at a slow speed, about one quarter to one half of normal turning speed, with a medium feed and plenty of cutting oil.',
                    'Start the knurl at the end of the work, press firmly until the pattern has been formed to about a full depth, then engage the feed.',
                    'Check that the pattern is tracking properly in the first revolutions; if it is double tracking, back off, correct the diameter and start again.',
                    'Brush chips away and clean the rolls to avoid damaging the pattern.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Do not touch the knurl or the work while the lathe is turning. Knurling needs high pressure, so make sure the work is well supported with the tailstock to avoid bending or springing out of the chuck.' },
                { type: 'callout', style: 'exam-tip', text: 'A badly formed (double-tracked) knurl usually means the diameter is wrong for the pitch of the knurl. Remember that the knurled diameter ends up slightly larger than the turned diameter, so leave the finish size allowance.' }
              ]
            },
            {
              id: 'ch21-s3',
              title: 'Cutting Grooves and Parting Off the Workpiece (13.08 and 13.10)',
              content: [
                { type: 'text', text: 'Grooving cuts a narrow channel in the outside, inside or face of the work, for O-rings, retaining rings, thread relief and undercuts. Parting off cuts the finished part from the bar. Both use narrow blades that cut with the full width of the tool, so cutting forces are high relative to the strength of the blade, and chatter and breakage are common.' },
                // { type: 'image', src: '/course-images/machinist/machinist-69-grooving-parting.png', alt: 'Lathe parting tool cutting off a bar at centre height with minimal overhang, groove shapes (square, round, V), coolant applied, labelled', caption: 'Grooving and parting off' },
                {
                  type: 'table',
                  headers: ['Operation', 'Tool', 'Key points'],
                  rows: [
                    ['External groove', 'Grooving tool ground to the groove width', 'Plunge with the cross slide at a slow, steady feed; use fluid'],
                    ['Internal groove', 'Internal grooving bar', 'Needs a rigid, short bar; check the clearance'],
                    ['Face groove', 'Face grooving tool', 'The tool must be shaped to clear the curve of the groove'],
                    ['Thread relief groove (undercut)', 'Narrow grooving tool', 'Allows the thread tool to run out at the end of the thread'],
                    ['O-ring or retaining ring groove', 'Tool ground to the specified width and depth', 'Check the width and diameter with the specified gauges'],
                    ['Parting off', 'Parting blade (narrow, with relief on the sides)', 'Set exactly on centre and square to the work']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Set the tool on centre and perpendicular to the work; a parting tool that is off centre or crooked will deflect and break.',
                    'Keep the blade overhang as short as possible, only slightly more than the radius of the work.',
                    'Run at a slower speed than for plain turning, about half the turning speed, and use plenty of cutting fluid.',
                    'Feed steadily; hesitation causes work hardening and chatter. Use power feed if available, or a firm, constant hand feed.',
                    'Cut as close to the chuck as practical to keep the work rigid, and support long work with a tailstock if needed.',
                    'Withdraw the blade occasionally in deep cuts to clear chips.',
                    'When the work is about to be parted, reduce the feed and support the work with a hand, cloth or tray so that it does not fall onto the ways.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Grooving or parting problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Blade breaks', 'Tool not on centre, overhang too long, feed too heavy or hesitation', 'Set on centre, shorten overhang, feed steadily'],
                    ['Chatter', 'Speed too high, loose gibs, overhang', 'Reduce speed, adjust gibs, shorten overhang'],
                    ['Part has a pip or nub at the cut-off end', 'Tool is slightly off centre', 'Reset the tool to centre'],
                    ['Blade wanders or the cut is crooked', 'Blade not square or work not supported', 'Square the tool, support the work'],
                    ['Groove is wider than the tool', 'Chatter or deflection', 'Reduce feed and improve rigidity'],
                    ['Chips packed in the groove', 'No fluid or too heavy a feed', 'Use fluid and back out to clear chips']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'The part can be thrown or can fall when parted off. Make sure the chuck guard is closed if fitted, stand to one side, and never grab the part as it parts. Keep a tray or a cloth under the work to catch it. Long bar stock sticking out past the headstock must be supported and marked.' },
                { type: 'callout', style: 'exam-tip', text: 'For parting off remember three points: set on centre, keep the overhang short, and run the speed at about half of the turning speed with a steady feed. If the question asks why the part has a small pip, the answer is that the tool was not exactly on centre.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 22 — CUTTING THREADS ON A LATHE
        // ============================================================
        {
          id: 'ch-22',
          number: 22,
          title: 'Cutting Threads on a Conventional Lathe',
          subtitle: 'Thread forms, calculations, setup, cutting and checking threads (Sub-task 13.09)',
          isFree: false,
          estimatedMinutes: 55,

          sections: [
            {
              id: 'ch22-s1',
              title: 'Thread Terms and Thread Forms',
              content: [
                { type: 'text', text: 'Cutting threads on a lathe uses the leadscrew to move the tool a fixed distance for each turn of the spindle. The gearbox sets that distance so that the tool cuts a helix of the correct pitch. Because the tool must follow the same path on every pass, the half-nut stays engaged and the tool is retracted and returned between cuts.' },
                // { type: 'image', src: '/course-images/machinist/machinist-70-thread-nomenclature.png', alt: 'Cross-section of a 60 degree unified thread showing major diameter, minor diameter, pitch, crest, root, flank, thread angle and depth, labelled', caption: 'Thread nomenclature' },
                {
                  type: 'table',
                  headers: ['Thread term', 'Meaning'],
                  rows: [
                    ['Major diameter', 'Largest diameter of the thread (outside diameter of an external thread)'],
                    ['Minor diameter', 'Smallest diameter of the thread (root of an external thread)'],
                    ['Pitch diameter', 'Diameter of an imaginary cylinder where the thread width equals the space width; the critical diameter for fit'],
                    ['Pitch', 'Distance from a point on one thread to the same point on the next; for inch threads it is 1 divided by threads per inch'],
                    ['Lead', 'Distance a thread advances in one turn; lead equals pitch for a single start thread, and pitch times the number of starts for multi-start threads'],
                    ['Thread depth', 'Distance from the crest to the root'],
                    ['Crest and root', 'The top and the bottom of the thread form'],
                    ['Flank', 'The side of the thread between crest and root'],
                    ['Thread angle', 'Included angle between the flanks; 60 degrees for unified and metric threads, 29 degrees for Acme'],
                    ['Class of fit', 'Tolerance grade, such as 2A and 2B (general purpose) or 3A and 3B (close fit); A is for external threads and B for internal threads']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Thread form', 'Angle', 'Typical use'],
                  rows: [
                    ['Unified (UNC coarse, UNF fine)', '60 degrees', 'General fasteners in inch dimensions'],
                    ['ISO metric (M)', '60 degrees', 'General fasteners in metric dimensions'],
                    ['Acme', '29 degrees', 'Leadscrews and power transmission screws'],
                    ['Square', '0 degrees on the flank', 'Power screws; hard to cut and wear'],
                    ['Buttress', '45 and 7 degrees (one flank nearly square)', 'Heavy loads in one direction'],
                    ['NPT pipe thread', '60 degrees, tapered about 3/4 inch per foot on the diameter', 'Pipe fittings that seal on the taper']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Pitch and lead are not always the same. On a single start thread they are equal. On a double start thread, the lead is twice the pitch. If a question gives a lead and the number of starts, find the pitch by dividing the lead by the number of starts.' }
              ]
            },
            {
              id: 'ch22-s2',
              title: 'Thread Calculations',
              content: [
                { type: 'text', text: 'For a 60 degree unified or metric thread, the basic thread depth is about 0.65 times the pitch (0.6495 times the pitch). The pitch is one divided by the number of threads per inch for inch threads, and is stated directly for metric threads. The minor diameter of an external thread is approximately the major diameter minus twice the thread depth.' },
                // { type: 'image', src: '/course-images/machinist/machinist-71-thread-calculations.png', alt: 'Graphic showing the formulas for pitch from threads per inch and thread depth from pitch, applied to a worked example on a thread cross-section, labelled', caption: 'Thread calculation reference' },
                {
                  type: 'table',
                  headers: ['Thread', 'Pitch', 'Thread depth (0.6495 times pitch)', 'Approximate minor diameter'],
                  rows: [
                    ['1/2-13 UNC', '1/13 = 0.0769 inch', '0.050 inch', '0.500 minus 0.100 = 0.400 inch'],
                    ['3/8-16 UNC', '1/16 = 0.0625 inch', '0.041 inch', '0.375 minus 0.081 = 0.294 inch'],
                    ['1/4-20 UNC', '1/20 = 0.050 inch', '0.032 inch', '0.250 minus 0.065 = 0.185 inch'],
                    ['M10 x 1.5', '1.5 mm', '0.974 mm', '10 minus 1.95 = 8.05 mm'],
                    ['M12 x 1.75', '1.75 mm', '1.137 mm', '12 minus 2.27 = 9.73 mm']
                  ]
                },
                { type: 'text', text: 'When the compound is set to about 29 degrees and used for infeed, the tool cuts mainly on its leading edge, which gives a freer cut and cleaner thread. Because the compound moves at an angle, the compound infeed distance is greater than the thread depth: it equals the depth divided by the cosine of 29 degrees, or about 1.14 times the depth. Worked example: a 1/2-13 thread has a depth of 0.050 inch, so the total compound infeed is about 0.057 inch. Cut this in several passes, taking a smaller infeed on each pass, with the last passes at about 0.001 to 0.002 inch.' },
                { type: 'text', text: 'The three-wire method checks the pitch diameter. Three wires of equal size are placed in the thread grooves, two on one side and one on the other, and the distance over the wires (M) is measured with a micrometer. For a 60 degree thread, the best wire size is 0.57735 times the pitch, and M equals the pitch diameter plus three times the wire size minus 1.5155 times the pitch. Rearranged, the pitch diameter equals M minus three times the wire size plus 1.5155 times the pitch. Worked example: a 1/2-13 thread has a pitch of 0.0769 and a best wire size of 0.0444. For a pitch diameter of 0.4500, the measurement over the wires is 0.4500 plus 3 times 0.0444 (0.1332) minus 1.5155 times 0.0769 (0.1166), which is about 0.4666 inch.' },
                { type: 'callout', style: 'exam-tip', text: 'The best wire size for a 60 degree thread is 0.57735 times the pitch, and the thread depth is about 0.65 times the pitch. Pi is given as 3.1416 on the exam, and the formulas list is provided, but you must know how to apply them in order.' }
              ]
            },
            {
              id: 'ch22-s3',
              title: 'Setting Up and Cutting Threads on the Lathe',
              content: [
                { type: 'text', text: 'Thread cutting needs a careful setup: the work diameter, the thread tool, the gearbox settings, the speed, the infeed and the way the half-nut is engaged. A thread is not cut in one pass. It is cut in a series of passes, each slightly deeper, until the thread fits its gauge or the mating part.' },
                // { type: 'image', src: '/course-images/machinist/machinist-72-lathe-threading.png', alt: 'Lathe thread tool at 60 degrees set square to the work with a centre gauge, compound rest at 29.5 degrees for infeed, threading dial engagement, labelled', caption: 'Cutting a thread on a lathe' },
                {
                  type: 'list',
                  items: [
                    'Turn the work to the major diameter (slightly under for external threads) and chamfer the end; cut a thread relief groove if the thread runs up to a shoulder.',
                    'Set the quick-change gearbox to the threads per inch or the pitch using the chart on the lathe; set the leadscrew direction for a right-hand thread.',
                    'Set the spindle to a low speed, about one quarter to one third of turning speed (for example 50 to 100 RPM for steel), so that the tool can be withdrawn on time.',
                    'Mount the 60 degree thread tool on centre and square to the work using a centre gauge (fishtail), and set the compound to about 29 degrees.',
                    'Touch the tool to the work and set the cross slide and compound dials to zero.',
                    'Engage the half-nut at the correct line on the thread dial indicator (follow the chart), cut a light scratch pass, and check the pitch with a thread pitch gauge.',
                    'Take successive passes: at the end of each cut withdraw the cross slide, disengage the half-nut or reverse the spindle to return, reset the cross slide and add compound infeed.',
                    'Reduce the infeed as the thread nears full depth, take spring passes, and check the fit with a gauge, ring or nut.',
                    'Chamfer or deburr the crest and clean the thread.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Threading method', 'Description', 'Notes'],
                  rows: [
                    ['Straight infeed', 'Feed the tool in with the cross slide only', 'Cuts on both flanks; high cutting force; used for fine pitch threads'],
                    ['Compound (flank) infeed at 29 degrees', 'Feed with the compound so that the tool cuts mainly on its leading flank', 'Better chip control; the most common method for coarse threads on a conventional lathe'],
                    ['Modified compound (alternating)', 'Feed with the compound but alternate small infeeds from the cross slide', 'Gives clean flanks on both sides'],
                    ['Tapping and die threading on a lathe', 'Use a tap in the tailstock or a die in a holder', 'For small threads; hold the tap or die square to the work']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Thread problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Wrong pitch', 'Gearbox set incorrectly', 'Re-check the chart and set the correct levers'],
                    ['Thread leans or is one sided', 'Tool not square to the work', 'Reset using a centre gauge'],
                    ['Torn or rough thread', 'Tool dull, not on centre, speed too high, no cutting oil', 'Sharpen, reset the height, slow the speed and use oil'],
                    ['Thread too shallow or too deep', 'Dial not zeroed, depth miscalculated', 'Recalculate the depth and reset the dial'],
                    ['Double thread or crossed thread', 'Half-nut engaged at the wrong point on the thread dial', 'Follow the dial chart or leave the half-nut engaged'],
                    ['Thread too loose or too tight', 'Pitch diameter oversize or undersize', 'Measure with thread micrometer or wires and adjust'],
                    ['Tool crashes into the shoulder', 'Late withdrawal at the end of the pass', 'Use a relief groove, slower speed and a stop']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Checking tool', 'Checks', 'Note'],
                  rows: [
                    ['Thread pitch gauge (screw pitch gauge)', 'Pitch and thread form', 'Quick check for the correct pitch'],
                    ['Mating nut or internal thread', 'General fit', 'Should turn on freely without play'],
                    ['Thread ring gauge (Go and No-Go)', 'Fit of an external thread', 'Go must turn on; No-Go must not'],
                    ['Thread plug gauge', 'Fit of an internal thread', 'Go must enter; No-Go must not'],
                    ['Thread micrometer', 'Pitch diameter', 'Matched to the thread pitch range'],
                    ['Three-wire method', 'Pitch diameter', 'Most accurate shop method with a micrometer']
                  ]
                },
                { type: 'text', text: 'Internal threads are cut by boring the hole to the minor diameter and cutting with an internal threading tool on a boring bar. The tool cuts on the far side of the hole, and the infeed is toward the operator, so that the tool moves away from the centre of the hole. The same principles of speed, infeed and gauging apply, but the setup is less rigid and the clearance is tight, so use light cuts.' },
                { type: 'callout', style: 'warning', text: 'Threading at high speed is dangerous because the tool can crash into the chuck or the shoulder. Use a low spindle speed, mark or stop the carriage, and keep one hand ready on the half-nut lever and the stop switch. Never reach over the work to feel the thread while the spindle is turning.' },
                { type: 'callout', style: 'exam-tip', text: 'On the exam, remember: slow spindle, tool on centre and square with a centre gauge, compound at about 29 degrees, leave the half-nut engaged or use the thread dial, and check with a gauge. For a metric thread on an inch lathe, do not disengage the half-nut between passes; reverse the spindle to return the carriage.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-6',
      number: 6,
      title: 'Machines Using Conventional Milling Machines (MWA F)',
      description: 'Selecting and planning milling operations, work holding, cutters and accessories, setting up the workpiece, speeds and feeds, and operating the mill: surfaces, profiles and pockets, slots and keyways, gears and splines, drilling, reaming, tapping and boring.',
      weight: '28 questions (20.7% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 23 — MILLING MACHINE TYPES, PARTS AND PLANNING
        // ============================================================
        {
          id: 'ch-23',
          number: 23,
          title: 'Milling Machine Types, Parts and Planning Milling Operations',
          subtitle: 'Selecting the mill, understanding its axes and controls, and planning the operation (Sub-tasks 14.01 and 14.02)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch23-s1',
              title: 'Selecting Conventional Milling Machine Types (14.01)',
              content: [
                { type: 'text', text: 'A mill is a machine that holds the workpiece while a rotating cutter with single or multiple cutting edges cuts surfaces and contours. On a conventional mill the operator moves the table, saddle and knee (or the head) by handwheel or power feed. The right machine depends on the size and weight of the work, the cutters needed and the type of surface to be machined.' },
                // { type: 'image', src: '/course-images/machinist/machinist-73-mill-types.png', alt: 'Line-up of a vertical knee mill, horizontal mill, bed type mill, universal mill and turret mill, each labelled', caption: 'Types of milling machines' },
                {
                  type: 'table',
                  headers: ['Mill type', 'Description', 'Typical use'],
                  rows: [
                    ['Vertical knee mill', 'Spindle is vertical; head can often be swivelled; table moves on a knee', 'General purpose milling, drilling, boring and slotting; the most common conventional mill'],
                    ['Horizontal knee mill', 'Spindle is horizontal; cutters are mounted on an arbor with an arbor support', 'Slab milling, gang milling, side milling and heavy cuts'],
                    ['Universal mill', 'Horizontal mill whose table swivels', 'Helical work such as spiral flutes and gears'],
                    ['Bed mill', 'Table moves only horizontally on a fixed bed; the head moves up and down', 'Heavy and large workpieces'],
                    ['Ram or turret mill', 'Head on a ram that moves in and out; the head can be tilted', 'Flexible machine for angular and reach work'],
                    ['Planer mill and gantry mill', 'Very large machines with a moving bridge or table', 'Large castings and weldments'],
                    ['CNC machining centre', 'Program controlled mill with a tool changer', 'Production and complex shapes']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Axis', 'Movement on a vertical knee mill', 'Controlled by'],
                  rows: [
                    ['X axis', 'Left and right (longitudinal) movement of the table', 'Table handwheel or power feed'],
                    ['Y axis', 'In and out (cross) movement of the saddle', 'Saddle handwheel or power feed'],
                    ['Z axis', 'Up and down movement, by the knee or by the quill and head', 'Knee crank, quill feed handle or head']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'For a vertical mill, the X axis is the table travel, Y is the saddle travel toward and away from the operator, and Z is the vertical movement. Questions often give a direction of motion and ask for the axis, so learn these three before anything else.' }
              ]
            },
            {
              id: 'ch23-s2',
              title: 'Parts and Controls of the Milling Machine',
              content: [
                {
                  type: 'table',
                  headers: ['Part', 'Function', 'Notes'],
                  rows: [
                    ['Base and column', 'Support the machine and carry the knee and the head', 'The column face is the reference for the vertical travel'],
                    ['Knee', 'Supports the saddle and table and moves vertically on the column', 'Lock the knee before light cuts for rigidity'],
                    ['Saddle', 'Carries the table and moves in and out', 'Locks to keep the saddle from moving under cut'],
                    ['Table', 'Holds the vise, clamps and fixtures; T-slots hold the bolts', 'Keep clean; chips under a vise cause errors'],
                    ['Head and spindle', 'Carry the cutter drive; the spindle has a taper that holds the tool holder', 'Common tapers are R8 (held by a drawbar) and 7/24 steep taper such as NMTB 30 or 40'],
                    ['Quill and downfeed handle', 'Quill moves the spindle up and down for drilling and boring', 'Lock the quill for heavy milling cuts'],
                    ['Gibs and gib locks', 'Adjustable strips that remove play in the slides', 'Too tight and the slide binds; too loose and the cutter chatters'],
                    ['Handwheel dials', 'Show the movement of each axis, usually graduated in 0.001 inch', 'Many have 0.100 inch per revolution'],
                    ['Power feed', 'Moves the table at a set rate', 'Use for smooth, even finish and safer operation'],
                    ['Drawbar', 'Pulls the tool holder up into the spindle taper', 'Tighten firmly; do not overtighten'],
                    ['Digital readout (DRO)', 'Displays the position of each axis', 'Zero at a known position and check regularly']
                  ]
                },
                // { type: 'image', src: '/course-images/machinist/machinist-74-mill-parts.png', alt: 'Labelled diagram of a vertical knee mill identifying column, knee, saddle, table, spindle, quill, head, handwheels and power feed', caption: 'Parts of a vertical milling machine' },
                { type: 'text', text: 'Handwheel dials move the table by a set amount per division. A dial graduated in 0.001 inch moves the table 0.001 inch per division. Unlike the lathe, the movement on a mill is direct, not doubled, so 0.001 inch on the dial changes the cut by 0.001 inch. Backlash, the free movement in the screw and nut before the table moves, affects the dial reading. Always approach the final position from the same direction, and if you overshoot, back off a full turn and approach again.' },
                { type: 'callout', style: 'warning', text: 'Lock the axes that are not being used (for example the saddle and the knee when cutting along the table). An unlocked slide can move under the cutting force and spoil the work or break the cutter.' }
              ]
            },
            {
              id: 'ch23-s3',
              title: 'Planning Milling Operations and Cutting Direction (14.02)',
              content: [
                { type: 'text', text: 'A plan lists the operations, the order, the cutters, the work holding and the checks. A good plan machines the reference faces first, completes as many features as possible in one setup and leaves delicate or finishing cuts for the end. Read the drawing for tolerances, finishes, material, quantity and datums before starting.' },
                // { type: 'image', src: '/course-images/machinist/machinist-75-climb-vs-conventional.png', alt: 'Two side-by-side top views of an end mill cutting a slot edge, one showing climb milling and one showing conventional milling, with cutter rotation and table feed arrows and chip thickness shape, labelled', caption: 'Climb milling versus conventional milling' },
                {
                  type: 'list',
                  items: [
                    'Check the stock size, material and condition, and decide on the allowance to machine all faces.',
                    'Select the reference (datum) faces and plan the first setup so that they are machined first.',
                    'Plan the work holding: vise, clamps, fixtures, rotary table or dividing head.',
                    'Order the operations: face and square the stock, rough the main features, drill and bore, finish features, then deburr.',
                    'Select the cutters, speeds and feeds, and the coolant for each operation.',
                    'Plan the inspection points and the measuring tools needed.',
                    'Consider rigidity and chip clearance, especially in pockets and deep slots.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Planning point', 'Guideline', 'Reason'],
                  rows: [
                    ['Datum faces first', 'Mill the reference faces before cutting other features', 'All later dimensions depend on them'],
                    ['Rough before finish', 'Remove bulk stock first; leave about 0.010 to 0.030 inch for finishing', 'Allows stress to relax and gives a better finish and size'],
                    ['Fewest setups', 'Machine all features that share a datum in one setup', 'Re-clamping adds error'],
                    ['Largest practical cutter', 'Use the biggest cutter that fits the feature', 'More rigidity, faster cutting and a better finish'],
                    ['Drill before slotting and pocketing', 'Drill a start hole where a pocket will be machined', 'Gives chip clearance and a plunge start for the end mill'],
                    ['Finish features last', 'Finish thin walls and delicate features at the end', 'Avoids distortion and damage']
                  ]
                },
                { type: 'text', text: 'Cutting direction is one of the most important choices on a mill. In conventional (up) milling the cutter rotates against the direction of the feed. The chip starts very thin and gets thicker as the cutter leaves the work. In climb (down) milling the cutter rotates in the same direction as the feed. The chip starts thick and ends thin, which gives a better finish and longer tool life, but the cutter tends to pull the work into the cutter.' },
                {
                  type: 'table',
                  headers: ['Feature', 'Conventional (up) milling', 'Climb (down) milling'],
                  rows: [
                    ['Cutter rotation relative to feed', 'Opposes the feed', 'Same direction as the feed'],
                    ['Chip shape', 'Thin at the start and thick at the end', 'Thick at the start and thin at the end'],
                    ['Cutting force on the work', 'Tends to lift the work', 'Tends to press the work down onto the table'],
                    ['Backlash risk', 'Safe: backlash is taken up by the cutting force', 'Dangerous on machines with backlash: the cutter can pull the table into the cut'],
                    ['Surface finish', 'Fair; the cutter rubs at the start of the cut', 'Better'],
                    ['Typical use', 'Conventional manual machines, scale or hard skin on castings and forgings', 'CNC machines with ballscrews, and manual machines with backlash eliminators']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'On a manual mill with a leadscrew and backlash, climb milling can cause the cutter to grab the work and pull the table, breaking the cutter and possibly injuring the operator. Use conventional milling for roughing on manual machines unless the machine has a backlash eliminator, and take only light finishing cuts when climb milling.' },
                { type: 'callout', style: 'exam-tip', text: 'Remember the rule: feed against the rotation of the cutter is conventional milling, and feed with the rotation is climb milling. The usual exam answer for the safest method on a manual mill with backlash is conventional milling.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 24 — WORK HOLDING, CUTTING TOOLS AND ACCESSORIES
        // ============================================================
        {
          id: 'ch-24',
          number: 24,
          title: 'Milling Work Holding, Cutting Tools and Accessories',
          subtitle: 'Vises, clamps, cutters, tool holders, rotary tables and dividing heads (Sub-tasks 14.03, 14.04 and 14.05)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch24-s1',
              title: 'Setting Up Work Holding Devices (14.03)',
              content: [
                { type: 'text', text: 'Work holding on a mill must resist cutting forces in every direction. A mill cutter does not push the work in one direction like a lathe tool, so the work must be secure against pushing, pulling and lifting. A poor setup causes inaccurate parts, broken cutters and injuries.' },
                // { type: 'image', src: '/course-images/machinist/machinist-76-mill-work-holding.png', alt: 'Mill table with a machine vise, parallels, T-slot clamps with step blocks, a rotary table and an angle plate, each labelled', caption: 'Milling work holding' },
                {
                  type: 'table',
                  headers: ['Device', 'Description', 'Best used for', 'Key point'],
                  rows: [
                    ['Machine vise', 'Fixed and moving jaw on a base that bolts to the table', 'Square and rectangular parts and bar stock', 'Align the vise with a dial indicator; seat the work on parallels'],
                    ['Swivel base vise', 'Vise on a rotating base', 'Angled cuts', 'Lock the base and check the angle'],
                    ['Tilting or sine vise', 'Vise that tilts to a set angle', 'Compound angle surfaces', 'Set the angle with gauge blocks or a sine bar'],
                    ['Parallels', 'Ground steel bars of equal height', 'Raising and supporting the work in a vise or on the table', 'Check that both parallels are the same size and free of burrs'],
                    ['Clamps, T-bolts and step blocks', 'Hold the work directly to the table', 'Large or odd shapes', 'Bolt close to the work and keep the clamp level'],
                    ['Angle plate', 'Right angle plate bolted to the table', 'Work with faces at 90 degrees', 'Check squareness'],
                    ['V-blocks', 'Hold round work', 'Round bar and shafts, keyway cutting', 'Clamp firmly'],
                    ['Rotary table', 'Round table that rotates under the cutter', 'Arcs, circular slots, bolt hole circles and radii', 'Centre the table under the spindle'],
                    ['Dividing (indexing) head', 'Rotates the work a set angle between cuts', 'Gears, splines, hex and square sections', 'Set with a crank and index plate'],
                    ['Fixtures and soft jaws', 'Custom work holding for specific parts', 'Repeat parts and thin or delicate parts', 'Machine to suit the part']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Clean the table, the vise base and the parallels; a chip under a vise causes errors.',
                    'Mount the vise on the table with the keys in the T-slot, or bolt it down.',
                    'Align the fixed jaw with the table travel using a dial indicator (usually within 0.001 inch over the length of the jaw).',
                    'Seat the work on parallels, close the jaws and tap the work down with a soft hammer until the parallels cannot be moved by hand.',
                    'Check that enough of the work is in the vise to grip it firmly (at least about 1/4 inch or 6 mm, or about one third of its thickness), and that the cutter will clear the vise jaws.',
                    'For clamped work, place the bolt as close to the work as possible, and keep the clamp parallel to the table with the support block the same height as the work.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A workpiece that is held too lightly can be pulled out of the vise by the cutter and thrown. Check the work holding before every cut. Keep hands away from the cutter and never reach across a turning cutter.' },
                { type: 'callout', style: 'exam-tip', text: 'To align a vise, mount a dial indicator in the spindle or on the quill, touch it to the fixed jaw and move the table along the X axis. Adjust the vise until the indicator reading is the same at both ends of the jaw. The vise is then parallel to the table travel.' }
              ]
            },
            {
              id: 'ch24-s2',
              title: 'Milling Cutters and Tool Holders (14.04)',
              content: [
                { type: 'text', text: 'The cutter must suit the material, the operation and the machine. Cutters are made of high speed steel (HSS), cobalt HSS or carbide, and may be coated. Cutter geometry (the number of flutes, helix angle, rake and relief) affects how the chips form and clear. More flutes give a better finish but less chip space, and fewer flutes give more space and suit soft materials such as aluminum.' },
                // { type: 'image', src: '/course-images/machinist/machinist-77-milling-cutters.png', alt: 'Arranged milling cutters: end mill, ball nose end mill, face mill, fly cutter, shell mill, keyseat cutter, T-slot cutter, each labelled', caption: 'Milling cutters' },
                {
                  type: 'table',
                  headers: ['Cutter', 'Description', 'Typical use'],
                  rows: [
                    ['End mill (2, 3 or 4 flute)', 'Cutting edges on the end and the sides', 'Slots, pockets, profiles and shoulders; 2 or 3 flutes for aluminum, 4 or more for steel'],
                    ['Ball nose end mill', 'Rounded tip', 'Contours, fillets and 3D shapes'],
                    ['Bull nose end mill', 'Corner radius on the end', 'Pockets with rounded bottom corners'],
                    ['Roughing end mill', 'Serrated cutting edges', 'Fast removal of material with lower cutting force'],
                    ['Face mill (shell mill or insert face mill)', 'Large diameter cutter with inserts', 'Flat surfaces over large areas'],
                    ['Fly cutter', 'Single point cutter in a holder', 'Light surfacing cuts and a good finish on small areas'],
                    ['Slab mill (plain milling cutter)', 'Wide cylindrical cutter on an arbor', 'Flat surfaces on horizontal mills'],
                    ['Side and face cutter', 'Teeth on the sides and the periphery', 'Slots and straddle milling'],
                    ['Slitting saw', 'Very thin cutter', 'Cutting off and narrow slots'],
                    ['T-slot cutter', 'Head with a narrow neck', 'Machining T-slots after a slot has been cut'],
                    ['Dovetail cutter', 'Angled sides, usually 45 or 60 degrees', 'Dovetail slides'],
                    ['Woodruff keyseat cutter', 'Round cutter with a stem', 'Woodruff key slots in shafts'],
                    ['Angle and form cutters', 'Cutters with a profile', 'Chamfers, radii, gears and special shapes'],
                    ['Thread mill', 'Cutter with thread form', 'Cutting threads on a mill']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tool holder', 'Description', 'Notes'],
                  rows: [
                    ['R8 collet', 'Collet with an R8 taper, held by a drawbar', 'Common on knee mills; grips the shank and runs true'],
                    ['ER collet chuck', 'Collet chuck with a range of sizes', 'Good accuracy and range'],
                    ['End mill holder (Weldon flat)', 'Screw tightens onto a flat on the shank', 'Strong grip for heavy cuts; the shank must have a flat'],
                    ['Shell mill holder or arbor', 'Holds shell mills and face mills', 'Face of the cutter must seat against the holder face'],
                    ['Boring head', 'Adjustable head with a boring tool', 'Bores precisely to a set diameter'],
                    ['Drill chuck on an arbor', 'Holds drills and small tools', 'Not for heavy milling'],
                    ['Milling arbor with spacers', 'Holds slab mills and side cutters on a horizontal mill', 'Keep the arbor support close to the cutter']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Clean the spindle taper and the holder; a chip in the taper causes runout.',
                    'Install the cutter as far into the holder as practical so that the stick-out is short.',
                    'Fit the holder into the spindle, tighten the drawbar by hand and then snug with a wrench.',
                    'Check the cutter runout by turning the spindle by hand with an indicator if the cut is critical.',
                    'Do not use a drill chuck to hold an end mill for side cutting, because the cutter can pull out of the chuck.',
                    'Stop the spindle completely before changing a cutter, and wear gloves or hold the cutter with a rag to avoid cuts.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Cutters are sharp even when stopped. Handle them with a rag or cutter guard. Always stop the spindle and switch off the power before changing a cutter or tool holder. Keep the drawbar tight so that the holder cannot come loose at speed.' },
                { type: 'callout', style: 'exam-tip', text: 'Match the cutter to the material. Two and three flute end mills have large chip space for aluminum, and four-flute end mills give more strength and a better finish in steel. If the cutter is pulling out of its holder, use a holder that grips with a flat, such as a Weldon holder, or a collet.' }
              ]
            },
            {
              id: 'ch24-s3',
              title: 'Setting Up Milling Accessories (14.05)',
              content: [
                { type: 'text', text: 'Accessories extend what the mill can do or make setups quicker and more accurate. They must be properly mounted and aligned. Poorly set accessories cause inaccurate parts and damage.' },
                // { type: 'image', src: '/course-images/machinist/machinist-78-mill-accessories.png', alt: 'Rotary table, dividing head with tailstock, boring head, edge finder and tilting vise shown separately, labelled', caption: 'Milling accessories' },
                {
                  type: 'table',
                  headers: ['Accessory', 'Purpose', 'Setup point'],
                  rows: [
                    ['Rotary table', 'Machine arcs, circles and angular holes', 'Centre the table under the spindle with an indicator; lock the table before cutting'],
                    ['Dividing (indexing) head and tailstock', 'Divide a circle into equal parts for gears, splines and flats', 'Align the head with the table travel and support long work with the tailstock'],
                    ['Tilting head or tilting table', 'Machine angled surfaces', 'Set the angle with a protractor or sine bar and lock'],
                    ['Edge finder and centre finder', 'Locate the edge or centre of the work', 'Run at about 600 to 1000 RPM and touch lightly to the work'],
                    ['Wiggler (centre indicator)', 'Locate a punch mark or centre', 'Rotate and adjust until the tip runs true'],
                    ['Dial test indicator and height gauge', 'Align and measure', 'Zero on a known surface'],
                    ['Vise stop and stop block', 'Repeat position of parts', 'Lock firmly'],
                    ['Power feed unit', 'Even feed along an axis', 'Set the rate for the cut; stop before the vise or the end of the table'],
                    ['Coolant system', 'Cool and lubricate the cut and clear chips', 'Aim at the cutting edge; use a mist or flood'],
                    ['DRO', 'Display the position of each axis', 'Set the datum on a known edge and check it regularly']
                  ]
                },
                { type: 'text', text: 'An edge finder is a tool with a spinning tip that is held off-centre until it touches the work. The tip is typically 0.200 inch in diameter. When the tip just touches the edge, it jumps sideways (it kicks), and at that moment the spindle centre is 0.100 inch (half the tip diameter) from the edge of the work. Enter this 0.100 inch offset when setting the axis zero so that the zero sits on the edge itself. Run the edge finder at about 600 to 1000 RPM and approach the edge slowly.' },
                {
                  type: 'table',
                  headers: ['Rotary table and dividing head', 'Use', 'Note'],
                  rows: [
                    ['Rotary table, 90:1 worm ratio', 'One turn of the handwheel turns the table 4 degrees (360 divided by 90)', 'Handwheel dial usually reads in degrees and minutes'],
                    ['Dividing head, 40:1 ratio', 'One turn of the crank turns the work 9 degrees (360 divided by 40)', 'Used with an index plate and sector arms'],
                    ['Plain indexing', 'Number of crank turns equals 40 divided by the number of divisions', 'Example: 40 divided by 8 gives 5 turns for 8 divisions']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Remember the ratios: a typical dividing head is 40:1, so 40 turns of the crank gives one turn of the work, and each crank turn gives 9 degrees. A typical rotary table is 90:1, so each turn gives 4 degrees.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 25 — WORKPIECE SETUP, SPEEDS AND FEEDS
        // ============================================================
        {
          id: 'ch-25',
          number: 25,
          title: 'Setting Up the Workpiece, Speeds and Feeds on a Milling Machine',
          subtitle: 'Locating and mounting the work, setting datums, and calculating speeds, feeds and depth of cut (Sub-tasks 14.06 and 14.07)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch25-s1',
              title: 'Setting Up the Workpiece on a Conventional Milling Machine (14.06)',
              content: [
                { type: 'text', text: 'Setting up the workpiece means mounting it securely, squaring it to the machine axes, and locating the datum so that the cutter will remove the right amount of material in the right places. Squaring and datum setting are done carefully because every dimension that follows depends on them.' },
                // { type: 'image', src: '/course-images/machinist/machinist-79-mill-setup.png', alt: 'Dial indicator tramming the mill head square to the table, a vise being aligned with an indicator and an edge finder locating a workpiece edge, labelled', caption: 'Setting up a milling machine' },
                {
                  type: 'list',
                  items: [
                    'Clean the table and the work holding device, and remove burrs from the work.',
                    'Mount and align the vise or clamps; confirm that the work is square to the table travel.',
                    'Mount the work on parallels, with the surface to be cut standing above the jaws by enough that the cutter will not touch them.',
                    'Tram the head (check that the spindle is square to the table) when a flat surface must be machined with an end mill or a face mill.',
                    'Locate the edge or the centre of the work with an edge finder or an indicator, and set the axis zeros, including the offset of the edge finder.',
                    'Touch the cutter lightly to the top surface (use a thin paper strip or sound and chip) and set the Z axis zero.',
                    'Check clearances: the cutter, tool holder and spindle must clear the vise, clamps and the work at all points of the cut.',
                    'Check that all unused axes are locked, and turn the spindle by hand if possible to confirm clearance.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Setup check', 'Method', 'What it confirms'],
                  rows: [
                    ['Vise alignment', 'Dial indicator along the fixed jaw while moving the table', 'The jaw is parallel to the X axis'],
                    ['Head tramming', 'Indicator on an arm swept in a circle, or a tram bar', 'The spindle is square to the table, so a face mill makes a flat surface without scallops'],
                    ['Work seated on parallels', 'Tap down with a soft hammer and check the parallels cannot be moved by hand', 'The work is flat in the vise and not lifted'],
                    ['Edge location', 'Edge finder, paper feeler or indicator', 'Position of the work edge relative to the spindle centre'],
                    ['Centre location', 'Wiggler, indicator or centre finder', 'Position of a hole centre or the work centre'],
                    ['Clearance check', 'Move the table through the planned cut by hand with the spindle off', 'The cutter will not hit the vise or a clamp']
                  ]
                },
                { type: 'text', text: 'Setting up a rotary table or dividing head needs the same care. For a rotary table, find the centre of the table by indicating a centre plug or the bore, and set the X and Y zero to this centre. For a dividing head, align the head and tailstock with the table travel by indicating a bar between centres. Use the tailstock to support long work.' },
                { type: 'callout', style: 'exam-tip', text: 'The first step of every setup is to clean. A single chip under a vise or a parallel is a common cause of out-of-square parts. Next comes alignment, then datum setting, then clearance checking.' },
                { type: 'callout', style: 'warning', text: 'Check clamp and bolt positions before any cut and keep them clear of the cutter path. A cutter that hits a clamp can break and throw pieces. Use a cutter guard or shield, and wear safety glasses.' }
              ]
            },
            {
              id: 'ch25-s2',
              title: 'Selecting Conventional Milling Machine Speeds and Feeds (14.07)',
              content: [
                { type: 'text', text: 'Spindle speed is set in revolutions per minute (RPM) from the cutting speed for the material and cutter and from the cutter diameter. Feed on a mill is set as the table feed rate in inches per minute (or millimetres per minute). Feed per tooth (chip load) is the amount of material each cutting edge removes with each revolution. Depth of cut is how deep the cutter goes into the work, and width of cut (stepover) is how much of the cutter engages sideways.' },
                // { type: 'image', src: '/course-images/machinist/machinist-80-mill-speeds-feeds.png', alt: 'Diagram of a multi-tooth cutter with labels for RPM, number of teeth, chip load per tooth and table feed rate, and the feed rate formula with a worked example', caption: 'Milling speeds and feeds' },
                { type: 'text', text: 'The RPM formula in inch units is RPM equals cutting speed in feet per minute times 12, divided by pi times the cutter diameter in inches, or about 3.82 times cutting speed divided by diameter. In metric units, RPM equals cutting speed in metres per minute times 1000, divided by pi times the diameter in millimetres. Feed rate equals feed per tooth times the number of teeth times RPM. Time to cut equals the length of cut (including approach and overtravel) divided by the feed rate.' },
                {
                  type: 'table',
                  headers: ['Material', 'HSS cutter (ft/min)', 'Carbide cutter (ft/min)'],
                  rows: [
                    ['Low carbon steel', '80 to 100', '250 to 500'],
                    ['Medium carbon and alloy steel', '50 to 80', '200 to 400'],
                    ['Tool steel', '40 to 60', '150 to 300'],
                    ['Stainless steel', '40 to 60', '150 to 300'],
                    ['Cast iron', '50 to 80', '200 to 400'],
                    ['Brass and bronze', '150 to 300', '400 to 800'],
                    ['Aluminum', '200 to 400', '600 to 1500'],
                    ['Plastics', '200 to 500', '400 to 1000']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cutter (HSS end mill)', 'Feed per tooth in steel (inch)', 'Feed per tooth in aluminum (inch)'],
                  rows: [
                    ['1/8 to 1/4 inch diameter', '0.0005 to 0.0015', '0.001 to 0.003'],
                    ['1/4 to 1/2 inch diameter', '0.001 to 0.003', '0.002 to 0.005'],
                    ['1/2 to 1 inch diameter', '0.002 to 0.004', '0.003 to 0.007'],
                    ['Over 1 inch (face mill, shell mill)', '0.003 to 0.006', '0.004 to 0.010']
                  ]
                },
                { type: 'text', text: 'Worked example 1: a 3/4 inch four-flute HSS end mill in low carbon steel at 90 feet per minute. RPM equals 3.82 times 90 divided by 0.75, which is about 458 RPM. At a feed per tooth of 0.003 inch, the feed rate is 0.003 times 4 times 458, or about 5.5 inches per minute. Worked example 2: a 20 mm four-flute carbide end mill at 120 metres per minute. RPM equals 120 times 1000 divided by (3.1416 times 20), or about 1910 RPM. At 0.05 mm per tooth, the feed rate is 0.05 times 4 times 1910, or about 382 millimetres per minute. Worked example 3: a 6 inch cut with an approach of 0.5 inch at 5.5 inches per minute takes about 6.5 divided by 5.5, or about 1.2 minutes.' },
                {
                  type: 'table',
                  headers: ['Cut', 'Typical axial depth of cut', 'Typical radial depth or stepover', 'Notes'],
                  rows: [
                    ['Roughing with an HSS end mill', 'Up to about 1 times the diameter', 'About 0.25 to 0.5 times the diameter', 'Lower speed, heavy feed'],
                    ['Slotting with an end mill', 'Up to about 0.5 times the diameter in one pass', 'Full width of the cutter', 'Cut in steps to avoid breaking the cutter'],
                    ['Finishing with an end mill', 'Full depth of the feature', '0.010 to 0.030 inch', 'Higher speed, light feed'],
                    ['Face milling roughing', '0.050 to 0.150 inch', 'Cutter diameter about 1.25 to 1.5 times the width of the cut', 'Keep the cutter engaged on a part of its diameter'],
                    ['Face milling finishing', '0.005 to 0.020 inch', 'Same', 'Fine feed per tooth, sharp inserts']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Situation', 'Adjustment'],
                  rows: [
                    ['Larger cutter diameter', 'Lower the RPM to keep the same cutting speed'],
                    ['Harder material', 'Lower the cutting speed and the feed per tooth'],
                    ['Small diameter or long cutter', 'Reduce the feed and the depth to avoid cutter deflection and breakage'],
                    ['Chatter', 'Change the speed, reduce the depth or stick-out, and check the work holding'],
                    ['Poor finish', 'Reduce the feed per tooth, use a sharp cutter, and use coolant'],
                    ['Cutter dulls rapidly or chips are blue', 'Reduce the speed, check for coolant and cutter condition'],
                    ['Slotting', 'Reduce speed and feed because chip clearance is poor']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The cutting speeds and feed per tooth values here are typical trade values, and tool makers publish exact figures. For the exam, pi is given as 3.1416, so be ready to calculate RPM and feed rate. Feed rate depends on the number of teeth: a cutter with more flutes can feed faster at the same feed per tooth.' },
                { type: 'callout', style: 'warning', text: 'A cutter that is fed too fast can break, and a cutter that is fed too slow rubs and dulls. Keep a steady feed, do not stop the table feed while the cutter is turning in the cut, and never lower the cutter into the work while it is stationary.' }
              ]
            }
          ]
        }
    ,

        // ============================================================
        // CHAPTER 26 — MILLING SURFACES, PROFILES AND POCKETS
        // ============================================================
        {
          id: 'ch-26',
          number: 26,
          title: 'Milling Surfaces, Profiles and Pockets',
          subtitle: 'Face milling, squaring stock, milling contours, shoulders and pockets (Sub-tasks 15.01 and 15.02)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch26-s1',
              title: 'Milling Surfaces (15.01)',
              content: [
                { type: 'text', text: 'Surface milling produces flat surfaces that are parallel, square or at an angle to other surfaces. It is the first operation on most parts and sets the reference faces. The cutter can be a face mill, a shell mill, a fly cutter, an end mill or, on a horizontal mill, a slab mill. Surface quality depends on cutter condition, the squareness of the head, the rigidity of the setup and the feed per tooth.' },
                // { type: 'image', src: '/course-images/machinist/machinist-81-face-milling.png', alt: 'Face mill passing over a workpiece with cutter overlap, feed direction and the finished flat surface shown, with a fly cutter inset, labelled', caption: 'Milling a flat surface' },
                {
                  type: 'table',
                  headers: ['Surfacing method', 'Cutter', 'Best used for', 'Notes'],
                  rows: [
                    ['Face milling', 'Face mill or shell mill with inserts', 'Large flat surfaces with a good finish', 'The cutter cuts with its periphery and end; the head must be trammed'],
                    ['Fly cutting', 'Single point cutter in a holder', 'Light finishing cuts and a fine finish on small and medium areas', 'Slow feed; leaves a very flat surface'],
                    ['End milling a surface', 'End mill', 'Small areas, shoulders and steps', 'Leaves visible steps when stepped over; use a smaller stepover for a good finish'],
                    ['Slab (peripheral) milling', 'Plain milling cutter on an arbor', 'Wide flat surfaces on a horizontal mill', 'Heavy cuts possible; cutter is wider than the work'],
                    ['Straddle milling', 'Two side and face cutters on an arbor', 'Two parallel faces at the same time', 'Spacers set the distance between the cutters'],
                    ['Angular milling', 'Angle cutter, tilted head or tilted vise', 'Chamfers, bevels and angled faces', 'Set the angle precisely and check with a protractor']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Set the speed and feed for the cutter and the material, and select coolant.',
                    'Locate the top surface by touching the cutter to the work, then retract and set the depth with the dial or DRO.',
                    'Position the cutter so that it will engage the work with the proper chip direction, with a face mill set slightly off centre to the work.',
                    'Take a roughing cut leaving about 0.010 to 0.030 inch for finishing, using power feed if available.',
                    'Take a finishing cut at a higher speed and lower feed, then measure the surface and the thickness.',
                    'Deburr the edges and clean the surface before measuring.'
                  ]
                },
                {
                  type: 'text',
                  text: 'Squaring a block means machining it so that all six faces are flat, parallel and square. It gives a reference stock from which every later feature is machined. A typical sequence is: (1) mill one face flat (Face 1); (2) hold the part with Face 1 against the fixed jaw, with a round rod between the moving jaw and the part, and mill Face 2 square to Face 1; (3) place Face 2 down on parallels, with Face 1 still against the fixed jaw, and mill Face 3 parallel to Face 2 to size; (4) place Face 1 down on parallels, with Face 2 against the fixed jaw and the rod in place, and mill Face 4 parallel to Face 1 to size; (5) hold the part on end, square to the fixed jaw, and mill one end square, then turn it end for end and mill the other end to the finished length.'
                },
                {
                  type: 'table',
                  headers: ['Surface problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Scallops or tram marks across the surface', 'Head not square to the table', 'Tram the head and re-cut'],
                    ['Surface is not flat', 'Work not seated, vise distortion, light holding or cutter deflection', 'Seat the work on parallels and avoid overclamping; use light finishing passes'],
                    ['Chatter marks', 'Excess stick-out, speed too high, loose gibs or work holding', 'Reduce speed, shorten the cutter, tighten the gibs and re-clamp'],
                    ['Poor finish', 'Dull inserts, feed too heavy, wrong speed', 'Replace inserts, reduce feed, adjust speed'],
                    ['Part is not square', 'Burrs or chips on the faces, no rod between the jaw and work', 'Deburr and clean, use the rod'],
                    ['Part is tapered', 'Parallels of different size or vise jaw not parallel', 'Check the parallels and the jaw alignment']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Flying chips from face milling are hot and sharp. Use shields, wear safety glasses, and do not brush chips away with your hands. Stop the spindle before measuring or cleaning the work.' },
                { type: 'callout', style: 'exam-tip', text: 'To square stock, always deburr between operations and place a round rod between the moving jaw and the work. The rod ensures that the work is pressed against the fixed jaw, so the surface is square to the reference face and does not tilt.' }
              ]
            },
            {
              id: 'ch26-s2',
              title: 'Milling Profiles, Shoulders and Pockets (15.02)',
              content: [
                { type: 'text', text: 'A profile is an outline or contour on the outside of a part, such as a curved or angled edge. A shoulder is a step in the work. A pocket is a recess machined into the surface. These features are usually produced with end mills. Cutter choice, the order of the cuts and the way the cutter enters the work have a big effect on accuracy and tool life.' },
                // { type: 'image', src: '/course-images/machinist/machinist-82-profile-pocket-milling.png', alt: 'Top view of an end mill cutting a pocket with roughing passes and a finishing pass, an outside profile and a shoulder, with corner radius, labelled', caption: 'Milling profiles, shoulders and pockets' },
                {
                  type: 'list',
                  items: [
                    'Choose an end mill whose diameter is smaller than twice the smallest inside corner radius, and as large as practical for rigidity.',
                    'Rough the feature with a heavy cut, leaving about 0.010 to 0.020 inch on the walls and floor for finishing.',
                    'Take finishing cuts with a smaller stepover, a lower feed and a higher speed, and use the same cutter for all passes on a wall to keep the size consistent.',
                    'Enter pockets by plunging with a centre-cutting end mill, by ramping in at a shallow angle, or by drilling a start hole; a non-centre-cutting end mill must never be plunged.',
                    'Machine pockets by cutting around the inside, working from the centre outward, and keep chip clearance with coolant or air.',
                    'Finish inside corners with a radius equal to the cutter radius; any smaller radius needs a smaller cutter.',
                    'Measure the feature and adjust the final pass if necessary.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Feature', 'Cutter', 'Technique', 'Note'],
                  rows: [
                    ['Outside profile', 'End mill', 'Feed around the outline with conventional milling for roughing, then a light climb finishing pass if the machine allows', 'Leave a tab or stock for finishing; support the work'],
                    ['Shoulder or step', 'End mill (side cutting) or face mill', 'Mill the vertical wall with the side of the cutter and the floor with the end', 'Keep the depth within the cutter strength; use two passes for deep shoulders'],
                    ['Pocket', 'Centre-cutting end mill or roughing end mill', 'Plunge or ramp, rough out, then finish the walls and the floor', 'Corner radius equals the cutter radius'],
                    ['Slot (see next chapter)', 'End mill or side cutter', 'Cut slightly undersize and finish to width', 'Chips pack in a full slot'],
                    ['Angled profile', 'End mill, tilted vise or tilted head', 'Set the angle, then cut as a flat surface', 'Verify the angle with a protractor or sine bar'],
                    ['Radius or arc', 'End mill and rotary table or ball nose', 'Use the rotary table or coordinates to move around the arc', 'Center the rotary table first']
                  ]
                },
                { type: 'text', text: 'Cutter deflection is a major source of error in profile and pocket milling. A cutter bends away from the cut, so the wall can end up tapered, with the top of the wall wider than the bottom. Use the shortest, largest cutter that will reach, take a light final pass (called a spring pass) with no change in the setting, and measure the wall at the top and the bottom.' },
                {
                  type: 'table',
                  headers: ['Problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Wall is tapered', 'Cutter deflection', 'Use a shorter, stiffer cutter, reduce the stepover and take a spring pass'],
                    ['Cutter breaks while plunging', 'Non-centre-cutting end mill used, or feed too heavy', 'Pre-drill or ramp, and use a centre-cutting cutter'],
                    ['Chips packed in the pocket', 'No coolant or air, depth too heavy', 'Use air or coolant, reduce depth of cut and clear chips'],
                    ['Corner radius too large', 'Cutter too large', 'Use a smaller cutter to finish corners'],
                    ['Part vibrates or moves', 'Poor work holding, thin wall', 'Support the work and leave thin walls until the end'],
                    ['Surface finish on the wall is poor', 'Feed too heavy or cutter dull', 'Reduce feed, use a sharp cutter and finish with a light pass']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'A common question asks which cutter can plunge into the work. Only a centre-cutting end mill (one with teeth that reach the centre) can plunge. Otherwise, drill a hole first or ramp in at an angle. Also remember that the inside corner radius of a milled pocket cannot be smaller than the radius of the cutter.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 27 — SLOTS, GROOVES, KEYWAYS, GEARS AND SPLINES
        // ============================================================
        {
          id: 'ch-27',
          number: 27,
          title: 'Milling Slots, Grooves, Keyways, Gears and Splines',
          subtitle: 'Slot cutters, keyway calculations, indexing, gear cutting and splines (Sub-tasks 15.03 and 15.04)',
          isFree: false,
          estimatedMinutes: 55,

          sections: [
            {
              id: 'ch27-s1',
              title: 'Milling Slots, Grooves and Keyways (15.03)',
              content: [
                { type: 'text', text: 'A slot is a narrow channel with straight sides. A groove can be cut with a form cutter. A keyway or keyseat is a slot cut in a shaft or hub to hold a key. A slot can be cut with an end mill, a side and face cutter, a slitting saw, a T-slot cutter, a dovetail cutter or a Woodruff keyseat cutter, depending on the shape needed.' },
                // { type: 'image', src: '/course-images/machinist/machinist-83-slots-keyways.png', alt: 'Cross-sections of a straight slot, a Woodruff keyseat and a keyway in a shaft with a key installed, with a mill cutter for each, labelled', caption: 'Slots, grooves and keyways' },
                {
                  type: 'table',
                  headers: ['Slot or groove', 'Cutter', 'Method', 'Note'],
                  rows: [
                    ['Open or closed slot', 'End mill', 'Plunge or ramp, then cut along the slot; finish the width with a second pass', 'A slot cut with a cutter of exactly the slot width tends to be oversize, so use a smaller cutter and finish to width'],
                    ['Straight slot, deep', 'Side and face cutter', 'Mounted on an arbor, cut at the full width of the cutter', 'Common on horizontal mills'],
                    ['Narrow slot or cut-off', 'Slitting saw', 'Thin cutter, light feed, rigid setup', 'Slow speed and plenty of fluid; fragile cutter'],
                    ['T-slot', 'T-slot cutter', 'Cut a plain slot first with an end mill, then widen it with the T-slot cutter', 'Light feed, clear chips and use cutting fluid'],
                    ['Dovetail slot', 'Dovetail cutter', 'Cut a plain slot, then cut the angled sides', 'Use the dovetail cutter angle, usually 45 or 60 degrees'],
                    ['Woodruff keyseat', 'Woodruff keyseat cutter', 'Plunge the cutter to the specified depth in the shaft', 'The cutter diameter and width match the Woodruff key'],
                    ['Straight keyway in a shaft', 'End mill or side and face cutter', 'Centre the cutter on the shaft and cut to the key depth', 'Check the key fit']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Shaft diameter (inch)', 'Standard square key width (inch)'],
                  rows: [
                    ['1/2 to 9/16', '1/8'],
                    ['5/8 to 7/8', '3/16'],
                    ['15/16 to 1 1/4', '1/4'],
                    ['1 5/16 to 1 3/8', '5/16'],
                    ['1 7/16 to 1 3/4', '3/8']
                  ]
                },
                { type: 'text', text: 'A key is a small piece of steel that fits in a keyway in the shaft and in the hub to transmit torque. The keyway in the shaft is cut to half the height of the key (for a square key, half the width). When the depth is measured from the top of a round shaft at the keyway centre, an allowance must be added because the shaft surface curves away from the edges of the slot. The depth from the top of the shaft at the centre of the keyway is Y equals (D minus the square root of (D squared minus W squared)) divided by 2, plus T, where D is the shaft diameter, W is the keyway width and T is half the key height (the depth of the keyway at its side).' },
                { type: 'text', text: 'Worked example: a 1.000 inch shaft with a 1/4 inch square key. W equals 0.250 and T equals 0.125. The square root of (1.000 squared minus 0.250 squared) equals the square root of 0.9375, which is 0.9682. Y equals (1.000 minus 0.9682) divided by 2 plus 0.125, which is 0.0159 plus 0.125, or about 0.141 inch. The cutter is taken down 0.141 inch from the top of the shaft at the centre of the slot.' },
                {
                  type: 'list',
                  items: [
                    'Mount the shaft in a vise, V-blocks or between centres on the table and align it parallel to the table travel with an indicator.',
                    'Centre the cutter over the shaft using a wiggler, an indicator, a centre finder or by touching both sides of the shaft and splitting the difference.',
                    'Touch the cutter to the top of the shaft and set the depth to the calculated value.',
                    'Cut the keyway to the finished length, leaving the ends rounded if an end mill is used, or square if a side cutter is used.',
                    'Remove the burrs, test the key fit in the keyway and the hub, and check the depth.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Cutting a slot with an end mill has high chip load and poor chip clearance. Do not take a deep full-width cut in one pass. Use a lower feed, take cuts in steps, and clear chips with air or coolant to avoid breaking the cutter.' },
                { type: 'callout', style: 'exam-tip', text: 'A shaft diameter of 1 inch uses a 1/4 inch square key. The keyway depth is half the key height, plus a curve allowance. If the exam gives the formula, use it for the depth at the centre of the keyway on a round shaft.' }
              ]
            },
            {
              id: 'ch27-s2',
              title: 'Indexing and Dividing Head Calculations',
              content: [
                { type: 'text', text: 'Indexing divides a circle into equal parts, such as the teeth of a gear, the splines on a shaft or the flats on a bolt head. A dividing head holds the work and turns it a precise amount between cuts. A standard dividing head has a 40:1 worm gear ratio, so 40 turns of the crank turn the work once, and each turn of the crank turns the work 9 degrees. An index plate with rings of holes, and sector arms that mark off a fraction of a turn, are used to index fractions of a turn.' },
                // { type: 'image', src: '/course-images/machinist/machinist-84-indexing-head.png', alt: 'Dividing head with an index plate, crank and sector arms, and the simple indexing formula for 40 turns of the crank per spindle revolution, with a worked example, labelled', caption: 'Indexing with a dividing head' },
                {
                  type: 'table',
                  headers: ['Indexing method', 'Formula', 'Example'],
                  rows: [
                    ['Plain (simple) indexing', 'Crank turns equal 40 divided by the number of divisions (N)', '8 divisions: 40 divided by 8 equals 5 full turns'],
                    ['Plain indexing with a fraction', 'Express the answer as whole turns plus a fraction, and use a hole circle that is a multiple of the denominator', '24 divisions: 40 divided by 24 equals 1 2/3 turns, which is 1 turn plus 16 holes in a 24-hole circle'],
                    ['Angular indexing', 'Crank turns equal the angle in degrees divided by 9', '60 degrees: 60 divided by 9 equals 6 2/3 turns'],
                    ['Direct indexing', 'Spindle is turned directly using a plate on the spindle', 'Used for quick divisions such as 2, 3, 4, 6, 8, 12, 24'],
                    ['Differential indexing', 'Gears connect the spindle to the index plate for numbers that cannot be done by plain indexing', 'Used for odd numbers such as 67 or 97']
                  ]
                },
                { type: 'text', text: 'Worked example: 6 splines on a shaft. Crank turns equal 40 divided by 6, which is 6 2/3 turns. Use a hole circle that is a multiple of 3, such as 18 holes: 2/3 of 18 is 12 holes, so index 6 full turns and 12 holes in the 18-hole circle each time. The sector arms are set to span 12 holes (counting from the hole the pin is in), so that the pin can be moved to the correct hole without counting each time.' },
                { type: 'callout', style: 'exam-tip', text: 'Index plates and gear charts differ between makers, so the exam will give the information you need. Remember the basic rule for a 40:1 head: crank turns equal 40 divided by the number of divisions, and one crank turn equals 9 degrees of rotation.' }
              ]
            },
            {
              id: 'ch27-s3',
              title: 'Cutting Gears and Splines (15.04)',
              content: [
                { type: 'text', text: 'Gears and splines are cut on a mill with a dividing head. A spur gear is cut with a form milling cutter (an involute gear cutter) whose profile matches the tooth space. The blank is mounted on an arbor between the dividing head and the tailstock, and each tooth space is cut in turn. The cutter is chosen by the diametral pitch, the pressure angle and the number of teeth.' },
                // { type: 'image', src: '/course-images/machinist/machinist-85-gear-cutting.png', alt: 'Spur gear blank held on a dividing head with an involute gear cutter on an arbor, and a gear tooth with addendum, dedendum and pitch circle labelled', caption: 'Cutting gears and splines' },
                {
                  type: 'table',
                  headers: ['Gear term', 'Meaning', 'Formula (diametral pitch P, number of teeth N)'],
                  rows: [
                    ['Diametral pitch (P)', 'Number of teeth per inch of pitch diameter', 'P equals N divided by the pitch diameter'],
                    ['Pitch diameter (PD)', 'Diameter of the pitch circle where the gears mesh', 'PD equals N divided by P'],
                    ['Outside diameter (OD)', 'Diameter of the gear blank', 'OD equals (N plus 2) divided by P'],
                    ['Addendum', 'Height of the tooth above the pitch circle', 'Addendum equals 1 divided by P'],
                    ['Whole depth', 'Total depth of the tooth space (typical for a 20 degree full-depth tooth)', 'Whole depth is about 2.25 divided by P'],
                    ['Circular pitch', 'Distance along the pitch circle from one tooth to the next', 'Circular pitch equals pi divided by P'],
                    ['Pressure angle', 'Angle of the tooth profile, commonly 14.5 or 20 degrees', 'Cutter and gear must have the same pressure angle']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Involute gear cutter number', 'Cuts gears with this number of teeth'],
                  rows: [
                    ['No. 1', '135 teeth to a rack'],
                    ['No. 2', '55 to 134 teeth'],
                    ['No. 3', '35 to 54 teeth'],
                    ['No. 4', '26 to 34 teeth'],
                    ['No. 5', '21 to 25 teeth'],
                    ['No. 6', '17 to 20 teeth'],
                    ['No. 7', '14 to 16 teeth'],
                    ['No. 8', '12 to 13 teeth']
                  ]
                },
                { type: 'text', text: 'Worked example: a gear with 24 teeth and a diametral pitch of 8. The pitch diameter is 24 divided by 8, or 3.000 inches. The outside diameter (blank size) is (24 plus 2) divided by 8, or 3.250 inches. The whole depth is about 2.25 divided by 8, or 0.281 inch. The cutter is a No. 5 (21 to 25 teeth), and the dividing head crank turns per tooth are 40 divided by 24, which is 1 2/3 turns.' },
                {
                  type: 'list',
                  items: [
                    'Turn the blank to the outside diameter and bore it to fit the arbor.',
                    'Mount the blank on the arbor between the dividing head and the tailstock, and check the runout with a dial indicator.',
                    'Select the correct form cutter for the pitch, the pressure angle and the number of teeth, and mount it on the milling arbor.',
                    'Centre the cutter exactly over the axis of the gear blank with a centring gauge or by touching both sides.',
                    'Touch the cutter to the blank and set the depth, then cut the first tooth space in two or three passes at the specified depth.',
                    'Index to the next tooth, cut again, and repeat for all teeth; check the tooth thickness with a gear tooth vernier caliper.',
                    'Deburr the gear and check the tooth spacing at the first tooth after the last one to confirm the indexing.'
                  ]
                },
                { type: 'text', text: 'Splines are a series of equally spaced keys cut along a shaft or in a hub. External splines on a shaft are cut with a side and face cutter or an end mill and a dividing head. The number of splines sets the index setting (crank turns equal 40 divided by the number of splines). A spline shaft is cut by running the cutter down one side of each spline, indexing, and repeating until all the grooves are cut, taking the depth in stages.' },
                { type: 'callout', style: 'warning', text: 'Gear cutting involves long, continuous cuts with form cutters that have high cutting forces. Make sure the work is well supported at both ends, use a slow speed and feed, and keep guards in place. Never index the head while the cutter is still turning in the cut.' },
                { type: 'callout', style: 'exam-tip', text: 'The cutter number depends on the number of teeth, so the same pitch needs different cutters for different gear sizes. For a 24 tooth gear, use a No. 5. The blank diameter is (N plus 2) divided by P, and the indexing is 40 divided by N.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 28 — HOLE MAKING OPERATIONS ON THE MILL
        // ============================================================
        {
          id: 'ch-28',
          number: 28,
          title: 'Drilling, Reaming, Counterboring, Tapping and Boring on a Mill',
          subtitle: 'Hole location, drilling, reaming, countersinks, counterbores, tapping and boring heads (Sub-tasks 15.05 to 15.09)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch28-s1',
              title: 'Locating and Drilling Holes (15.05)',
              content: [
                { type: 'text', text: 'A milling machine drills holes more accurately than a drill press, because the table moves to precise positions and the spindle is rigid. Holes are located by coordinates measured from a datum, using the dials or DRO, and the tool is positioned over each hole location. The usual sequence is spot drill, drill and then finish.' },
                // { type: 'image', src: '/course-images/machinist/machinist-86-mill-hole-location.png', alt: 'Hole pattern layout on a plate with coordinate dimensions from a datum edge, a centre drill, and a digital readout showing X and Y positions, labelled', caption: 'Locating and drilling holes on a mill' },
                {
                  type: 'list',
                  items: [
                    'Set the datum (zero) on an edge or hole of the work and confirm the position with an indicator.',
                    'Calculate or read the coordinates of each hole from the drawing; set the X and Y position with the dials or the DRO.',
                    'Spot drill or centre drill each location to start the hole accurately.',
                    'Drill with the correct speed and feed for the drill size; peck deep holes and use cutting fluid.',
                    'Ream or bore holes that need a close tolerance, leaving the proper allowance.',
                    'Chamfer and deburr each hole.',
                    'Check hole sizes with a plug gauge or bore gauge and check the position with a caliper or a gauge pin.'
                  ]
                },
                { type: 'text', text: 'Holes on a circle, called a bolt hole circle (BHC), are located by calculating the coordinates of each hole from the centre of the circle. For a circle of radius R and holes at an angle A from the X axis, the X coordinate equals R times the cosine of A, and the Y coordinate equals R times the sine of A. The angle between holes equals 360 divided by the number of holes. Alternatively, a rotary table is used and each hole is positioned by turning the table.' },
                { type: 'text', text: 'Worked example: 6 holes on a 4.000 inch diameter bolt circle, centred on the origin and starting on the X axis. The radius is 2.000 and the angle between holes is 60 degrees. The coordinates are: (2.000, 0.000), (1.000, 1.732), (negative 1.000, 1.732), (negative 2.000, 0.000), (negative 1.000, negative 1.732) and (1.000, negative 1.732).' },
                {
                  type: 'table',
                  headers: ['Drilling problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Hole is off position', 'Drill walked, backlash in the dial, wrong datum', 'Spot drill first, approach from one direction and check the zero'],
                    ['Hole is oversize', 'Drill with uneven lips, spindle runout, loose work', 'Regrind the drill, check runout and secure the work'],
                    ['Drill breaks', 'Chips packed, feed too heavy or the work shifted', 'Peck drill, reduce the feed and clamp the work'],
                    ['Hole is not square to the surface', 'Head not trammed, work not seated', 'Tram the head and re-seat the work'],
                    ['Rough finish or burr on exit', 'Dull drill or no backing', 'Use a sharp drill and a backing parallel']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The Cartesian coordinates for a bolt hole circle use cosine for X and sine for Y. Memorize the angles for common patterns: 4 holes at 90 degrees, 6 holes at 60 degrees and 8 holes at 45 degrees. The exam gives the formulas, but you must apply them to the right angle.' }
              ]
            },
            {
              id: 'ch28-s2',
              title: 'Reaming, Countersinks, Counterbores, Chamfers and Spot Faces (15.06 and 15.07)',
              content: [
                { type: 'text', text: 'Reaming finishes a hole to size and gives a good surface finish. Countersinks, counterbores, chamfers and spot faces shape the end of the hole. The same rules apply as on the drill press and the lathe: leave a small allowance for reaming, run reamers at about half the drilling speed with a heavier feed, run countersinks and counterbores at a much slower speed than drills, and use plenty of cutting fluid.' },
                // { type: 'image', src: '/course-images/machinist/machinist-87-mill-hole-finishing.png', alt: 'Cross-section sequence on a mill: spot drill, drill, ream and chamfer with a countersink, labelled', caption: 'Hole finishing sequence on a milling machine' },
                {
                  type: 'table',
                  headers: ['Operation', 'Tool', 'Setup point'],
                  rows: [
                    ['Reaming', 'Chucking reamer in a collet or floating holder', 'Drill or bore undersize by about 0.005 to 0.015 inch on small holes; do not reverse the spindle in the hole'],
                    ['Countersinking', 'Countersink, 82 degrees (inch) or 90 degrees (metric)', 'Use low speed and light feed to avoid chatter; cut to the depth of the screw head'],
                    ['Counterboring', 'Counterbore with a pilot, or an end mill', 'The pilot must fit the hole; set the depth to the head height plus a little clearance'],
                    ['Chamfering', 'Chamfer mill, countersink or spot drill', 'Break the edge of the hole by about 0.010 to 0.030 inch'],
                    ['Spot facing', 'Spot facer or end mill', 'Create a flat seat at 90 degrees to the hole for a bolt head or nut']
                  ]
                },
                { type: 'text', text: 'A counterbore can also be cut with an end mill by milling a pocket slightly larger than the screw head, using the position coordinates of the hole. This is useful when the counterbore diameter does not match a standard counterbore or the surface is uneven. The depth is controlled with the Z axis dial, and it is easy to check with a depth micrometer.' },
                { type: 'callout', style: 'exam-tip', text: 'For a socket head cap screw, the counterbore diameter is slightly larger than the screw head and the depth is slightly more than the head height, so the head sits below the surface. For a flat head screw, the countersink angle must match the screw: 82 degrees for inch screws and 90 degrees for metric.' }
              ]
            },
            {
              id: 'ch28-s3',
              title: 'Tapping on a Milling Machine (15.08)',
              content: [
                { type: 'text', text: 'Tapping cuts an internal thread in a drilled hole. On a mill, the hole is drilled and chamfered in the same setup, so the tap can be started square and in line with the hole. Tapping is done by hand with the spindle used as a guide, or with a tapping head that reverses the tap automatically, or on a CNC machine using a program. The tap drill size is the major diameter minus the pitch.' },
                // { type: 'image', src: '/course-images/machinist/machinist-88-mill-tapping.png', alt: 'Tap held in a tapping head on a mill spindle with a depth stop and tapping fluid, labelled with spindle, tapping head, tap and workpiece', caption: 'Tapping on a milling machine' },
                {
                  type: 'list',
                  items: [
                    'Drill the tap drill size and chamfer the hole in the same setup, without moving the work.',
                    'Switch off the spindle (or use the lowest speed with a tapping head), and fit the tap in a tap wrench.',
                    'Hold the tap square to the work by supporting its end with a centre in the spindle, then turn by hand through the first turns.',
                    'Use cutting fluid, turn forward about a half turn and back about a quarter turn to break the chip.',
                    'In blind holes, remove chips often and stop before the tap bottoms; a bottoming tap finishes the last threads.',
                    'Check the thread with a thread gauge or the mating screw.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tapping method', 'Description', 'Use'],
                  rows: [
                    ['Hand tapping with spindle alignment', 'Tap turned by a wrench, guided by a centre in the spindle', 'One-off holes, most accurate squareness'],
                    ['Tapping head with a reversing clutch', 'Head drives the tap forward and reverses when the spindle is raised', 'Production tapping of many holes'],
                    ['Rigid tapping on a CNC machine', 'Spindle and feed are synchronized', 'Production on a machining centre'],
                    ['Thread milling', 'A thread mill cuts the thread with a helical path', 'Large threads, hard materials, tight tolerances']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A broken tap is difficult to remove and can ruin the work. Never power tap on a manual mill without a tapping head, use the correct tap drill and plenty of cutting fluid, and clear chips often.' }
              ]
            },
            {
              id: 'ch28-s4',
              title: 'Boring Holes Using a Milling Machine (15.09)',
              content: [
                { type: 'text', text: 'Boring enlarges a round hole using a single point cutting tool. On a mill, the tool is held in a boring head, which has an adjustable slide that sets the diameter. Boring corrects the position and straightness of a drilled hole and brings it to an accurate size. It is slower than reaming but gives better control of position.' },
                // { type: 'image', src: '/course-images/machinist/machinist-89-mill-boring-head.png', alt: 'Boring head with an offset adjustment dial and a single point boring bar enlarging a hole, with the note that dial graduations change the diameter by twice the radial move, labelled', caption: 'Boring with a boring head' },
                {
                  type: 'table',
                  headers: ['Boring item', 'Description', 'Point to note'],
                  rows: [
                    ['Boring head', 'Adjustable slide in a body that mounts in the spindle', 'The dial is usually graduated in diameter, so 0.001 inch on the dial changes the bore diameter by 0.001 inch (check the head type)'],
                    ['Boring bar and insert', 'Single point cutter held in the slide', 'Keep the overhang short and the bar stiff'],
                    ['Offset adjustment', 'Moving the slide by X changes the diameter by twice X', 'Many heads show the diameter change directly; confirm before adjusting'],
                    ['Spring pass', 'A second pass with no change in the setting', 'Removes the effect of tool deflection'],
                    ['Pre-drilled hole', 'Hole is drilled and bored undersize first', 'Leave about 0.010 to 0.030 inch for the finishing cut']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Locate the hole centre with an indicator or the DRO, and lock the table and the saddle.',
                    'Drill or rough the hole undersize and clear the chips.',
                    'Set the boring head to a diameter slightly under the finished size, and mount it in the spindle.',
                    'Choose a low speed and a light feed, and take a trial cut a short distance into the hole.',
                    'Stop the spindle, retract the tool without dragging it, and measure the bore with a telescoping gauge, bore gauge or inside micrometer.',
                    'Adjust the head by the amount remaining, using small adjustments, and take a finishing cut and a spring pass.',
                    'Check the bore size at several points and compare with the drawing.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Boring problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Chatter', 'Overhang too long, speed too high, loose setup', 'Use a shorter bar, reduce speed and check the head'],
                    ['Bore is tapered or bell-mouthed', 'Bar deflection or tool wear', 'Use a stiffer bar and take a spring pass'],
                    ['Bore is oversize', 'Misread adjustment (radius versus diameter)', 'Confirm how the boring head dial reads'],
                    ['Hole is off position', 'Datum or coordinate error', 'Re-check the zero and approach from a single direction'],
                    ['Rough finish', 'Dull insert, feed too heavy', 'Use a sharp insert, reduce feed and use coolant']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Do not drag the boring tool across the finished bore on the way out, since it scratches the surface. Stop the spindle and retract, or use the shift feature (a short offset) if the head has one. Keep hands clear of the rotating head.' },
                { type: 'callout', style: 'exam-tip', text: 'Know how the boring head dial reads before you adjust it. If a dial division moves the tool 0.001 inch, the bore diameter changes by 0.002 inch. Many heads are graduated in diameter, so one division changes the bore by 0.001 inch. The exam may describe the head, so read carefully.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-7',
      number: 7,
      title: 'Machines Using Precision Grinding Machines (MWA G)',
      description: 'Selecting and planning grinding operations, wheels, work holding and accessories, setting up the workpiece, speeds and feeds, and operating the grinder: flat surfaces and profiles, cylindrical and tapered surfaces, tools and cutters, and honing.',
      weight: '11 questions (8.1% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 29 — GRINDER TYPES, PLANNING AND GRINDING WHEELS
        // ============================================================
        {
          id: 'ch-29',
          number: 29,
          title: 'Precision Grinder Types, Planning and Grinding Wheels',
          subtitle: 'Selecting the grinder, planning the operation and selecting, mounting and dressing the wheel (Sub-tasks 16.01, 16.02 and 16.04)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch29-s1',
              title: 'Selecting Precision Grinding Machine Types (16.01)',
              content: [
                { type: 'text', text: 'A grinder is a machine that removes material from workpieces using abrasives. Precision grinding produces very accurate sizes, flat and round surfaces and fine finishes, often on parts that have already been hardened. Grinding is normally a finishing operation: the stock left for grinding is small, typically a few thousandths of an inch, and the machine is chosen for the shape of the part and the accuracy needed.' },
                // { type: 'image', src: '/course-images/machinist/machinist-90-grinder-types.png', alt: 'Line-up of a surface grinder, cylindrical grinder, centreless grinder, tool and cutter grinder and internal grinder, each labelled', caption: 'Types of precision grinders' },
                {
                  type: 'table',
                  headers: ['Grinder type', 'How it works', 'Typical use'],
                  rows: [
                    ['Horizontal spindle surface grinder (reciprocating table)', 'Wheel rotates on a horizontal spindle; the table moves back and forth under it', 'Flat surfaces, steps, slots and profiles; the most common precision grinder'],
                    ['Rotary table surface grinder', 'Work is held on a rotating table under a vertical or horizontal wheel', 'Many small parts, thin parts and flat grinding of a large area'],
                    ['Vertical spindle surface grinder', 'A cup or segment wheel grinds with its face', 'Fast stock removal on flat surfaces'],
                    ['Cylindrical grinder (plain or universal)', 'Work is held between centres or in a chuck and rotated against the wheel', 'External cylindrical and tapered surfaces; internal grinding on a universal machine'],
                    ['Internal grinder', 'A small wheel on a high speed spindle enters the bore', 'Precise bores, bushings and bearing races'],
                    ['Centreless grinder', 'Work rests on a blade between a grinding wheel and a regulating wheel', 'High volume round parts such as pins and shafts'],
                    ['Tool and cutter grinder', 'Wheel head and work head with several axes of adjustment', 'Sharpening end mills, reamers, milling cutters and special tools'],
                    ['Honing machine', 'Abrasive stones rotate and reciprocate in a bore', 'Finishing bores to size and a cross-hatch surface finish'],
                    ['Jig grinder', 'High precision, high speed grinding spindle with planetary motion', 'Accurate hole location and finishing in hardened dies']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Main part of a surface grinder', 'Function'],
                  rows: [
                    ['Base and column', 'Support the machine and keep it rigid and vibration free'],
                    ['Table', 'Holds the magnetic chuck or work holding and moves left and right (longitudinal)'],
                    ['Saddle', 'Carries the table and moves in and out (cross feed)'],
                    ['Wheel head and spindle', 'Hold and drive the wheel; moves up and down (downfeed) with graduations as fine as 0.0001 inch'],
                    ['Magnetic chuck', 'Holds ferrous work on the table'],
                    ['Wheel guard', 'Contains the wheel in the event of a break and directs coolant'],
                    ['Coolant system', 'Supplies and filters the cutting fluid'],
                    ['Table reversing dogs', 'Set the length of the table stroke']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'For a flat surface the choice is a surface grinder, for round work between centres a cylindrical grinder, for a bore an internal grinder or a honing machine, and for sharpening milling cutters and reamers a tool and cutter grinder.' }
              ]
            },
            {
              id: 'ch29-s2',
              title: 'Planning Grinding Operations (16.02)',
              content: [
                { type: 'text', text: 'Grinding is planned from the drawing before the work reaches the grinder. A good plan decides how much stock to leave for grinding, in what order the surfaces will be ground, how the part will be held, the wheel, the speeds and feeds, and how the part will be measured. Heat treatment often distorts a part, so the stock left for grinding must be enough to clean up the distortion.' },
                {
                  type: 'list',
                  items: [
                    'Read the drawing for the sizes, tolerances, flatness, parallelism, squareness and surface finish required.',
                    'Check how much stock is left on each surface to be ground; typical allowance is about 0.005 to 0.015 inch (0.1 to 0.4 mm) after heat treatment.',
                    'Plan the order of operations: rough grind, then finish grind, and grind the reference surfaces first.',
                    'Grind one face, then the opposite face to make them parallel; then grind the edges square to the reference faces.',
                    'Select the wheel type, size and specification for the material and the finish needed.',
                    'Decide on work holding, coolant, and the machine settings.',
                    'Plan the inspection: measuring at room temperature with micrometers, gauge blocks, indicators or a surface plate.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Planning point', 'Guideline', 'Reason'],
                  rows: [
                    ['Stock allowance for grinding', 'Leave only enough to clean up (typically a few thousandths of an inch up to about 0.015 inch)', 'Grinding is slow and heavy cuts cause heat damage'],
                    ['Rough then finish', 'Remove most of the stock with a heavier pass and finish with light passes', 'Saves time and gives the best accuracy and finish'],
                    ['Grind both faces', 'Alternate sides in the first passes to release stress evenly', 'Reduces warping of thin parts'],
                    ['Keep the part cool', 'Use plenty of coolant, light infeed and a sharp wheel', 'Heat causes burning, cracks and size errors'],
                    ['Measure at room temperature', 'Let the part cool before measuring', 'A warm part is larger than its true size'],
                    ['Stress relief', 'Stress relieve parts before finish grinding where required', 'Prevents movement after grinding']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'If a part has just come out of a heat treatment process, it can be distorted, so it needs enough stock for grinding to clean up. Never assume the part is flat. Grind the high spots first, then the opposite face, then take the finishing passes.' }
              ]
            },
            {
              id: 'ch29-s3',
              title: 'Grinding Wheel Composition and Selection',
              content: [
                { type: 'text', text: 'A grinding wheel is made of abrasive grains held together by a bond. Each grain is a tiny cutting tool. As the grains dull, they break away or are pulled out of the bond, exposing new sharp grains (self-sharpening). Wheel selection depends on the material, the finish, the amount of stock to remove and the type of grinder.' },
                // { type: 'image', src: '/course-images/machinist/machinist-91-wheel-marking.png', alt: 'Grinding wheel with a marking system strip showing abrasive type, grit size, grade, structure and bond type, and a magnified view of abrasive grains held by bond, labelled', caption: 'Grinding wheel composition and marking system' },
                {
                  type: 'table',
                  headers: ['Abrasive', 'Properties', 'Typical use'],
                  rows: [
                    ['Aluminum oxide', 'Tough, general purpose', 'Most steels and alloy steels, including hardened steel (white and pink wheels cut cooler on tool steels)'],
                    ['Silicon carbide', 'Very hard but brittle', 'Cast iron, non-ferrous metals, carbide and ceramics'],
                    ['Cubic boron nitride (CBN)', 'Extremely hard, stays sharp', 'Hardened tool steels and high speed steel'],
                    ['Diamond', 'Hardest abrasive', 'Carbide, ceramics, glass and hard non-metals; not for steel because it reacts with iron']
                  ]
                },
                { type: 'text', text: 'Standard wheel markings follow a code of five elements, for example A 60 K 5 V: A is the abrasive type (aluminum oxide), 60 is the grit size, K is the grade (hardness), 5 is the structure (spacing of the grains) and V is the bond type (vitrified).' },
                {
                  type: 'table',
                  headers: ['Wheel marking element', 'Meaning', 'Guidance'],
                  rows: [
                    ['Abrasive type (letter)', 'A for aluminum oxide, C for silicon carbide', 'Match to the work material'],
                    ['Grit size (number)', 'Coarse 10 to 24, medium 30 to 60, fine 70 to 180, very fine 220 to 600', 'Coarse for fast removal on soft material; fine for a good finish and hard material'],
                    ['Grade (letter A to Z)', 'Strength of the bond: A is soft and Z is hard', 'Hard work needs a softer wheel; soft work needs a harder wheel'],
                    ['Structure (number)', 'Spacing of grains; low numbers are dense, high numbers are open', 'Open structure for soft materials and large contact; dense for fine finish and precision'],
                    ['Bond type (letter)', 'V vitrified, B resinoid, R rubber, E shellac, M metal', 'Vitrified is the most common for precision grinding; resinoid and rubber for cutting off and heavy duty work']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Grinding condition', 'Wheel adjustment', 'Reason'],
                  rows: [
                    ['Hard material (for example hardened steel)', 'Softer grade', 'The grains dull quickly and must break away to expose new grains'],
                    ['Soft material', 'Harder grade', 'The wheel would otherwise wear away too quickly'],
                    ['Large contact area', 'Coarser grit and softer grade or more open structure', 'Reduces heat and loading'],
                    ['Small contact area (for example a narrow face)', 'Harder grade and finer grit', 'Contact pressure is high and the wheel must hold its shape'],
                    ['Fine finish required', 'Finer grit, harder grade, slower traverse', 'Smaller scratches'],
                    ['Heat-sensitive work', 'Softer, open wheel with plenty of coolant', 'Cuts cooler']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Remember the pairing rule: hard material needs a soft wheel, and soft material needs a hard wheel. If a wheel is glazing (shiny and not cutting), it is too hard for the job, so a softer grade is needed. If a wheel wears too quickly, it is too soft.' }
              ]
            },
            {
              id: 'ch29-s4',
              title: 'Mounting, Balancing and Dressing the Wheel (16.04)',
              content: [
                { type: 'text', text: 'A grinding wheel can break at speed and throw fragments with great force, so mounting must be done carefully. The wheel must be inspected, tested, mounted with the correct flanges and blotters, balanced and trued before use. A blotter is a paper disk placed between the grinding wheel and the retaining flange, often marked with the wheel type and speed rating.' },
                // { type: 'image', src: '/course-images/machinist/machinist-92-wheel-mounting-dressing.png', alt: 'Grinding wheel on a spindle with blotters, flanges and a ring test, a balancing stand and a diamond dresser dressing the wheel face, labelled', caption: 'Mounting, balancing and dressing a grinding wheel' },
                {
                  type: 'list',
                  items: [
                    'Check the wheel marking and confirm that the maximum speed marked on the wheel or blotter is at or above the machine spindle speed.',
                    'Inspect the wheel for chips, cracks and damage, and then ring test it: suspend the wheel on a finger or a pin, tap it lightly with a non-metallic object, and listen for a clear ring. A dull sound or thud means a crack, and the wheel must not be used.',
                    'Clean the spindle, the flanges and the wheel bore, and check that the wheel fits freely but without play on the spindle; never force a wheel on.',
                    'Place a blotter on each side of the wheel, and fit flanges of equal diameter (at least about one third of the wheel diameter) with the recessed sides toward the wheel.',
                    'Tighten the nut firmly but not excessively; overtightening can crack the wheel.',
                    'Fit the guard, balance the wheel, and then dress (true) the wheel.',
                    'Stand clear of the line of the wheel, and run the new wheel at operating speed for at least one minute before starting grinding.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Wheel maintenance term', 'Meaning', 'How it is done'],
                  rows: [
                    ['Truing', 'Making the wheel run true and concentric and giving it a flat or the required shape', 'Diamond dresser moved across the wheel face'],
                    ['Dressing', 'Sharpening the wheel by removing dulled grains and clearing a loaded surface', 'Same diamond dresser, often a lighter pass'],
                    ['Balancing', 'Correcting the wheel so that its centre of mass is on the axis', 'Static balancing on a stand with the weights in the flange; repeat after dressing'],
                    ['Loading', 'Metal particles clogging the wheel surface', 'Dress the wheel; use a more open wheel and more coolant'],
                    ['Glazing', 'Dull grains that are not breaking away, leaving a shiny wheel face', 'Dress the wheel; use a softer grade']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Mount the single point diamond dresser on the table or the chuck, with the diamond about 3 to 15 degrees below the wheel centre line and angled slightly in the direction of the wheel rotation (trailing).',
                    'Start the wheel and flood the diamond with coolant; dressing dry can damage the diamond with heat.',
                    'Touch the diamond to the wheel, then take light passes (about 0.0005 to 0.002 inch each) across the wheel face at a steady traverse.',
                    'Use a faster traverse and heavier pass for rough dressing, and a slow traverse and light pass for a fine finish.',
                    'Rotate the diamond in its holder occasionally to keep it sharp.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never exceed the maximum speed marked on the wheel. Always use a guard, stand to the side of the wheel when starting, wear a face shield or safety glasses, and never use a wheel that is cracked, damaged or has been dropped. Never use the side of a straight wheel for grinding unless it is designed for it.' },
                { type: 'callout', style: 'exam-tip', text: 'Wheel speed is surface speed: RPM equals surface speed in feet per minute times 12, divided by pi times the diameter in inches. A 7 inch wheel at 6000 feet per minute turns at 6000 times 12 divided by (3.1416 times 7), or about 3274 RPM. A smaller worn wheel needs a higher RPM to maintain the surface speed, but never above the maximum marked on the wheel.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 30 — WORK HOLDING, ACCESSORIES, WORKPIECE SETUP, SPEEDS AND FEEDS
        // ============================================================
        {
          id: 'ch-30',
          number: 30,
          title: 'Grinder Work Holding, Accessories, Workpiece Setup, Speeds and Feeds',
          subtitle: 'Holding the work, accessories, mounting the work and setting speeds and feeds (Sub-tasks 16.03, 16.05, 16.06 and 16.07)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch30-s1',
              title: 'Setting Up Work Holding Devices for Precision Grinders (16.03)',
              content: [
                { type: 'text', text: 'Work holding for grinding must be accurate and must not distort the part. Even a small force can bend a thin part, and when the force is released the surface springs back and the ground surface is no longer flat. The work holding device must also be clean, flat and in good condition.' },
                // { type: 'image', src: '/course-images/machinist/machinist-93-grinder-work-holding.png', alt: 'Magnetic chuck with a workpiece and parallels, sine plate, grinding centres and a mandrel shown separately, labelled', caption: 'Grinder work holding devices' },
                {
                  type: 'table',
                  headers: ['Device', 'Machine', 'Best used for', 'Key point'],
                  rows: [
                    ['Permanent magnetic chuck', 'Surface grinder', 'Flat ferrous parts of reasonable thickness', 'Switch on and off with a lever; the chuck face is ground flat in place; check that the work is held firmly'],
                    ['Electromagnetic chuck', 'Surface grinder', 'Larger ferrous work', 'Holding force is controlled and can be demagnetized electrically'],
                    ['Vacuum chuck', 'Surface grinder', 'Thin, non-magnetic or small parts', 'Holds with suction; surface must be flat and sealed'],
                    ['Precision vise and angle plate', 'Surface grinder', 'Non-magnetic parts, or parts to be ground at a right angle', 'Light clamping force to avoid distortion'],
                    ['Sine chuck or sine plate', 'Surface grinder', 'Grinding angles', 'Set the angle with gauge blocks; check with a sine calculation'],
                    ['V-block and parallels', 'Surface grinder', 'Round parts and raising the work', 'Use a precision matched pair'],
                    ['Centres, dogs and work head', 'Cylindrical grinder', 'Round parts held between centres', 'Centres must be accurate and lubricated; use a light drive pressure'],
                    ['Chuck or collet', 'Cylindrical grinder', 'Short parts and parts without centre holes', 'Check the runout with an indicator'],
                    ['Mandrel', 'Cylindrical grinder', 'Parts with a ground bore that are to be ground on the outside', 'The mandrel must be accurate and run true'],
                    ['Steady rest', 'Cylindrical grinder', 'Long slender work', 'Support with light contact and lubricate'],
                    ['Faceplate and fixtures', 'Grinders', 'Irregular parts', 'Balance the load']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Clean the chuck or work holding device and stone it lightly to remove burrs or scratches.',
                    'Check the chuck face for flatness and, if necessary, grind it flat with a light pass.',
                    'Clean the workpiece and deburr the underside with a stone before placing it on the chuck.',
                    'For thin work, use blocking (stops) of the same height around the work to prevent it from sliding, and support the part evenly.',
                    'Turn on the magnetic chuck, and test the holding force by trying to move the work by hand.',
                    'After grinding, switch off the magnet, and demagnetize the part if needed.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'A part that is not held securely can be thrown off the chuck by the wheel. Check that the magnet is fully on and that the work is held before starting, use stops around the work, and stand clear of the line of the wheel when starting up. Small thin parts need extra blocking.' },
                { type: 'callout', style: 'exam-tip', text: 'Magnetic chucks hold less well on small area or thin parts and on non-ferrous or hardened parts with low magnetism. If a part is thin, use blocking around it. Warping is released when the part comes off the chuck, so thin parts are ground in light passes and are flipped to relieve the stress.' }
              ]
            },
            {
              id: 'ch30-s2',
              title: 'Setting Up Grinding Accessories (16.05)',
              content: [
                { type: 'text', text: 'Accessories improve the accuracy and capability of a grinder. They must be mounted and adjusted correctly, since the ground surface can be no better than the setup.' },
                // { type: 'image', src: '/course-images/machinist/machinist-94-grinder-accessories.png', alt: 'Sine bar with gauge blocks, radius dresser, coolant nozzle and dust collector shown, labelled', caption: 'Grinding accessories' },
                {
                  type: 'table',
                  headers: ['Accessory', 'Purpose', 'Setup point'],
                  rows: [
                    ['Diamond dresser (single point or cluster)', 'Truing and dressing the wheel', 'Mount firmly at a slight angle and flood with coolant'],
                    ['Radius and angle dresser', 'Dressing a radius or an angle onto the wheel for form grinding', 'Set the radius or the angle with gauge blocks or a sine bar'],
                    ['Wheel balancing stand and arbor', 'Static balance of the wheel', 'Level the stand and rotate the wheel to find the heavy spot'],
                    ['Coolant system', 'Cool and wash away swarf, and reduce heat damage', 'Direct the nozzle to the point of contact; keep the fluid clean'],
                    ['Magnetic separator and filter', 'Remove grinding sludge from the coolant', 'Clean regularly'],
                    ['Dust extraction', 'Remove dry grinding dust and coolant mist', 'Check the filters'],
                    ['Sine bar, sine plate and gauge blocks', 'Set angles accurately', 'Use calculated gauge block stack heights'],
                    ['Dial indicator and height gauge', 'Check runout and heights', 'Zero on a reference surface'],
                    ['Work head and tailstock', 'Hold the work between centres or in a chuck', 'Align with the table travel'],
                    ['Steady rest', 'Support slender work', 'Light, lubricated contact'],
                    ['Table dogs and stops', 'Control the stroke length', 'Set the dogs so that the wheel overtravels the work by about one third of the wheel width at each end']
                  ]
                },
                { type: 'text', text: 'Setting an angle with a sine bar or sine plate uses the formula: gauge block stack height equals the bar length (distance between the roll centres) times the sine of the angle. For example, to set a 5 inch sine plate to 20 degrees, the stack height is 5 times 0.3420, which is 1.710 inches.' },
                { type: 'callout', style: 'exam-tip', text: 'Remember that for a sine bar, the stack height equals the bar length times the sine of the angle. A common bar length is 5 inches or 10 inches, which makes the arithmetic simple. Check the angle with an indicator along the top surface after setting.' }
              ]
            },
            {
              id: 'ch30-s3',
              title: 'Setting Up the Workpiece on Precision Grinding Machines (16.06)',
              content: [
                { type: 'text', text: 'A good setup holds the work flat, clean and firmly, sets the table travel so that the wheel clears the work at each end, and establishes the first reference by touching the wheel to the work. The setup differs a little between surface and cylindrical grinding.' },
                // { type: 'image', src: '/course-images/machinist/machinist-95-grinder-setup.png', alt: 'Surface grinder magnetic chuck with a clean workpiece, parallels and stop blocks, with a demagnetizer and a wheel guard, labelled', caption: 'Setting up the workpiece on a surface grinder' },
                {
                  type: 'list',
                  items: [
                    'Surface grinding setup: clean the chuck and the work, place the work on the chuck, turn on the magnet and check holding, and block the work if it is thin or small.',
                    'Set the table reversing dogs so that the wheel overtravels the work by about one third of the wheel width at each end, then set the cross travel in the same way.',
                    'Lower the wheel until it is just above the highest point of the work, start the wheel, and slowly lower it until the first sparks show: this is the touch-off (sparking) point, and the downfeed dial is zeroed here.',
                    'Check clearance between the wheel guard, the wheel head and the work before starting a pass.',
                    'Cylindrical grinding setup: check the centre holes and the centres, clean and lubricate the centres, mount the work between centres with a dog (a light drive), and adjust the tailstock for a firm but not tight fit.',
                    'Set the table stroke so that the wheel clears the end of the work and does not hit the dog or the headstock.',
                    'Check the runout of the work with an indicator if the work is in a chuck or on a mandrel.',
                    'For tapers, swivel the table to the calculated angle and check with a test cut.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Setup check', 'Method', 'What it confirms'],
                  rows: [
                    ['Chuck condition', 'Wipe, stone and check with a light pass', 'Surface flat and free of burrs'],
                    ['Work holding force', 'Try to slide the work by hand', 'It will not move under grinding forces'],
                    ['Table stroke', 'Move the table by hand through the stroke', 'The wheel clears the work and nothing else hits the wheel'],
                    ['Touch-off', 'First visible sparks as the wheel touches', 'Zero for setting depth of cut'],
                    ['Centre alignment (cylindrical)', 'Check the work rotates freely and truly between centres', 'Good concentricity and no heat build-up'],
                    ['Taper angle (cylindrical)', 'Test cut and measure', 'Table swivel is correct']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never reach over a wheel that is turning to adjust the work or the coolant. Stop the wheel before making a setup change. When starting, stand to one side, and never touch the wheel or the work while the machine is in motion.' }
              ]
            },
            {
              id: 'ch30-s4',
              title: 'Selecting Precision Grinding Machine Speeds and Feeds (16.07)',
              content: [
                { type: 'text', text: 'Grinding has several settings: the wheel surface speed, the work or table speed, the infeed (downfeed) per pass, and the crossfeed or traverse rate. Each affects the finish, the accuracy and the heat generated. The wheel speed is fixed at or below the wheel maximum, and the other settings are chosen for the amount of material to remove and the finish required.' },
                // { type: 'image', src: '/course-images/machinist/machinist-96-grinding-feeds.png', alt: 'Diagram showing wheel speed, table traverse speed, cross feed and down feed on a surface grinder, with typical light finishing infeed shown, labelled', caption: 'Grinding speeds and feeds' },
                { type: 'text', text: 'Wheel speed is the surface speed at the rim of the wheel. For most vitrified wheels it is about 5,500 to 6,500 feet per minute. The RPM is surface speed in feet per minute times 12, divided by pi times the wheel diameter in inches. For work rotating in a cylindrical grinder, the work surface speed is much slower, typically 50 to 100 feet per minute for steel, and the RPM is calculated in the same way using the work diameter. Worked example: a 2 inch diameter shaft at 80 feet per minute turns at 80 times 12 divided by (3.1416 times 2), which is about 153 RPM.' },
                {
                  type: 'table',
                  headers: ['Setting', 'Roughing', 'Finishing', 'Notes'],
                  rows: [
                    ['Wheel surface speed', 'About 5,500 to 6,500 feet per minute (vitrified wheel)', 'Same', 'Never exceed the wheel maximum'],
                    ['Table speed (surface grinding)', 'About 50 to 100 feet per minute', 'About 20 to 50 feet per minute', 'Slower table speed gives a better finish'],
                    ['Downfeed (infeed per pass)', 'About 0.001 to 0.002 inch', 'About 0.0002 to 0.0005 inch', 'Light infeed controls heat and wheel wear'],
                    ['Crossfeed per pass (surface grinding)', 'About one quarter to one half of the wheel width', 'About one tenth to one quarter of the wheel width', 'A smaller step gives a finer finish'],
                    ['Work surface speed (cylindrical grinding)', 'About 50 to 100 feet per minute', 'About 50 to 100 feet per minute', 'Slower for hardened and heavier cuts'],
                    ['Traverse rate (cylindrical)', 'About one half of the wheel width per work revolution', 'About one eighth to one quarter of the wheel width per revolution', 'Smaller traverse gives a better finish'],
                    ['Infeed (cylindrical)', 'About 0.001 inch per pass on the diameter', 'About 0.0002 to 0.0005 inch per pass on the diameter', 'Spark out at the end']
                  ]
                },
                { type: 'text', text: 'Spark-out means continuing to pass the work under the wheel without any additional infeed until the sparks stop. This allows the wheel and the work to spring back, and removes the last few ten-thousandths of an inch to give a flat, accurate surface. Coolant is nearly always used when grinding steel, to carry away heat and swarf and to protect the finish.' },
                {
                  type: 'table',
                  headers: ['Situation', 'Adjustment'],
                  rows: [
                    ['Burning or discolouration', 'Reduce the infeed, increase coolant, dress the wheel, use a softer wheel'],
                    ['Chatter', 'Rebalance and dress the wheel, check work holding, reduce the infeed'],
                    ['Poor finish', 'Reduce the infeed and the traverse speed, dress with a finer pass, and spark out'],
                    ['Wheel loading', 'Dress the wheel, use more coolant and an open wheel'],
                    ['Rapid wheel wear', 'Reduce the infeed and use a harder wheel'],
                    ['Hardened tool steel', 'Reduce the infeed, use a softer wheel and plenty of coolant']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The speeds and feeds shown are typical shop values, and the machine maker gives the exact figures. On the exam, remember the direction of each adjustment: lighter infeed and finer dressing give a better finish, and a harder material or a heat-sensitive part needs lighter cuts and more coolant.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 31 — SURFACE GRINDING FLAT SURFACES AND PROFILES
        // ============================================================
        {
          id: 'ch-31',
          number: 31,
          title: 'Surface Grinding: Flat Surfaces and Profiles',
          subtitle: 'Grinding flat surfaces with a surface grinder and grinding profiles (Sub-tasks 17.01 and 17.02)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch31-s1',
              title: 'Grinding Flat Surfaces Using a Surface Grinder (17.01)',
              content: [
                { type: 'text', text: 'Flat grinding produces a flat, parallel and square surface with a fine finish. The wheel cuts with its periphery, and the table moves the work under the wheel in a series of overlapping passes. Grinding removes only a small amount on each pass, so accuracy is controlled by the setup, the dressing and the number of passes.' },
                // { type: 'image', src: '/course-images/machinist/machinist-97-surface-grinding.png', alt: 'Surface grinder labelled with wheel head, column, table, saddle and magnetic chuck, plus a top-view diagram of the cross-feed grinding pattern', caption: 'Grinding a flat surface' },
                {
                  type: 'list',
                  items: [
                    'Dress the wheel, set the guard, and check the coolant flow.',
                    'Set the table stroke and the cross travel, and touch off the wheel to establish the starting height.',
                    'Raise the wheel, move the table clear and take a first light pass to clean up the high spots; avoid taking more than a few ten-thousandths on the first contact.',
                    'Take roughing passes at about 0.001 to 0.002 inch, moving the wheel across the work with the crossfeed at each end of the stroke.',
                    'Leave about 0.0005 to 0.001 inch for finishing, then dress the wheel with a fine pass.',
                    'Take finishing passes at about 0.0002 to 0.0005 inch, and spark out until there are no sparks.',
                    'Turn the part over and grind the opposite face in the same way until the two faces are parallel and the thickness is correct.',
                    'Grind the edges square to the faces, holding the part against an angle plate or in a vise.',
                    'Let the part cool, deburr it, demagnetize it, and measure it with a micrometer, indicator or gauge blocks.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Grinding problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Chatter marks (regular lines)', 'Wheel out of balance or out of round, loaded or glazed wheel, vibration, loose work', 'Balance and dress the wheel, check the work holding, reduce the infeed'],
                    ['Burning (blue or brown marks) or cracks', 'Wheel too hard, infeed too heavy, wheel loaded, not enough coolant', 'Use a softer wheel, reduce the infeed, dress the wheel, and increase the coolant'],
                    ['Wheel loading', 'Wheel too fine or too hard, soft or gummy material, not enough coolant', 'Dress the wheel, use a more open wheel, and use more coolant'],
                    ['Scratches on the surface', 'Loose grit, a coarse grain pulled out, dirty coolant, or a wheel too coarse', 'Clean the coolant, dress the wheel, and use a finer wheel'],
                    ['Surface is not flat (hollow or crowned)', 'Part warped on the chuck, uneven holding, wheel not dressed flat', 'Use light clamping, support thin parts, flip the work, and dress the wheel flat'],
                    ['Parts not parallel', 'Dirt on the chuck or the work, chuck not flat', 'Clean and stone the chuck and part, and check the chuck face'],
                    ['Spiral or cross-hatch marks', 'Wheel not dressed square, wheel edge not trued, or the crossfeed too large', 'Dress the wheel square and reduce the crossfeed'],
                    ['Size changes after grinding', 'Work was hot when measured', 'Let the part cool to room temperature before measuring']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never grind dry unless the process is designed for it, and never take a heavy cut on hardened steel. Overheating produces grinding burn and can cause cracks that may not be visible. Never touch the work or the wheel while the machine is running, and keep your face clear of the wheel guard opening.' },
                { type: 'callout', style: 'exam-tip', text: 'For a thin part that warps, grind a little from one face, flip the part, grind the other face, and repeat. This relieves the stress evenly and allows the part to come out flat. A common exam question asks why a ground part is no longer flat after it is removed from the chuck: the answer is that the magnetic chuck held it flat and the part sprang back when released.' }
              ]
            },
            {
              id: 'ch31-s2',
              title: 'Grinding Profiles, Steps, Angles and Radii (17.02)',
              content: [
                { type: 'text', text: 'A profile is a shape such as a step, groove, angle or radius that is ground into the surface. Profile grinding is done in two main ways: by dressing the wheel to the shape (form grinding) and plunging it into the work, or by moving the work along a path with accessories such as a sine plate or a rotary table. The finished form is a mirror image of the shape dressed on the wheel.' },
                // { type: 'image', src: '/course-images/machinist/machinist-98-grinding-profiles.png', alt: 'Wheel dressed with a form to grind a step, an angle ground using a sine plate and a radius ground with a radius dresser, labelled', caption: 'Grinding profiles, steps, angles and radii' },
                {
                  type: 'table',
                  headers: ['Profile', 'Method', 'Key point'],
                  rows: [
                    ['Step or shoulder', 'Dress the wheel with a sharp, square corner and grind the vertical wall with the side corner and the floor with the periphery', 'Make a light cut on the vertical wall; dress a small relief on the side of the wheel to avoid rubbing'],
                    ['Slot or groove', 'Dress the wheel to the groove width and plunge to the required depth', 'Use a thin wheel and a light plunge; dress often to keep a sharp edge'],
                    ['Radius (convex or concave)', 'Dress the wheel with a radius dresser and plunge it into the work', 'Set the dresser radius with gauge blocks or a sine bar'],
                    ['Angle or chamfer', 'Dress the wheel at the required angle, or hold the part on a sine chuck or plate', 'Check the angle with a protractor or sine bar'],
                    ['Form (irregular profile)', 'Dress the shape on the wheel using a form dresser or a template', 'Take light passes and dress frequently'],
                    ['Gear, thread or special form', 'Dress a form on the wheel and index the work', 'Specialized grinding done on a profile grinder']
                  ]
                },
                { type: 'text', text: 'A sine plate or sine chuck sets a work surface at an angle to the table. The gauge block stack height equals the distance between the sine roll centres times the sine of the angle. Check the angle by traversing an indicator across the work surface: the reading should be the same at both ends. Worked example: for a 10 inch sine bar set to 15 degrees, the stack height is 10 times 0.2588, which is 2.588 inches.' },
                {
                  type: 'list',
                  items: [
                    'Dress the wheel to the required form, and check the form with a template, optical comparator or by a trial cut.',
                    'Use a wheel with a fine grit and a hard grade to hold its form, and use plenty of coolant.',
                    'Take light plunge cuts, about 0.0002 to 0.0005 inch per pass on a form, and dress often to keep the form accurate.',
                    'Compensate for wheel wear by dressing and re-setting the depth.',
                    'Measure the profile with radius gauges, a protractor, pins and gauge blocks, or an optical comparator.',
                    'Deburr and demagnetize the finished part.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Form grinding creates high contact area and generates more heat. Use light cuts, plenty of coolant, and a softer wheel if burning occurs. Make sure the wheel is dressed so that corners are strong, and never plunge the wheel quickly into the work.' },
                { type: 'callout', style: 'exam-tip', text: 'A form ground on the part is a mirror of the form dressed onto the wheel. If a radius on the part is too small, the wheel radius is too small. The wheel shape wears quickly at the corners, so dress it often to hold the profile.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 32 — CYLINDRICAL, INTERNAL, TOOL GRINDING AND HONING
        // ============================================================
        {
          id: 'ch-32',
          number: 32,
          title: 'Grinding Cylindrical Surfaces, Tools and Cutters, and Honing',
          subtitle: 'Cylindrical and tapered grinding, sharpening tools and cutters, and honing holes (Sub-tasks 17.03, 17.04 and 17.05)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch32-s1',
              title: 'Grinding Internal and External Cylindrical and Tapered Surfaces (17.03)',
              content: [
                { type: 'text', text: 'Cylindrical grinding finishes round parts to very accurate diameters, roundness and finish. External grinding is done on a cylindrical grinder with the work between centres or in a chuck, rotating against a wheel that is fed in. Internal grinding is done on a universal cylindrical or an internal grinder with a small wheel on a high speed spindle. Tapers are ground by swivelling the table or the work head.' },
                // { type: 'image', src: '/course-images/machinist/machinist-99-cylindrical-grinding.png', alt: 'Cylindrical grinder showing external grinding between centres, internal grinding of a bore and a taper grind with table swivel, traverse and plunge feeds labelled', caption: 'Cylindrical grinding' },
                {
                  type: 'table',
                  headers: ['Method', 'Description', 'Use'],
                  rows: [
                    ['Traverse grinding', 'The work moves back and forth across the wheel while the wheel is fed in a small amount at each end', 'Long surfaces such as shafts'],
                    ['Plunge grinding', 'The wheel is fed straight into the rotating work without traversing', 'Short surfaces, shoulders and forms; the wheel must be wider than the surface'],
                    ['Internal grinding', 'A small wheel is fed into a bore and traversed along it', 'Precise bores and bearing seats'],
                    ['Taper grinding', 'Table, headstock or wheel head is swivelled to the taper angle', 'Tapered shafts, tapered bores and standard tapers'],
                    ['Centreless grinding', 'Work is supported on a blade between the grinding wheel and a regulating wheel', 'High volume work without centres']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Mount the work between clean, lubricated centres, using a dog and a light drive pressure, and check that the work runs true.',
                    'Dress the wheel, set the wheel speed within the limit, and set the work speed (about 50 to 100 feet per minute for steel).',
                    'Set the table stops so that the wheel overtravels the end of the work by about one third of the wheel width, without hitting the dog or the headstock.',
                    'Touch off the wheel on the work to find the starting diameter, and set the infeed dial; remember that the infeed on the dial usually moves the wheel by the amount shown, which changes the diameter by twice that amount.',
                    'Take roughing passes of about 0.001 inch (diameter change of 0.002 inch) and leave about 0.0005 to 0.001 inch for finishing.',
                    'Take finishing passes at about 0.0002 to 0.0005 inch, then spark out.',
                    'Measure the diameter with a micrometer in several places and check for taper, then adjust the table swivel if needed.',
                    'Let the work cool, remove the burrs and check the final size at room temperature.'
                  ]
                },
                { type: 'text', text: 'To grind a taper by swivelling the table, calculate the taper per inch (large diameter minus small diameter, divided by the length of taper). The table swivel angle (half angle) has a tangent equal to the half the difference in diameter divided by the length. Worked example: a taper from 1.000 inch to 0.750 inch over 4 inches has a half angle with tangent 0.125 divided by 4, which is 0.03125, or about 1.79 degrees. Set the table swivel to this half angle, take a light test cut, and check the taper with a taper gauge or by measuring the diameter at two points.' },
                {
                  type: 'table',
                  headers: ['Internal grinding point', 'Guideline', 'Reason'],
                  rows: [
                    ['Wheel diameter', 'Usually about two thirds to three quarters of the bore diameter', 'Gives a good contact and clearance for coolant and swarf'],
                    ['Wheel speed', 'High RPM spindle to reach the surface speed with a small wheel', 'A small wheel must turn much faster to keep the same rim speed'],
                    ['Wheel overhang (quill length)', 'As short as practical', 'Reduces deflection and taper in the bore'],
                    ['Wheel travel', 'Wheel overtravels each end of the bore by about one third of its width', 'Avoids a bell-mouth or a taper at the ends'],
                    ['Coolant', 'Direct a steady flow into the bore', 'Removes heat and swarf']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cylindrical grinding problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Chatter', 'Wheel out of balance, glazed wheel, loose centres, work speed or feed too high', 'Balance and dress the wheel, check the centres and reduce the settings'],
                    ['Part is tapered', 'Table not aligned, work deflecting, or centres worn', 'Adjust the table swivel and support slender work with a steady rest'],
                    ['Burning or burn marks', 'Wheel too hard, heavy infeed, poor coolant', 'Use a softer wheel, reduce the infeed and increase the coolant'],
                    ['Out of round (lobing)', 'Poor centres, loose work, too much driving force, wheel out of balance', 'Clean and lubricate the centres and check the balance'],
                    ['Spiral or feed marks', 'Wheel not dressed square or the traverse too fast', 'Dress the wheel square and reduce the traverse'],
                    ['Size varies along the length', 'Worn ways, thermal change or deflection', 'Allow time to stabilize and check the set-up']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Do not touch rotating work or the wheel. Make sure the dog and the work head are shielded, and keep coolant from running onto the floor. Stop the machine before measuring the part and never use a rag near the rotating work or wheel.' },
                { type: 'callout', style: 'exam-tip', text: 'On cylindrical grinders, infeed is usually given as the change in the diameter, but the handwheel moves the wheel by the radial amount. Read the dial type before setting the infeed, and remember that 0.001 inch of radial infeed reduces the diameter by 0.002 inch.' }
              ]
            },
            {
              id: 'ch32-s2',
              title: 'Grinding Tools and Cutters (17.04)',
              content: [
                { type: 'text', text: 'Sharpening cutting tools restores their cutting edges, saves cost and improves performance. End mills, reamers, drills, milling cutters and lathe tool bits all need sharpening to the correct angles. A dull tool increases heat, forces and chatter. Cutters are sharpened on a tool and cutter grinder, a drill point grinder, or a bench or pedestal grinder for simple tools.' },
                // { type: 'image', src: '/course-images/machinist/machinist-100-tool-cutter-grinding.png', alt: 'Tool and cutter grinder sharpening an end mill with its primary relief, secondary relief and radial rake angles shown, labelled', caption: 'Grinding tools and cutters' },
                {
                  type: 'table',
                  headers: ['Tool', 'What is sharpened', 'Key points'],
                  rows: [
                    ['Twist drill', 'The lips, point angle and relief', 'Point angle of about 118 degrees for general use; lips of equal length and angle; lip relief of about 8 to 12 degrees'],
                    ['End mill', 'The end teeth and the periphery (side)', 'Keep the relief angles and the centre cutting gash; regrind the end teeth and, if necessary, the outside'],
                    ['Reamer', 'The chamfer or lead at the cutting end', 'Sharpen with the correct chamfer angle and a light cut; do not change the diameter'],
                    ['Plain milling cutter and slitting saw', 'The teeth on the periphery', 'Use a tooth rest so that each tooth is ground with equal relief'],
                    ['Face mill and shell mill', 'Replace or index inserts; regrind tooth cutters', 'Inserts are normally not reground'],
                    ['Single point lathe tool', 'The rake and relief angles and the nose radius', 'Grind on a bench grinder; cool the tool often']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Select the correct wheel: a cup or dish wheel of aluminum oxide for HSS cutters, and a diamond or green silicon carbide wheel for carbide.',
                    'Mount and dress the wheel, and check that the guard and the coolant (where used) are in place.',
                    'Mount the cutter between centres or on an arbor in the work head, and set the tooth rest finger so that it touches the face of the tooth being ground.',
                    'Set the table or head angle to the required relief angle, and take light passes, using the tooth rest to ensure each tooth is ground the same amount.',
                    'Grind the primary relief (and secondary relief where needed) on every tooth, then check the runout of the teeth with an indicator.',
                    'Check the angles with a protractor, and test the cutter on scrap.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Cutter angle', 'Purpose', 'Effect of an error'],
                  rows: [
                    ['Radial rake', 'Directs the chip and controls cutting force', 'Too much weakens the edge; too little causes high force and heat'],
                    ['Primary relief (clearance)', 'Prevents the heel of the tooth from rubbing', 'Too little: the tool rubs and heats; too much: the tooth is weak'],
                    ['Secondary relief', 'Gives space behind the cutting edge', 'Keeps the land width small so the cutter does not rub'],
                    ['Land width', 'Strength of the cutting edge', 'Too wide causes rubbing, too narrow is weak']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Wear a face shield when sharpening tools. Hot HSS tools can burn skin and carbide can crack if quenched when hot. Use light cuts and plenty of coolant to avoid softening the cutting edge, and keep your fingers clear of the wheel.' },
                { type: 'callout', style: 'exam-tip', text: 'A tooth rest finger must touch the tooth face so each tooth gets the same relief. If the end mill teeth are ground unequally, the cutter will cut on only some teeth and give a poor finish and a short life. A blue edge means the tool has been overheated and softened.' }
              ]
            },
            {
              id: 'ch32-s3',
              title: 'Finishing Holes Using a Honing Machine (17.05)',
              content: [
                { type: 'text', text: 'Honing is a low-speed abrasive process that finishes a bore to a precise size, roundness and straightness, and leaves a controlled cross-hatch pattern. A honing tool has abrasive stones that expand against the bore wall. The tool rotates and reciprocates at the same time, so the stones cut a cross-hatch pattern at a set angle. Honing corrects small errors in size, taper and out of round left by boring or grinding, but it does not correct the position or the alignment of the bore.' },
                // { type: 'image', src: '/course-images/machinist/machinist-101-honing-bore.png', alt: 'Honing tool with stones expanding inside a cylinder bore, rotating and reciprocating, with the resulting cross-hatch pattern, labelled', caption: 'Honing a bore' },
                {
                  type: 'table',
                  headers: ['Honing element', 'Description', 'Notes'],
                  rows: [
                    ['Honing stones', 'Aluminum oxide, silicon carbide, CBN or diamond stones', 'Diamond and CBN are used for hardened steel and give a long life'],
                    ['Honing head or mandrel', 'Holds the stones and expands them with a feed system', 'The expansion is controlled by a feed (manual or automatic)'],
                    ['Honing fluid', 'A light oil or coolant', 'Flushes away swarf and cools the work'],
                    ['Cross-hatch angle', 'The angle between the lines left by the stones, often about 30 to 60 degrees', 'Gives an oil-retaining finish for pistons and cylinders'],
                    ['Stock removal', 'Usually only about 0.0005 to 0.002 inch on the diameter', 'Honing is a finishing process']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Check the bore size, taper and out of round with a bore gauge, and decide how much stock is to be removed.',
                    'Select the stones for the material and finish, and mount them in the honing head.',
                    'Clamp or support the work so that it is aligned with the honing spindle, with a floating connection to the tool.',
                    'Start the machine, and let the tool run in the bore with plenty of honing fluid.',
                    'Adjust the stroke so that the stones overrun each end of the bore by about one quarter to one third of the stone length, which prevents bell-mouthing.',
                    'Expand the stones slowly and take light cuts; stop and measure the bore at intervals with a bore gauge or a plug gauge.',
                    'When the final size is reached, remove the work, clean the bore, and check the size, taper, roundness and surface finish.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Honing problem', 'Likely cause', 'Correction'],
                  rows: [
                    ['Bell-mouthed bore', 'Stones overrun the ends too far', 'Shorten the stroke and reposition the stones'],
                    ['Tapered bore', 'Stones hold too long at one end or uneven pressure', 'Adjust the stroke and dwell at the tight end'],
                    ['Out of round bore', 'Stones are not cutting evenly or the work is distorted by clamping', 'Reduce the clamping force and check the stones'],
                    ['Poor finish or scratches', 'Dirty fluid or glazed stones', 'Clean the fluid and dress or replace the stones'],
                    ['Bore is oversize', 'Too much expansion or too many passes', 'Remove less material and measure often']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Keep hands and clothing away from the rotating honing tool, and stop the machine before measuring. Honing fluid can make floors slippery, so clean up spills. Wear safety glasses to protect against splash.' },
                { type: 'callout', style: 'exam-tip', text: 'Honing improves size, roundness, straightness and surface finish, but it does not fix the position of a bore. If a bore is off location, it must be corrected by boring or jig grinding before honing.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-8',
      number: 8,
      title: 'Machines Using CNC Machines (MWA H)',
      description: 'Covers CNC fundamentals, coordinate systems, G-code and M-code programming, CAD/CAM, machine setup, work and tool offsets, and operating, monitoring and troubleshooting CNC machines.',
      weight: '27 questions (20.0% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 33 — CNC FUNDAMENTALS AND PROCESS DOCUMENTATION
        // ============================================================
        {
          id: 'ch-33',
          number: 33,
          title: 'CNC Fundamentals, Coordinate Systems and Process Documentation',
          subtitle: 'CNC machine types, axes, coordinate systems and creating process documentation (Sub-task 18.01)',
          isFree: false,
          estimatedMinutes: 50,

          sections: [
            {
              id: 'ch33-s1',
              title: 'CNC Machines and How They Work',
              content: [
                { type: 'text', text: 'Computer numerical control (CNC) is the control of a machine using coded instructions from a programmer or an operator. The control reads the program one block at a time, calculates the motion needed, and sends signals to servo motors that move the axes and turn the spindle. The machine moves the same way every time, so CNC gives accuracy, repeatability and the ability to cut complex shapes that are hard to machine by hand.' },
                // { type: 'image', src: '/course-images/machinist/machinist-102-cnc-machine.png', alt: 'Vertical machining centre labelled with spindle, tool changer, table, axis motors, enclosure, coolant system and control panel, with a small CNC lathe beside it', caption: 'CNC machine components' },
                {
                  type: 'table',
                  headers: ['CNC machine', 'Description', 'Typical use'],
                  rows: [
                    ['CNC lathe (turning centre)', 'Spindle turns the work; turret holds tools; X and Z axes, sometimes live tooling with a C axis', 'Round parts, shafts, threads and bores'],
                    ['Vertical machining centre (VMC)', 'Vertical spindle, table moves in X and Y, automatic tool changer', 'General milling, drilling, boring and tapping'],
                    ['Horizontal machining centre (HMC)', 'Horizontal spindle, often with a pallet changer', 'Production of box-shaped parts and castings'],
                    ['Multi-axis machine (4 or 5 axis)', 'Adds rotary axes (A, B or C)', 'Complex shapes and parts needing several faces in one setup'],
                    ['Mill-turn machine', 'Combines turning and milling', 'Complete machining of a part in one machine'],
                    ['Wire and sinker EDM', 'Spark erosion cuts conductive material', 'Hardened steel, dies and intricate shapes'],
                    ['CNC grinder', 'Programmed grinding wheel movement', 'Precision finishing']
                  ]
                },
                {
                  type: 'table',
                  headers: ['CNC component', 'Function'],
                  rows: [
                    ['Machine control unit (MCU)', 'Reads the program, calculates tool motion and controls the machine'],
                    ['Servo motors and drives', 'Move each axis to the commanded position'],
                    ['Ballscrews and linear guides', 'Convert motor rotation to precise straight line motion with very little backlash'],
                    ['Encoders and feedback devices', 'Report the actual position back to the control (closed loop)'],
                    ['Spindle and spindle drive', 'Rotate the cutter or the work at programmed speeds'],
                    ['Automatic tool changer (ATC) and magazine', 'Store tools and change them on command'],
                    ['Coolant and chip systems', 'Cool the cut and remove chips'],
                    ['Doors, guards and interlocks', 'Protect the operator and stop the machine if opened']
                  ]
                },
                { type: 'text', text: 'A closed loop control compares the actual position from the encoder with the commanded position and corrects any error. This is why CNC machines hold accurate positions. An open loop control (as used on some stepper motor machines) sends commands without feedback and cannot detect a lost step.' },
                { type: 'callout', style: 'exam-tip', text: 'Remember the three parts of CNC work: the program tells the machine what to do, the setup (tools, work holding and offsets) tells the machine where things are, and the operator monitors and adjusts. Errors in any of the three cause scrap or crashes.' }
              ]
            },
            {
              id: 'ch33-s2',
              title: 'Axes and Coordinate Systems',
              content: [
                { type: 'text', text: 'CNC machines use the Cartesian coordinate system with the right-hand rule. The Z axis is always the axis of the spindle. On a vertical mill, X is the left and right table motion, Y is the in and out table motion and Z is the spindle up and down motion. A positive move of Z is away from the work. Programs are always written as though the tool moves around a stationary part, regardless of which machine member actually moves.' },
                // { type: 'image', src: '/course-images/machinist/machinist-103-cnc-axes.png', alt: 'Right-hand rule diagram showing X, Y and Z axes on a vertical mill and X and Z on a lathe, with work zero and machine zero marked, labelled', caption: 'CNC axes and coordinate systems' },
                {
                  type: 'table',
                  headers: ['Axis', 'Vertical mill', 'CNC lathe'],
                  rows: [
                    ['X', 'Table left and right', 'Cross slide, toward and away from the spindle centre line (usually programmed as a diameter)'],
                    ['Y', 'Table in and out', 'Not used on a basic lathe'],
                    ['Z', 'Spindle up and down (positive away from the work)', 'Along the spindle axis (positive away from the chuck)'],
                    ['A, B, C', 'Rotary axes about X, Y and Z', 'C axis is the rotation of the spindle for live tooling']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Coordinate system', 'Meaning', 'Notes'],
                  rows: [
                    ['Machine coordinate system', 'Fixed reference of the machine; machine zero (home) is set by the builder', 'Reached by a home return (G28); it does not change'],
                    ['Work coordinate system (work offset)', 'The program zero on the part; set by the operator in G54 to G59 (and more)', 'The offset value is the distance from machine zero to the part zero'],
                    ['Absolute positioning (G90)', 'Each position is measured from the program zero', 'Most common mode; a mistake in one block does not carry on'],
                    ['Incremental positioning (G91)', 'Each move is measured from the present tool position', 'Errors add up; used for repeated moves and for retracting with G28'],
                    ['Tool length offset (G43 with H)', 'Difference in length between each tool and the reference', 'Allows different tools to reach the same Z zero'],
                    ['Inch and metric mode (G20 and G21)', 'Sets the units of the program', 'Check before running any program']
                  ]
                },
                { type: 'text', text: 'Quadrants matter when working with X and Y values. In quadrant 1 both X and Y are positive, in quadrant 2 X is negative and Y positive, in quadrant 3 both are negative, and in quadrant 4 X is positive and Y is negative. A negative sign on a coordinate in the wrong place moves the tool to the wrong side of the part, so check signs carefully.' },
                { type: 'callout', style: 'exam-tip', text: 'Worked example in absolute mode: a hole at X2.0 Y1.5 is located 2.0 inches in X and 1.5 inches in Y from the program zero. In incremental mode, the same move from X1.0 Y0.5 would be written X1.0 Y1.0. Always know which mode the control is in.' }
              ]
            },
            {
              id: 'ch33-s3',
              title: 'Creating Process Documentation (18.01)',
              content: [
                { type: 'text', text: 'Process documentation records how a part will be made so that the program, the setup and the inspection are the same every time. It is used by the operator, the programmer and the quality department, and it allows another person to run the job. Good documentation reduces setup errors and scrap.' },
                // { type: 'image', src: '/course-images/machinist/machinist-104-process-documentation.png', alt: 'Mock-up of a setup sheet, tool list and operation sheet laid side by side, with fields for work offset, tool number, speed, feed and notes, labelled', caption: 'Process documentation for CNC work' },
                {
                  type: 'table',
                  headers: ['Document', 'Contents', 'Purpose'],
                  rows: [
                    ['Process (route) sheet', 'Order of operations, machines, and inspection points', 'Shows the overall plan from raw stock to finished part'],
                    ['Setup sheet', 'Work holding, jaw or vise positions, datum location, clamping notes, a sketch or picture', 'Lets the operator set up the machine the same way each time'],
                    ['Tool list', 'Tool numbers, types, diameters, holders, stick-out and offset numbers', 'Ensures the correct tools are loaded in the correct pockets'],
                    ['Program sheet and program listing', 'Program number, revision, description, and notes', 'Identifies the correct and approved program'],
                    ['Speeds and feeds sheet', 'RPM, feed rate and depth for each operation', 'Records the proven cutting data'],
                    ['Inspection plan', 'Features to measure, tools, tolerances and frequency', 'Defines how the part is checked'],
                    ['Revision log', 'Changes made, who made them and when', 'Prevents running an out-of-date program']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Read the drawing for the dimensions, tolerances, material, finish and quantity.',
                    'Choose the machine and the work holding, and decide the order of operations, so that the datum surfaces are machined first and the number of setups is kept low.',
                    'Select the tools and calculate the speeds and feeds for each operation.',
                    'Decide on the program zero (work datum), choosing a corner or a centre that matches the drawing dimensions.',
                    'Document the setup, the tools, the program and the inspection in the sheets above.',
                    'Record changes and the proven values after the first article is approved.'
                  ]
                },
                { type: 'text', text: 'Speed and feed are calculated before they are programmed. For milling, RPM equals 3.82 times cutting speed in feet per minute divided by the cutter diameter in inches, and the feed rate in inches per minute equals the feed per tooth times the number of flutes times RPM. Worked example: a 1/2 inch four-flute carbide end mill in steel at 400 feet per minute gives about 3056 RPM, and at 0.003 inch per tooth, the feed is 0.003 times 4 times 3056, or about 36.7 inches per minute. For turning, the feed is in inches per revolution (G95) or can be constant surface speed (G96) where the RPM changes with diameter.' },
                { type: 'callout', style: 'exam-tip', text: 'Choose the program zero to match the dimensioning on the drawing. If the drawing dimensions all come from one corner, make that corner the work zero so that program values equal drawing values and mistakes are less likely.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 34 — MANUAL INPUT PROGRAMMING (G-CODE AND M-CODE)
        // ============================================================
        {
          id: 'ch-34',
          number: 34,
          title: 'Manual Input Programming: G-Codes, M-Codes and Program Structure',
          subtitle: 'Program format, common codes, arcs, canned cycles and example programs (Sub-task 18.02)',
          isFree: false,
          estimatedMinutes: 60,

          sections: [
            {
              id: 'ch34-s1',
              title: 'Program Structure and Words',
              content: [
                { type: 'text', text: 'A manual input (conversational or G-code) program is a list of lines called blocks. Each block is made up of words, and each word is a letter (the address) followed by a number. The program starts with a program number or name and ends with an end of program code. Different controls (Fanuc, Haas, Mazak, Siemens and others) use slightly different codes, so the programmer must follow the machine manual. The codes used in this course follow the common ISO format used by most controls.' },
                // { type: 'image', src: '/course-images/machinist/machinist-105-program-structure.png', alt: 'Annotated sample program with program number, sequence numbers, G-codes, coordinate words, feed, speed, tool and M-codes, ending with program end, each word type labelled', caption: 'CNC program structure' },
                {
                  type: 'table',
                  headers: ['Address letter', 'Meaning', 'Example'],
                  rows: [
                    ['O or N', 'Program number or sequence (line) number', 'O1001, N10'],
                    ['G', 'Preparatory function: tells the control how to move or what mode to use', 'G01'],
                    ['X, Y, Z', 'Axis position or distance', 'X2.5 Y1.0 Z-0.5'],
                    ['I, J, K', 'Arc centre offsets from the start point in X, Y and Z', 'I-1.0 J0'],
                    ['R', 'Arc radius, or the retract plane in a canned cycle', 'R0.1'],
                    ['F', 'Feed rate', 'F12.0 (inches per minute) or F0.005 (inches per revolution)'],
                    ['S', 'Spindle speed', 'S2500'],
                    ['T', 'Tool number', 'T3'],
                    ['D', 'Cutter radius compensation offset number', 'D3'],
                    ['H', 'Tool length offset number', 'H3'],
                    ['M', 'Miscellaneous function: spindle, coolant, program control', 'M03'],
                    ['P and Q', 'Dwell time, subprogram number, peck depth', 'P1000, Q0.1']
                  ]
                },
                { type: 'text', text: 'Modal codes stay active until another code in the same group replaces them. For example, once G01 is entered, every following move is a linear feed move until G00, G02 or G03 is given. Non-modal codes work only in the block where they appear (for example G04 dwell). The same F, S and axis values carry on until changed. This is why the first block of a program usually has a safe-start line that cancels earlier modes.' },
                { type: 'callout', style: 'warning', text: 'The decimal point matters. On many controls, X1 is read as 0.0001 inch or 1 micron, not 1.0 inch, so a missing decimal point can send the tool to the wrong place. Always include the decimal point in coordinates, for example X1.0.' }
              ]
            },
            {
              id: 'ch34-s2',
              title: 'Common G-Codes and M-Codes',
              content: [
                {
                  type: 'table',
                  headers: ['G-code', 'Function', 'Notes'],
                  rows: [
                    ['G00', 'Rapid positioning', 'Fastest move; not for cutting; check that the path is clear'],
                    ['G01', 'Linear interpolation (feed move)', 'Uses the F word; the cutting move'],
                    ['G02', 'Circular interpolation clockwise', 'Needs the end point and I, J, K or R'],
                    ['G03', 'Circular interpolation counterclockwise', 'Same as G02 in the opposite direction'],
                    ['G04', 'Dwell', 'Pause for a time (P or X value)'],
                    ['G17, G18, G19', 'Select the XY, ZX and YZ planes', 'G17 is normal for mills; G18 for lathes'],
                    ['G20, G21', 'Inch and metric units', 'Check before running'],
                    ['G28', 'Return to machine home position', 'Often used with G91 to retract the axes'],
                    ['G40, G41, G42', 'Cutter radius compensation: cancel, left and right', 'See the compensation section'],
                    ['G43, G49', 'Tool length compensation: positive and cancel', 'Used with an H offset number'],
                    ['G54 to G59', 'Work coordinate systems (work offsets)', 'The part zero is stored in the offset table'],
                    ['G80', 'Cancel canned cycle', 'Always cancel a canned cycle after use'],
                    ['G81', 'Drilling cycle', 'Feed to depth and rapid out'],
                    ['G83', 'Peck drilling cycle', 'Uses Q for the peck depth; clears chips'],
                    ['G84', 'Tapping cycle', 'Feed must match the thread pitch and RPM'],
                    ['G85', 'Boring and reaming cycle', 'Feed in and feed out'],
                    ['G90, G91', 'Absolute and incremental programming', 'G90 is the usual mode'],
                    ['G94, G95', 'Feed per minute and feed per revolution', 'Lathes normally use feed per revolution'],
                    ['G96, G97', 'Constant surface speed and constant RPM (lathe)', 'G96 changes RPM as the diameter changes'],
                    ['G98, G99', 'Return to the initial point or to the R plane after a canned cycle', 'Choose the plane that clears clamps']
                  ]
                },
                // { type: 'image', src: '/course-images/machinist/machinist-106-g-m-codes.png', alt: 'Two-column reference chart of common G-codes (rapid, linear, arcs, units, work offsets) and M-codes (spindle, coolant, tool change, program stop and end), labelled', caption: 'Common G-codes and M-codes' },
                {
                  type: 'table',
                  headers: ['M-code', 'Function'],
                  rows: [
                    ['M00', 'Program stop (the operator restarts it)'],
                    ['M01', 'Optional stop (stops only if the optional stop switch is on)'],
                    ['M02', 'End of program'],
                    ['M03', 'Spindle on clockwise'],
                    ['M04', 'Spindle on counterclockwise'],
                    ['M05', 'Spindle stop'],
                    ['M06', 'Tool change'],
                    ['M08', 'Coolant on'],
                    ['M09', 'Coolant off'],
                    ['M30', 'End of program and rewind to the start'],
                    ['M98', 'Call a subprogram'],
                    ['M99', 'Return from a subprogram']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Know the common codes by heart: G00 rapid, G01 feed, G02 clockwise arc, G03 counterclockwise arc, G90 absolute, G91 incremental, G20 inch, G21 metric, M03 spindle clockwise, M05 spindle stop, M06 tool change, M08 coolant on, M30 end and rewind.' }
              ]
            },
            {
              id: 'ch34-s3',
              title: 'Linear and Circular Moves, and Example Programs',
              content: [
                { type: 'text', text: 'Circular moves are programmed with G02 (clockwise) or G03 (counterclockwise) and the end point. The centre is given by I, J and K, which are the distances from the start point to the arc centre in the X, Y and Z directions, with sign. Alternatively, a radius value R can be used; R is positive for an arc less than or equal to 180 degrees and negative for an arc larger than 180 degrees on most controls.' },
                // { type: 'image', src: '/course-images/machinist/machinist-107-arc-interpolation.png', alt: 'Top view diagram showing a straight G01 move and clockwise and counterclockwise arcs with start point, end point and I J centre offsets, labelled', caption: 'Linear and circular interpolation' },
                { type: 'text', text: 'Worked example: a quarter circle arc from X1.0 Y0 to X0 Y1.0 around the origin, counterclockwise. The centre is the origin (0, 0), and the start point is (1.0, 0), so I equals 0 minus 1.0, or negative 1.0, and J equals 0. The block is G03 X0 Y1.0 I-1.0 J0 F10.0. The same arc with a radius is G03 X0 Y1.0 R1.0 F10.0.' },
                {
                  type: 'table',
                  headers: ['Block (milling example)', 'Meaning'],
                  rows: [
                    ['O1001 (DRILL TWO HOLES)', 'Program number and comment'],
                    ['G20 G17 G40 G49 G80 G90', 'Safe start: inch, XY plane, cancel compensation and canned cycles, absolute mode'],
                    ['T1 M06', 'Load tool 1 (a drill)'],
                    ['G54 G00 X1.0 Y1.0 S2000 M03', 'Work offset 1, rapid to the first hole position, spindle on clockwise at 2000 RPM'],
                    ['G43 H1 Z0.5 M08', 'Apply tool length offset 1, move to 0.5 inch above the work, coolant on'],
                    ['G81 G99 Z-0.6 R0.1 F6.0', 'Drilling cycle to 0.6 inch deep, return to the R plane at 0.1 inch, feed 6.0 inches per minute'],
                    ['X2.0', 'Drill the second hole at X2.0 (the cycle repeats)'],
                    ['G80', 'Cancel the canned cycle'],
                    ['G00 Z1.0 M09', 'Rapid up to a safe height, coolant off'],
                    ['G91 G28 Z0 M05', 'Return the Z axis to home, spindle off'],
                    ['M30', 'End of program and rewind']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Block (lathe example)', 'Meaning'],
                  rows: [
                    ['O2001 (FACE AND TURN)', 'Program number and comment'],
                    ['G20 G18 G40 G99', 'Inch, ZX plane, cancel compensation, feed per revolution'],
                    ['T0101', 'Select tool 1 with offset 1'],
                    ['G97 S1200 M03', 'Constant RPM of 1200 and spindle on clockwise'],
                    ['G00 X2.1 Z0.1', 'Rapid to a start point just outside the stock diameter and in front of the face'],
                    ['G01 X-0.05 F0.005', 'Face the end of the stock at 0.005 inch per revolution'],
                    ['G00 Z0.1', 'Rapid clear of the face'],
                    ['X1.9', 'Rapid to the first diameter for turning'],
                    ['G01 Z-1.5 F0.01', 'Turn the diameter to 1.5 inches long at 0.010 inch per revolution'],
                    ['G00 X2.5 Z1.0', 'Rapid to a safe position'],
                    ['M30', 'End of program']
                  ]
                },
                { type: 'text', text: 'Feed rate must always match the mode: with G94 the F value is inches per minute, and with G95 it is inches per revolution. Mixing them up is a common and costly error. For tapping, the feed per minute equals the spindle speed in RPM divided by the number of threads per inch (or times the pitch in mm per revolution). For a 1/4-20 tap at 500 RPM, F equals 500 divided by 20, or 25 inches per minute.' },
                { type: 'callout', style: 'warning', text: 'Never program a rapid move (G00) through the work or the clamps. Always move in Z to a safe height before moving in X and Y, and use the correct tool length offset before approaching the work. A rapid move into a vise or a clamp can break the tool and damage the machine.' },
                { type: 'callout', style: 'exam-tip', text: 'On the exam, you may be given a short program and asked what the tool does, or asked to find an error. Check the units (G20 or G21), the mode (G90 or G91), the tool offset (H number), the feed mode (G94 or G95), and any missing decimal points or missing G80 after a canned cycle.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 35 — TRANSFERRING AND OPTIMIZING PROGRAMS
        // ============================================================
        {
          id: 'ch-35',
          number: 35,
          title: 'Transferring Programs, Compensation, Canned Cycles and Optimizing',
          subtitle: 'Moving programs to and from the control, cutter radius compensation, canned cycles, subprograms and optimizing a program (Sub-tasks 18.03 and 18.04)',
          isFree: false,
          estimatedMinutes: 55,

          sections: [
            {
              id: 'ch35-s1',
              title: 'Transferring Programs To and From Control Memory (18.03)',
              content: [
                { type: 'text', text: 'Programs are written at the control, at a computer, or by a CAM system, and must be moved into the control memory before they can run. Programs that have been proven or changed at the machine must also be sent back to the computer so that the master copy is up to date. Transfer must be done carefully to avoid loading the wrong program or a damaged file.' },
                // { type: 'image', src: '/course-images/machinist/machinist-108-program-transfer.png', alt: 'Diagram of a computer connected to a CNC control by network cable and USB drive, with a control memory screen listing programs, labelled', caption: 'Transferring programs to the control' },
                {
                  type: 'table',
                  headers: ['Transfer method', 'Description', 'Notes'],
                  rows: [
                    ['Keyboard entry at the control', 'Type or edit blocks directly in the control memory', 'Good for small programs and edits'],
                    ['Manual data input (MDI)', 'Type blocks that execute at once and are not saved', 'Used for tests, tool changes and quick moves'],
                    ['USB drive or memory card', 'Copy the program file to the control', 'Common; check the format and file name rules'],
                    ['Network (Ethernet) transfer', 'Send the file over a shop network', 'Fast; requires a good network setup'],
                    ['Serial transfer (RS-232)', 'Send the file over a serial cable with set speed (baud rate) and parameters', 'Older method; settings at both ends must match'],
                    ['DNC or drip feeding', 'Program is sent to the control while it runs, in small pieces', 'Used for programs too large for the control memory, such as 3D surface programs']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Confirm the program name or number, the revision, and that it is the approved program for the job.',
                    'Check that the control has enough free memory and that the program number is not already in use.',
                    'Transfer the program and check that the transfer is complete, with no error messages and with the end code present.',
                    'Review the program on screen or in graphics before running it.',
                    'After proving the program, save any edits, and send the final version back to the master file with the revision updated.',
                    'Back up programs regularly and keep a clear revision record.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never run a program that has not been verified, even if it came from a trusted source. A transfer error, a wrong version or a post-processor setting can cause a crash. Check the first tool change, the offsets, the units and the Z moves before cycle start.' },
                { type: 'callout', style: 'exam-tip', text: 'When a program that was edited at the machine is correct, the master copy must be updated. If the revisions are not recorded, the next person may run an old version and repeat the same error.' }
              ]
            },
            {
              id: 'ch35-s2',
              title: 'Tool Length Compensation and Cutter Radius Compensation',
              content: [
                { type: 'text', text: 'Tool length compensation (G43 with an H number) lets the program use the same Z coordinates for every tool, even though the tools differ in length. The control adds the stored offset to the programmed Z position. Cutter radius compensation (CRC, with G41 and G42) lets the control shift the tool path by the cutter radius, so the programmer can write the program for the part outline and the operator can adjust for the actual cutter size and wear.' },
                // { type: 'image', src: '/course-images/machinist/machinist-109-tool-compensation.png', alt: 'Left: tool length offset measured from the spindle gauge line to the tool tip. Right: top view of cutter radius compensation to the left and right of a programmed path, labelled', caption: 'Tool length and cutter radius compensation' },
                {
                  type: 'table',
                  headers: ['Code', 'Meaning', 'Notes'],
                  rows: [
                    ['G43 H__', 'Tool length compensation, positive', 'Cancel with G49; the H number matches the tool offset table'],
                    ['G40', 'Cancel cutter radius compensation', 'Used at the start and end of a contour'],
                    ['G41 D__', 'Cutter radius compensation left of the programmed path (looking in the direction of motion)', 'With a spindle turning clockwise, G41 gives climb milling'],
                    ['G42 D__', 'Cutter radius compensation right of the programmed path', 'With a spindle turning clockwise, G42 gives conventional milling']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Start compensation on a lead-in move (a straight move away from the part) that is longer than the cutter radius, so the cutter is in the correct position before it touches the part.',
                    'Program the contour as the finished part outline with G41 or G42 active.',
                    'Cancel compensation with G40 on a lead-out move after the cut, away from the part.',
                    'Enter the cutter radius (or diameter, depending on the control) in the offset table at the D number used in the program.',
                    'Do not start or cancel compensation while moving into or out of the work, and do not program arcs smaller than the cutter radius on an inside corner.'
                  ]
                },
                { type: 'text', text: 'Compensation lets the operator control the size of a feature. If the cutter wears or is changed to a different diameter, only the offset value changes, not the program. The effect of the offset follows a rule: a larger offset value moves the tool centre farther from the programmed outline (leaving more stock), and a smaller value moves it closer (removing more material). If an outside dimension is too large, decrease the radius offset by half the error in the dimension on each side. Worked example: a slot is measured at 0.998 inch where 1.000 inch is required, so the slot is 0.002 inch too narrow. Each wall is 0.001 inch too close to the slot centre, which means too much material was left on each wall. The tool must cut 0.001 inch more at each wall, so the tool centre must move 0.001 inch closer to the wall, which is done by decreasing the D offset value by 0.001 inch. The opposite case is an outside profile that measures too large: the tool must cut deeper into the part, so decrease D by half the size error.' },
                { type: 'callout', style: 'exam-tip', text: 'Use the memory aid for compensation direction: G41 is cutter to the left of the programmed path, and G42 is cutter to the right, looking in the direction of motion. With a clockwise spindle (M03), G41 means climb milling. Remember that G40 cancels compensation.' }
              ]
            },
            {
              id: 'ch35-s3',
              title: 'Canned Cycles, Subprograms and Optimizing the Program (18.04)',
              content: [
                { type: 'text', text: 'A canned cycle is a short set of instructions that makes the control repeat a series of moves, such as drilling, peck drilling, tapping or boring, from a single block. It shortens the program, reduces errors and keeps cycle time down. A subprogram is a section of code that is called by the main program (M98) and returns (M99). It is used for repeated shapes and patterns.' },
                // { type: 'image', src: '/course-images/machinist/machinist-110-canned-cycles.png', alt: 'Cross-section of a hole showing initial plane, R plane, Z depth and rapid, feed and retract moves for a drilling cycle and a peck drilling cycle, labelled', caption: 'Canned cycles' },
                {
                  type: 'table',
                  headers: ['Canned cycle parameter', 'Meaning'],
                  rows: [
                    ['X and Y', 'Hole position'],
                    ['Z', 'Final depth of the hole'],
                    ['R', 'Retract plane (the height at which the tool changes from rapid to feed)'],
                    ['F', 'Feed rate'],
                    ['Q', 'Peck depth in a peck drilling cycle (G83)'],
                    ['P', 'Dwell time at the bottom of the hole'],
                    ['G98 or G99', 'Return to the initial plane or to the R plane between holes']
                  ]
                },
                { type: 'text', text: 'Optimizing a program means improving it so that it makes good parts in the shortest safe time with long tool life. It is done after the program has been proven. The aim is to reduce cycle time without sacrificing accuracy, surface finish or safety.' },
                {
                  type: 'table',
                  headers: ['Optimization method', 'Action', 'Benefit'],
                  rows: [
                    ['Remove air cuts and wasted moves', 'Shorten rapid paths and approach distances', 'Less non-cutting time'],
                    ['Use rapid moves safely', 'Use G00 where the path is clear and keep the retract distance small but safe', 'Saves time without risk'],
                    ['Reduce tool changes', 'Group operations by tool and put similar tools together', 'Reduces tool changer time'],
                    ['Adjust speed and feed', 'Raise the feed or speed when the cut is smooth and the tool life is good; lower them if the tool wears or chatters', 'Better cycle time and tool life'],
                    ['Use canned cycles and subprograms', 'Replace repeated blocks with a cycle or a subprogram', 'Shorter, safer and easier to edit'],
                    ['Use climb milling and cutter compensation', 'Cut with climb milling on a rigid machine and use compensation for size control', 'Better finish and tool life'],
                    ['Choose efficient tool paths', 'Order holes by the shortest travel; machine nearby features together', 'Less travel time'],
                    ['Roughing and finishing passes', 'Rough quickly, leaving 0.010 to 0.020 inch, and finish with a light pass', 'Accuracy and surface finish'],
                    ['Chip control', 'Use peck cycles or a chip breaking cycle, and use coolant', 'Prevents recutting of chips and tool breakage']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Prove the program first in graphics or a dry run before changing anything.',
                    'Change one thing at a time, so that the effect on size, finish and tool life can be seen.',
                    'Keep a record of the changes and update the master file and the documentation.',
                    'Do not exceed the tool or machine limits, and watch spindle load and chip colour.',
                    'Re-inspect the first part after every optimization.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Typical optimization questions ask what to change to reduce cycle time without losing quality. Good answers are shortening non-cutting moves, grouping tool changes, using a canned cycle, and raising the feed when the tool and finish allow. Poor answers are skipping inspection or increasing speed with no tool or finish checks.' }
              ]
            }
          ]
        }
    ,
        // ============================================================
        // CHAPTER 36 — CAD/CAM PROGRAMMING
        // ============================================================
        {
          id: 'ch-36',
          number: 36,
          title: 'CAD/CAM Programming, Simulation and Post-Processing',
          subtitle: 'Producing programs with CAD/CAM software and verifying them before they reach the machine (Sub-tasks 18.05 and 18.06)',
          isFree: false,
          estimatedMinutes: 45,

          sections: [
            {
              id: 'ch36-s1',
              title: 'The CAD/CAM Workflow (18.05)',
              content: [
                { type: 'text', text: 'Computer-aided design (CAD) is the creation of the part model or drawing in software. Computer-aided manufacturing (CAM) uses that model to plan the machining, choose tools, create tool paths and produce the G-code. CAD/CAM is used for complex shapes, 3D surfaces and multi-axis work that would be very slow or impractical to write by hand. A machinist working with CAD/CAM still needs to understand G-code, because the output must be checked, edited and proven at the machine.' },
                // { type: 'image', src: '/course-images/machinist/machinist-111-cadcam-workflow.png', alt: 'Horizontal flowchart: CAD model, CAM toolpath strategy, simulation, post-processor, G-code file, machine control, each step in a box with a small icon', caption: 'The CAD/CAM workflow' },
                {
                  type: 'table',
                  headers: ['Step', 'Action', 'What to check'],
                  rows: [
                    ['1. Obtain the model or drawing', 'Import the CAD file (such as STEP, IGES, DXF or a native file)', 'Correct revision, units, and no missing or broken surfaces'],
                    ['2. Set up the job', 'Define the stock size, material, program zero and work holding', 'Program zero matches the real setup; the vise and clamps are modelled'],
                    ['3. Select tools', 'Choose cutters, holders, speeds and feeds from the tool library', 'Tool length and holder clearance; tool numbers match the machine'],
                    ['4. Create tool paths', 'Choose operations: facing, contouring, pocketing, drilling, roughing and finishing', 'Entry and exit moves, step-over, step-down and stock left for finishing'],
                    ['5. Simulate', 'Run the tool path in the software and check for collisions and gouges', 'Gouges, collisions with the vise, tool or holder, and air cutting'],
                    ['6. Post-process', 'Convert the tool paths to G-code for the specific machine and control', 'The correct post-processor is chosen for this machine'],
                    ['7. Review the code', 'Read the program and compare it with the setup sheet', 'Units, offsets, tool numbers, safe moves and end of program']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Tool path type', 'Use'],
                  rows: [
                    ['Facing', 'Machine the top of the stock flat and to height'],
                    ['2D contour (profile)', 'Cut the outside or inside outline of a part'],
                    ['Pocketing', 'Remove material from inside a closed shape'],
                    ['Drilling and hole operations', 'Drill, peck drill, tap, bore and ream holes using canned cycles'],
                    ['Adaptive or high-speed roughing', 'Remove material fast with a constant tool load and light radial engagement'],
                    ['3D surfacing', 'Finish curved surfaces using ball-nose or bull-nose cutters'],
                    ['Turning operations (lathe CAM)', 'Facing, roughing, finishing, grooving, threading and drilling on the centre line']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'CAM saves time on complex parts, but the operator is responsible for the result. The program is only as good as the model, the setup information and the post-processor. Always compare the program zero, the tool list and the stock in the software with the real machine setup.' }
              ]
            },
            {
              id: 'ch36-s2',
              title: 'Post-Processors and Verifying the Program (18.06)',
              content: [
                { type: 'text', text: 'A post-processor is the software that translates neutral CAM tool paths into the specific G-code and M-code format of a particular machine and control. A wrong post-processor can output unsupported codes, wrong arc formats, wrong units, an incorrect tool change sequence or unsafe retract moves. Each machine has its own post-processor, and it should be changed only by a qualified person.' },
                // { type: 'image', src: '/course-images/machinist/machinist-112-post-simulation.png', alt: 'Screen mock-up of a CAM simulation showing a toolpath on a stock, a gouge warning, and a post-processor box converting toolpath to G-code, labelled', caption: 'Post-processing and verifying the program' },
                {
                  type: 'table',
                  headers: ['Verification method', 'What it shows', 'Limitations'],
                  rows: [
                    ['CAM simulation', 'The tool path against the stock and the tool', 'Does not always show the real vise, clamps or machine limits'],
                    ['Code backplot or graphics on the control', 'The tool path from the actual G-code', 'Does not show the cutting forces or the real setup'],
                    ['Machine simulation', 'The full machine model, including the head, table, fixtures and the tool changer', 'Needs an accurate machine model'],
                    ['Dry run (air cut)', 'The machine moves with the tool raised or without the work', 'Time consuming but confirms real movement'],
                    ['Single block and reduced rapid', 'The machine runs one block at a time with rapid moves slowed down', 'Best method of proving the first run'],
                    ['First article inspection', 'Measured dimensions of the first part', 'Done after the cut, so errors have already occurred']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Check that the program is for the correct revision of the part and the correct machine.',
                    'Check the units, the work offset used, the tool list, and the tool numbers against the setup sheet.',
                    'Look at the first lines (safe start) and the last lines (retract and end of program).',
                    'Review the tool change positions and the first approach to the work.',
                    'Run the program with single block and with the feed and rapid override lowered for the first run.',
                    'Stay at the control with a hand on the feed hold and emergency stop for the first cycle.',
                    'Update the master file with any corrections made at the machine.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'The first run of a new program is the most dangerous. Use single block, reduce the rapid override, watch the distance-to-go display, and keep a hand on feed hold. A faulty tool offset, a wrong work offset or a wrong post-processor can cause a crash within the first few moves.' },
                { type: 'callout', style: 'exam-tip', text: 'If the machine does not move the way the simulation showed, the usual causes are a wrong post-processor, a wrong work offset or tool offset, or a program zero in CAM that does not match the setup. Do not blame the control until these have been checked.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 37 — SETTING UP CNC MACHINES
        // ============================================================
        {
          id: 'ch-37',
          number: 37,
          title: 'Setting Up CNC Machines: Work Holding, Tools, Offsets and Program Loading',
          subtitle: 'Preparing the machine for production: fixtures, tooling, work offsets, tool offsets and proving the setup (Sub-tasks 19.01 to 19.05)',
          isFree: false,
          estimatedMinutes: 60,

          sections: [
            {
              id: 'ch37-s1',
              title: 'Planning the Setup and Preparing the Machine (19.01, 19.02)',
              content: [
                { type: 'text', text: 'Setup is the work done before production starts, and it has a large effect on safety, accuracy and cost. A good setup starts with the documentation: the drawing, the setup sheet, the tool list and the program. The machine should be checked, cleaned and ready before anything is loaded.' },
                // { type: 'image', src: '/course-images/machinist/machinist-113-cnc-setup-planning.png', alt: 'Checklist-style diagram of a CNC setup: work holding, tools and holders, offsets, program, machine warm-up, around a vise on a machine table, labelled', caption: 'Planning a CNC setup' },
                {
                  type: 'list',
                  items: [
                    'Review the drawing, the process sheet, the setup sheet, the tool list and the program.',
                    'Gather the work holding, the tools, the holders, the gauges and the material.',
                    'Inspect the machine: check oil, coolant level and concentration, air pressure, the way covers and the chip conveyor.',
                    'Warm up the spindle as the machine manual advises, and home the axes after power up.',
                    'Clean the table, the vise, the chuck and the tool holders; chips under a vise or a holder cause errors.',
                    'Check that the guards, the doors and the interlocks work, and that the emergency stop works.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Work holding', 'Used on', 'Notes'],
                  rows: [
                    ['Machine vise', 'Mills and machining centres', 'Seat the work on parallels, tap it down, and keep the cutting force toward the fixed jaw'],
                    ['Soft jaws', 'Vises and lathe chucks', 'Machined to the part shape for good grip and repeatability'],
                    ['Three-jaw or collet chuck, and hard or soft jaws', 'CNC lathes', 'Hold round work; keep the grip length enough and watch the pressure on thin walls'],
                    ['Collets and collet fixtures', 'Lathes and mills', 'Best concentricity for small round parts'],
                    ['Fixture plates and tooling columns', 'Machining centres', 'Hold several parts at one time or allow several sides in one setup'],
                    ['Clamps and step blocks', 'Mills', 'Place the clamp close to the work and the stud close to the work'],
                    ['Tailstock and steady rest', 'Lathes', 'Support long, slender shafts'],
                    ['Rotary tables and indexers', 'Mills', 'Index or position the part for the 4th axis']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Check clamping before every cycle. A part that moves or comes loose can break the tool, damage the machine and injure the operator. On a lathe, never exceed the maximum chuck speed, and check the draw bar force and jaw pressure so that the part is held but not distorted.' }
              ]
            },
            {
              id: 'ch37-s2',
              title: 'Tools, Holders and Tool Offsets (19.03)',
              content: [
                { type: 'text', text: 'Each tool must be assembled correctly, measured, and loaded in the pocket or turret position given in the tool list. The control must know the length and the diameter or nose radius of each tool, and it stores this data in the offset tables.' },
                // { type: 'image', src: '/course-images/machinist/machinist-114-tool-offsets.png', alt: 'Tool in a holder touched off to a height setter or tool presetter, with an offset table screen showing tool number, length and diameter values, labelled', caption: 'Tools, holders and tool offsets' },
                {
                  type: 'table',
                  headers: ['Item', 'What is set', 'How it is measured'],
                  rows: [
                    ['Tool length offset (mill)', 'Distance from the tool tip to the reference (the H value)', 'Touch off on the work or a setting block, or use a tool setter or a probe'],
                    ['Tool diameter or radius offset (mill)', 'Cutter size for compensation (the D value)', 'Measure the cutter with a micrometer, or use a laser or probe'],
                    ['Lathe tool geometry offset', 'X and Z positions of each tool tip relative to the work zero', 'Touch off the tool on the work diameter and the face, then enter the measured value'],
                    ['Tool nose radius and tip orientation (lathe)', 'Nose radius and tip direction for nose radius compensation', 'From the insert specification and the tool holder'],
                    ['Tool wear offset', 'Small adjustment for size control', 'Based on the measurement of the part after cutting']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Clean the tool holder taper and the spindle taper before loading, and check the pull stud or the retention knob.',
                    'Tighten the cutter or collet to the correct torque, and keep the stick-out as short as possible.',
                    'Check inserts for the correct grade and edge condition, and replace worn or chipped inserts.',
                    'Load each tool in the right pocket or turret station, and check the tool number against the tool list.',
                    'Measure and enter the offsets, and check the offset number matches the one in the program (for example H3 for T3).',
                    'Check that the tool will clear the vise, the clamps and the chuck at its longest reach.'
                  ]
                },
                { type: 'text', text: 'Touching off a lathe tool for X: turn a short length on the work, stop the spindle, measure the diameter, and enter the measured value into the X offset for that tool. For Z: lightly touch the tool on the faced surface and enter Z0 (or the measured value) in the Z offset. Each tool is touched off in the same way, so all tools refer to the same work zero.' },
                { type: 'callout', style: 'exam-tip', text: 'A wrong tool length offset is a common cause of a crash. A value that is too short by 0.5 inch makes the tool stop 0.5 inch above the work, and a value that is too long drives the tool into the work. If the offset has the wrong sign or the wrong tool number, the tool will go to the wrong height.' }
              ]
            },
            {
              id: 'ch37-s3',
              title: 'Work Offsets, Loading the Program and Proving the Setup (19.04, 19.05)',
              content: [
                { type: 'text', text: 'The work offset tells the control where the program zero is located on the machine. It is stored in G54 to G59 (or the control equivalent) and is found by touching off on the work with an edge finder, a dial indicator, a probe or a tool.' },
                // { type: 'image', src: '/course-images/machinist/machinist-115-work-offsets.png', alt: 'Edge finder or probe locating the part corner to set a G54 work offset, with the control screen offset page and a single block and feed override dial, labelled', caption: 'Work offsets and proving the setup' },
                {
                  type: 'table',
                  headers: ['Method of finding the work zero', 'Description'],
                  rows: [
                    ['Edge finder or touch-off with a tool', 'Locate the X and Y edges of the part, and apply half the tool or finder diameter to find the edge position'],
                    ['Dial indicator on a bore or a boss', 'Find the centre of a hole or a round feature'],
                    ['Touch probe', 'Automatically find edges, bores or surfaces and write the values to the offset'],
                    ['Touch-off on the top of the part, or on a setting block', 'Set Z zero on the top of the stock or the machined face'],
                    ['Lathe: face and diameter touch-off', 'Set Z zero on the finished face and X from the measured diameter']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Enter the work offset in the correct register (for example G54) and verify the sign of each axis value.',
                    'Load the program, check the program number and the revision, and review the tool list, the offsets and the first moves.',
                    'Run the program in graphics or in a dry run with the tool raised or removed.',
                    'Run the first part in single block, with the rapid and feed overrides lowered, and watch the distance-to-go display.',
                    'Stop and check the first cut, then measure the part and adjust the wear offsets.',
                    'When the first article is approved, record the final offsets, the setup notes and the program changes, and release the machine for production.'
                  ]
                },
                {
                  type: 'table',
                  headers: ['Setup problem', 'Possible cause', 'Correction'],
                  rows: [
                    ['Features are in the wrong X or Y position', 'Wrong work offset or wrong edge finder value', 'Re-touch the edges and check the offset in the table'],
                    ['Cut depth is wrong on every tool', 'Z work offset or setting block value wrong', 'Re-set Z zero and check the sign of the offset'],
                    ['Only one tool cuts at the wrong depth', 'Wrong tool length offset or wrong H number', 'Re-measure that tool and check the offset number in the program'],
                    ['Size is wrong by the same amount on all sizes', 'Wrong cutter diameter in the compensation table', 'Check the D value and the measured cutter size'],
                    ['Part moves or shifts in the cut', 'Weak clamping or chips under the work', 'Clean and reclamp, and reduce the cutting force'],
                    ['Taper or poor finish on the part', 'Poor work holding or loose tooling', 'Check the vise, the tool holder, and the tool wear']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'The standard order for the first cycle is: check offsets, check the tool list, dry run or graphics, single block with reduced rapid, first cut, measure, adjust, and then production. Skipping steps leads to crashes and scrap.' }
              ]
            }
          ]
        },

        // ============================================================
        // CHAPTER 38 — OPERATING CNC MACHINES
        // ============================================================
        {
          id: 'ch-38',
          number: 38,
          title: 'Operating CNC Machines: Production, Monitoring, Adjusting and Troubleshooting',
          subtitle: 'Running parts, monitoring the cut, adjusting offsets, handling faults and finishing the job (Sub-tasks 20.01 to 20.04)',
          isFree: false,
          estimatedMinutes: 60,

          sections: [
            {
              id: 'ch38-s1',
              title: 'Running and Monitoring the Machine (20.01, 20.02)',
              content: [
                { type: 'text', text: 'During production, the operator loads the work, starts the cycle, monitors the machine, measures the parts and adjusts the offsets. Good monitoring catches a problem before it turns into a crash or a pile of scrap. The operator uses sight, sound, smell and the control display together.' },
                // { type: 'image', src: '/course-images/machinist/machinist-116-cnc-monitoring.png', alt: 'CNC control screen and machine door window with indicators for feed override, spindle load, coolant flow and chip evacuation, plus a first-article inspection check, labelled', caption: 'Monitoring the machine in production' },
                {
                  type: 'table',
                  headers: ['Machine controls and displays', 'Function'],
                  rows: [
                    ['Cycle start and feed hold', 'Start the program and pause the motion while the spindle keeps turning'],
                    ['Emergency stop', 'Stops all machine motion at once; use it for any danger'],
                    ['Single block', 'Runs one block of the program for each press of cycle start'],
                    ['Optional stop and block delete', 'Allow the operator to stop at M01 or skip lines marked with a slash'],
                    ['Feed rate, spindle speed and rapid overrides', 'Change the programmed values by a percentage during the run'],
                    ['Distance-to-go display', 'Shows how far the axes still have to move in the current block'],
                    ['Spindle load meter', 'Shows the load on the spindle motor, and a sign of dull tools or heavy cuts'],
                    ['Position display (work, machine, and distance to go)', 'Shows where the tool is in the selected coordinate system'],
                    ['Handwheel (manual pulse generator)', 'Jogs the axes with fine control'],
                    ['Alarm and message screen', 'Shows the alarm number and the reason for the stop']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Check the work holding and the tool before each cycle, and keep the doors closed during the cycle.',
                    'Watch the chips: colour, shape and size show whether the speed, the feed and the coolant are correct.',
                    'Listen for chatter, squealing or a change in sound, which signal a dull tool or a loose part.',
                    'Check the coolant flow and the chip evacuation, so that chips do not pack the pocket or wrap around the tool.',
                    'Measure parts at the planned interval with the gauges named in the inspection plan.',
                    'Watch tool life and replace tools by a count or by a schedule, before they fail.'
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Never reach into a machine while the spindle is turning or while the program is in a cycle, and never override or bypass a door interlock. Keep long hair, loose clothing and jewellery away from the machine. Wear safety glasses at all times. Press emergency stop first if a part, a tool or a clamp comes loose.' }
              ]
            },
            {
              id: 'ch38-s2',
              title: 'Adjusting Offsets and Optimizing During Production (20.03)',
              content: [
                { type: 'text', text: 'Parts are measured during production so that tool wear, heat and tool deflection can be corrected. The operator adjusts the tool wear offsets rather than editing the program, because the program has been proven. Changes are small, and each one is recorded.' },
                // { type: 'image', src: '/course-images/machinist/machinist-117-wear-offsets.png', alt: 'Diagram of a measured part dimension versus the target dimension with an arrow to the wear offset adjustment on the control screen, labelled', caption: 'Adjusting wear offsets' },
                {
                  type: 'table',
                  headers: ['Measured result', 'Cause', 'Adjustment'],
                  rows: [
                    ['Outside diameter on the lathe is 0.002 inch large', 'Tool wear or tool push-off', 'Adjust the X wear offset by 0.002 inch in diameter (the direction that cuts smaller, which depends on the control); check the sign of the change'],
                    ['Bore on the lathe is 0.001 inch small', 'Boring tool wear or deflection', 'Adjust the X wear offset so that the tool moves out by the amount of the error on the diameter'],
                    ['Length on the lathe is 0.003 inch long', 'Z offset is wrong or the part is not seated against the stop', 'Adjust the Z wear offset by 0.003 inch and check the seating'],
                    ['Mill pocket or slot is too narrow', 'Cutter is smaller than the D value or has worn', 'Decrease the D (radius) offset so that the tool cuts more on each wall'],
                    ['Mill outside profile is too large', 'Cutter wear or an offset error', 'Decrease the D offset by half the error on each side'],
                    ['Hole depth is wrong on one tool', 'Tool length offset error', 'Correct the H offset for that tool'],
                    ['Surface finish gets worse during the run', 'Worn insert or built-up edge', 'Index or replace the insert, and check speed, feed and coolant']
                  ]
                },
                { type: 'text', text: 'Make small adjustments of about half the error first, then cut and measure again. Large changes in one step can overshoot the size and ruin the part. If the same correction is needed for every part, there may be a trend such as tool wear or heat, and the cause should be found rather than only corrected. If the tool is changed, the offsets must be re-measured and the first part must be checked.' },
                { type: 'callout', style: 'exam-tip', text: 'To correct a size, change the wear offset, not the program. Know the direction: on a lathe, an outside diameter that is too large needs a change that makes the tool cut smaller, and an inside bore that is too small needs a change that makes the tool cut larger. For a mill, a smaller D removes more material and a larger D leaves more.' }
              ]
            },
            {
              id: 'ch38-s3',
              title: 'Troubleshooting, Alarms and Finishing the Job (20.04)',
              content: [
                { type: 'text', text: 'When a machine stops with an alarm or produces a bad part, the operator must find whether the cause is in the program, the setup, the tooling or the machine. The alarm number and message are the first clue. If the problem is a machine fault (for example servo, spindle or hydraulic faults), the operator reports it to maintenance and does not attempt repairs outside the scope of the job.' },
                // { type: 'image', src: '/course-images/machinist/machinist-118-cnc-troubleshooting.png', alt: 'Flowchart starting from an alarm or defect (chatter, dimension drift, tool breakage) through checks of offsets, tool condition, speeds and work holding to a corrective action, labelled', caption: 'CNC troubleshooting' },
                {
                  type: 'table',
                  headers: ['Symptom or alarm', 'Possible cause', 'Action'],
                  rows: [
                    ['Program stops with a syntax or format alarm', 'Missing code, wrong letter, missing decimal point or a bad block', 'Find the line shown in the alarm, correct the block and check the blocks nearby'],
                    ['Overtravel alarm', 'Axis has reached its travel limit; work offset or tool length wrong', 'Check the work offset, the tool offset, and the program position; jog back as the manual describes'],
                    ['Tool does not change', 'Tool change arm or magazine fault, or the door open', 'Check the alarm, the door, the air pressure and the tool pocket; call maintenance if needed'],
                    ['Spindle overload alarm', 'Dull tool, heavy cut or wrong speed', 'Reduce the load, check the tool, and check speed and feed'],
                    ['Chatter', 'Loose work, long tool, wrong speed or worn tool', 'Reduce tool stick-out, change speed or feed, improve clamping, replace the tool'],
                    ['Tool breakage', 'Heavy feed, packed chips, wrong offset or hard spot in the material', 'Stop, find the cause, and check the offsets and the program before restarting'],
                    ['Part size drifts during the run', 'Tool wear, heat growth or loose work holding', 'Adjust offsets, check the coolant temperature and the clamping'],
                    ['Axis position error or servo alarm', 'Mechanical binding, crash or drive fault', 'Stop, check for a collision, and report to maintenance'],
                    ['Low coolant or lubrication alarm', 'Empty tank, blocked line or a failed pump', 'Refill or report; do not run the machine without lubrication']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Stop the machine safely with feed hold or emergency stop, and make the area safe.',
                    'Read and record the alarm number and message, and the program line where it stopped.',
                    'Decide if the fault is the program, the setup, the tooling or the machine.',
                    'Correct what is in the operator scope, and report the rest to the supervisor or maintenance.',
                    'Check the work offset, the tool offsets and the first moves before restarting after a crash.',
                    'Inspect the first part after any fault or tool change.'
                  ]
                },
                { type: 'text', text: 'At the end of the job, the operator completes the production records, saves any program changes with a revision note, removes the tools and the work holding, cleans the machine and the chip conveyor, and returns tools and gauges to storage. Final inspection is done according to the inspection plan, and nonconforming parts are separated and reported.' },
                { type: 'callout', style: 'warning', text: 'After a crash, do not just restart the program. Check the spindle, the tool holder, the vise and the way covers for damage, and check that the offsets have not been changed. Report the crash to the supervisor, since the machine may need a check before it makes accurate parts.' },
                { type: 'callout', style: 'exam-tip', text: 'Troubleshooting questions often have several possible causes. Choose the most likely cause first and the simplest and safest check: wrong offset, wrong tool, wrong work holding or a program error, before suspecting a machine fault.' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'part-9',
      number: 9,
      title: 'Exam Strategy and Mock Exam',
      description: 'Everything you need on exam day: the structure of the Red Seal Machinist exam, the weighting of every MWA, time management, how to approach each type of question, a machining calculation toolkit, a last-minute review and the full 135-question timed mock exam.',
      weight: '135 questions (100% of Total Exam)',

      chapters: [
        // ============================================================
        // CHAPTER 39 — EXAM STRATEGY AND MOCK EXAM (FINAL CHAPTER)
        // ============================================================
        {
          id: 'ch-39',
          number: 39,
          title: 'Exam Strategy and Mock Exam',
          subtitle: 'Exam structure, MWA weighting, time management, question approach, calculation toolkit and the full 135-question timed mock exam',
          isFree: false,
          isMockExam: true,
          estimatedMinutes: 30,

          sections: [
            {
              id: 'ch39-s1',
              title: '39.1 Exam Structure',
              content: [
                { type: 'text', text: 'The Red Seal Machinist exam is a written, multiple-choice exam based on the Red Seal Occupational Standard (RSOS). Every question has four options with exactly one correct answer, and there is no penalty for a wrong answer, so never leave a question blank.' },
                {
                  type: 'table',
                  headers: ['Exam Feature', 'Detail'],
                  rows: [
                    ['Number of questions', '135'],
                    ['Format', 'Multiple choice, four options, one correct answer'],
                    ['Marks per question', '1'],
                    ['Passing mark', '70% (95 correct answers out of 135, because 70% of 135 is 94.5)'],
                    ['Writing time', '4 hours'],
                    ['Formulas and constants', 'The exam provides a list of formulas and the value of pi (3.1416); see section 39.5'],
                    ['Acronyms', 'A list of acronyms is provided with the exam'],
                    ['Personal devices', 'Not allowed in the exam room; follow the examiner instructions about calculators and scrap paper']
                  ]
                },
                {
                  type: 'table',
                  headers: ['Question Type', 'Share of Exam', 'What It Tests', 'Example'],
                  rows: [
                    ['Knowledge and Recall', '10 to 20%', 'Facts and definitions about performing a sub-task', 'What is the purpose of a dial indicator on a lathe setup?'],
                    ['Procedural and Application', '50 to 60%', 'Steps, calculations and applying knowledge to a situation', 'What is the correct sequence for setting up a vise and finding the part zero on a mill?'],
                    ['Critical Thinking', '25 to 35%', 'Analyzing a situation, finding causes and multi-step calculations', 'A turned diameter tapers by 0.002 inch over 3 inches; what is the most likely cause and the correction?']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'More than half of the exam is procedural and application, and about a third is critical thinking, so learn the order of the steps and the reason for each one, not only the facts.',
                    'Critical thinking is a much larger share than on many trades, so practise finding causes from symptoms and doing multi-step calculations.',
                    'You need 95 correct answers to pass, so you can miss up to 40 questions.',
                    'Bring the required identification and documents on exam day, arrive early and follow the examiner instructions.'
                  ]
                }
              ]
            },
            {
              id: 'ch39-s2',
              title: '39.2 MWA Weighting and Where to Study',
              content: [
                { type: 'text', text: 'The weighting table shows how many of the 135 questions come from each MWA. Percentages are calculated from the question counts and rounded to one decimal place. Use the table to divide your study time: three MWAs (lathes, milling machines and CNC machines) together make up about 61% of the exam.' },
                {
                  type: 'table',
                  headers: ['MWA', 'Title', 'Questions', 'Share of Exam', 'Course Chapters'],
                  rows: [
                    ['A', 'Common occupational skills', '13', '9.6%', '1 to 6'],
                    ['B', 'Benchwork', '11', '8.1%', '7 to 10'],
                    ['C', 'Power saws', '8', '5.9%', '11 to 13'],
                    ['D', 'Drill presses', '9', '6.7%', '14 to 16'],
                    ['E', 'Conventional lathes', '28', '20.7%', '17 to 22'],
                    ['F', 'Conventional milling machines', '28', '20.7%', '23 to 28'],
                    ['G', 'Precision grinding machines', '11', '8.1%', '29 to 32'],
                    ['H', 'CNC machines', '27', '20.0%', '33 to 38'],
                    ['', 'TOTAL', '135', '100%', '39 (this chapter)']
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Spend your study time in proportion to the weights, but not only there. Measuring, safety, print reading and speeds and feeds appear in every MWA, so a strong grasp of MWA A makes the machine-specific questions easier.' }
              ]
            },
            {
              id: 'ch39-s3',
              title: '39.3 Time Management',
              content: [
                { type: 'text', text: 'You have 4 hours for 135 questions. A simple plan makes sure every question gets an answer. Divide the total writing time by the number of questions to find your average time per question.' },
                {
                  type: 'table',
                  headers: ['Pacing Point', 'Calculation', 'Target'],
                  rows: [
                    ['Average time per question', '240 minutes divided by 135 questions', 'About 1.8 minutes (about 107 seconds) per question'],
                    ['Halfway checkpoint', 'About 68 questions should be done by 2 hours', 'If you are behind, speed up; if you are ahead, use the extra time on harder questions'],
                    ['First pass', 'Answer every question you can do in about 2 minutes', 'Finish the first pass with about 40 minutes in hand'],
                    ['Review time', 'Aim to keep 15 to 20 per cent of your time (about 35 to 50 minutes)', 'Use it for skipped questions, calculations and for checking answers']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Short knowledge questions take less than a minute, which gives you time for calculation and scenario questions.',
                    'Calculation questions with several steps can take 3 or more minutes; if one is taking longer, mark it, guess and return later.',
                    'Answer every question before time runs out. A guess costs nothing.',
                    'Do not change an answer without a clear reason, because your first reading is often correct.',
                    'Take short breaks to rest your eyes and stretch if the exam rules allow it.'
                  ]
                }
              ]
            },
            {
              id: 'ch39-s4',
              title: '39.4 Question Approach',
              content: [
                { type: 'text', text: 'A steady routine works for every question type. Read the whole question, decide what is being asked, think of the answer before you look at the options, and then match it to the choices.' },
                {
                  type: 'table',
                  headers: ['Step', 'Action', 'Why'],
                  rows: [
                    ['1', 'Read the question and the last line first to see what is asked', 'Shows whether it is asking for a cause, a first step, a calculation or an exception'],
                    ['2', 'Underline key words such as FIRST, NEXT, MOST LIKELY, NOT and EXCEPT', 'These words change the answer'],
                    ['3', 'Think of your own answer before reading the options', 'Stops the options from steering you toward a trap'],
                    ['4', 'Read all four options and remove those that are clearly wrong', 'Improves your chances even when you are unsure'],
                    ['5', 'Choose the best answer, mark it and move on', 'Saves time for review']
                  ]
                },
                {
                  type: 'list',
                  items: [
                    'Break long scenario questions into parts: what is the symptom, what is the likely cause and what is the correct next step.',
                    'For calculation questions, estimate first, then calculate. If your answer is far from your estimate, check again, especially units and decimal places.',
                    'Safety questions: when a question asks what to do first, the answer is usually to make the situation safe (stop the machine, secure the work, remove the hazard) before anything else.',
                    'Setup questions: remember the sequence of clean, locate, clamp, indicate or touch off, set offsets, then a first cut with a measurement.',
                    'Troubleshooting questions: start with the most common cause. Chatter points to rigidity, speed or tool condition; a taper points to alignment or deflection; a size error on every part points to an offset or a measurement error.',
                    'Watch for two answers that look alike. One of them is usually correct and the other has a small wrong detail such as the wrong direction, unit or sign.',
                    'Eliminate options that use words such as always or never unless the rule is a true safety rule.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Critical thinking questions often give a symptom and ask for the cause or the correction. Ask yourself what changed, which part of the process is responsible (the machine, the tool, the work holding, the program or the measurement), and which correction fixes that cause rather than hiding the symptom.' }
              ]
            },
            {
              id: 'ch39-s5',
              title: '39.5 Calculation Toolkit',
              content: [
                { type: 'text', text: 'Calculation questions are usually procedural or critical thinking. The exam provides a list of formulas and the value of pi (3.1416), but you must know when and how to use each one. The formulas below are standard machining relationships; check them against the formula list you are given. Always check the units before you calculate.' },
                {
                  type: 'table',
                  headers: ['Calculation', 'Formula', 'Worked Example'],
                  rows: [
                    ['Spindle speed (inch)', 'RPM = cutting speed in ft/min x 3.82 / diameter in inches', 'Cutting speed 100 ft/min on 2 inch stock: 100 x 3.82 / 2 = 191 RPM'],
                    ['Spindle speed (metric)', 'RPM = cutting speed in m/min x 1000 / (3.1416 x diameter in mm)', '60 m/min on a 25 mm cutter: 60 000 / (3.1416 x 25) = about 764 RPM'],
                    ['Milling feed rate', 'Feed (in/min) = feed per tooth x number of teeth x RPM', '0.004 x 4 teeth x 1000 RPM = 16 in/min'],
                    ['Turning feed rate', 'Feed (in/min) = feed per revolution x RPM', '0.010 x 500 = 5 in/min'],
                    ['Cutting time', 'Time = length of cut / feed rate in in/min', '6 inch cut at 5 in/min = 1.2 minutes'],
                    ['Taper per foot', 'TPF = (D - d) / L x 12', 'D 1.500, d 1.000, L 4 inches: 0.500 / 4 x 12 = 1.5 in/ft'],
                    ['Taper half angle', 'tan (half angle) = (D - d) / (2 x L)', 'D 1.500, d 1.000, L 4: 0.5 / 8 = 0.0625, so about 3.58 degrees'],
                    ['Sine bar height', 'Height = sine bar length x sine of the angle', '5 inch sine bar at 30 degrees: 5 x 0.5 = 2.500 inches of gauge blocks'],
                    ['Thread pitch', 'Pitch = 1 / threads per inch', '1/4-20: pitch = 0.050 inch'],
                    ['Tap drill size (about 75% thread)', 'Tap drill = major diameter - pitch (inch threads)', '3/8-16: 0.375 - 0.0625 = 0.3125 inch (5/16 drill)'],
                    ['Thread depth (60 degree V, single point)', 'Depth = 0.6495 x pitch', '10 TPI: 0.6495 x 0.100 = 0.065 inch'],
                    ['Simple indexing (40 to 1 head)', 'Turns = 40 / number of divisions', '7 divisions: 40 / 7 = 5 5/7 turns, or 5 turns plus 15 holes on a 21-hole circle'],
                    ['Indexing for degrees (40 to 1 head)', 'One turn of the crank = 9 degrees', '27 degrees = 3 turns'],
                    ['Surface speed from RPM', 'ft/min = 3.1416 x diameter in inches x RPM / 12', '3 inch diameter at 400 RPM: 3.1416 x 3 x 400 / 12 = about 314 ft/min'],
                    ['Tapping feed (CNC)', 'Feed (in/min) = RPM / threads per inch', '500 RPM and 20 TPI: 500 / 20 = 25 in/min']
                  ]
                },
                { type: 'text', text: 'Unit conversion to remember: 1 inch = 25.4 mm, and 1 foot = 12 inches. For tolerance questions, find the limits first (basic size plus and minus the tolerance), then compare the measured size to both limits. For a bilateral tolerance of plus or minus 0.002 on 1.250, the limits are 1.248 and 1.252, and the total tolerance is 0.004.' },
                { type: 'callout', style: 'exam-tip', text: 'Speed, feed and taper questions are the most likely calculations. Write the formula, substitute the numbers with their units, and check that the answer is reasonable: a bigger diameter means a lower RPM, and a smaller taper per foot means a flatter taper.' }
              ]
            },
            {
              id: 'ch39-s6',
              title: '39.6 Last-Minute Review of Key Points',
              content: [
                { type: 'text', text: 'Use these points the day before the exam. They link to the main topics of each MWA. If any point is unclear, go back to the chapter named.' },
                {
                  type: 'table',
                  headers: ['MWA', 'Key Points to Remember'],
                  rows: [
                    ['A: Common occupational skills (ch 1 to 6)', 'Safety first: PPE, no gloves or loose clothing near rotating parts, lockout, safe lifting. Read the print: views, dimensions, tolerances, GD&T symbols. Use the right measuring tool and read it correctly. Keep tools and measuring equipment clean, calibrated and stored properly.'],
                    ['B: Benchwork (ch 7 to 10)', 'Layout from a datum with a scriber and a surface plate. File with the correct file for the material and keep the file clean. Tap drill and clearance drill sizes, thread inserts, reamers and finishing.'],
                    ['C: Power saws (ch 11 to 13)', 'Blade pitch: at least 3 teeth in the work. Blade speed and feed to suit the material. Blade tension, tracking and guides on bandsaws. Clamp the work securely and use coolant as needed.'],
                    ['D: Drill presses (ch 14 to 16)', 'Speed falls as drill diameter rises. Centre punch, pilot drill and peck. Clamp the work, never hold it by hand. Countersink, counterbore, ream and tap at the right speeds.'],
                    ['E: Conventional lathes (ch 17 to 22)', 'Tool on centre height, short tool stick-out, speeds and feeds, taper turning methods, threading with the compound at 29.5 degrees, work holding and the tailstock, and alignment errors that cause taper.'],
                    ['F: Conventional milling machines (ch 23 to 28)', 'Climb and conventional milling, squaring a block, finding edges, vise and clamp setup, cutter selection, feeds and speeds, indexing, boring and gear or slot work.'],
                    ['G: Precision grinding machines (ch 29 to 32)', 'Wheel identification, balance, dressing and ring test, magnetic chuck use, light cuts and plenty of coolant, wheel guard and speed limits, and the causes of burn and chatter marks.'],
                    ['H: CNC machines (ch 33 to 38)', 'Axes and coordinate systems, G90 and G91, G00 and G01, G02 and G03, M codes, tool and work offsets, cutter radius compensation, first-run proving with single block, and fixing size errors with wear offsets.']
                  ]
                },
                { type: 'callout', style: 'warning', text: 'Safety rules are tested in every MWA. Remember: stop the machine before measuring, adjusting or cleaning, never use compressed air to blow chips on yourself or others, keep guards in place, wear safety glasses, and never leave the chuck key in the chuck.' }
              ]
            },
            {
              id: 'ch39-s7',
              title: '39.7 Take the Full Mock Exam',
              content: [
                { type: 'text', text: 'The mock exam is a timed practice exam built to match the real one: 135 multiple-choice questions with four options each, drawn from all eight MWAs in proportion to the weighting table, with the same mix of knowledge and recall, procedural and application, and critical thinking questions. Take it when you have finished studying the chapters.' },
                {
                  type: 'list',
                  items: [
                    'Set aside the full 4 hours and sit at a table with only a pencil, scrap paper and a calculator.',
                    'Work through the exam using the routine from section 39.4 and the pacing plan from section 39.3.',
                    'Do not look at the course while you work. Mark skipped questions and return to them at the end.',
                    'When you finish, review every wrong answer and read the explanation. Find the MWA and chapter the question belongs to and study that chapter again.',
                    'A score of 70% or more (95 of 135) matches the passing mark. If you score below that, study your weakest MWAs first and retake the exam after a few days.',
                    'Keep a short list of the topics you missed and review it the day before your real exam.'
                  ]
                },
                { type: 'callout', style: 'exam-tip', text: 'Treat the mock exam like the real exam: timed, quiet and with no help. A realistic practice run shows where your marks are being lost and trains your pacing, and that is worth more than reading the material again.' }
              ]
            }
          ]
        }
      ]
    }
  ]
};

export default machinistCourse;