export const img = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  image: string;
  duration: string;
  priceFrom?: string;
  features: string[];
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "tires",
    title: "Tire Services",
    short: "Precision mounting, balancing & full tire protection plans.",
    description:
      "Your tires are the only contact patch between your vehicle and the road. We deliver laser-precise mounting, dynamic balancing, TPMS service, and honest tire recommendations based on how you actually drive — not commissions.",
    icon: "circle-dot",
    image: img("1558618666-fcd25c85cd64"),
    duration: "30–60 min",
    priceFrom: "Varies",
    features: ["Mounting & Balancing", "Tire Replacement", "TPMS Service", "Rotations & Flat Repair", "Seasonal Storage", "Tread & Wear Analysis"],
    bullets: [
      "Hunter road-force balancing for a glass-smooth ride",
      "Transparent pricing across premium, mid and value tiers",
      "Every install inspected, torqued and re-checked",
    ],
  },
  {
    slug: "brakes",
    title: "Brake Repair",
    short: "Stop confidently with precision brake diagnostics and service.",
    description:
      "Brakes are a safety-critical system. We measure pads, rotors, calipers, fluid and lines against factory specs, show you exactly what we found, and only replace what truly needs replacing.",
    icon: "gauge",
    image: img("1503736334956-4c8f8e92946d"),
    duration: "1–3 hours",
    priceFrom: "Varies",
    features: ["Brake Pad & Rotor Service", "Caliper Replacement", "Brake Fluid Flush", "ABS Diagnostics", "Brake Line Inspection", "Emergency Brake Service"],
    bullets: [
      "Machine measurements, not guesswork",
      "OEM-quality friction materials",
      "Written estimate before any work begins",
    ],
  },
  {
    slug: "engine-diagnostics",
    title: "Engine Diagnostics",
    short: "Advanced scan-tool diagnostics that find the real root cause.",
    description:
      "That check engine light isn't a mystery — it's a message. Using factory-grade scan tools and live data analysis, we decode codes, trace wiring, and pinpoint the actual fault before quoting a single part.",
    icon: "activity",
    image: img("1530046339160-ce3e530c7d2f"),
    duration: "1–2 hours",
    priceFrom: "Diagnostic fee",
    features: ["Check Engine Light", "Live Data Analysis", "OBD-II Scanning", "Wiring & Sensor Tests", "Compression Testing", "Smoke & Vacuum Leak Testing"],
    bullets: [
      "Repair time is never billed for guesswork",
      "Photos and plain-English explanations",
      "Verified fixes with test drive confirmation",
    ],
  },
  {
    slug: "oil-change",
    title: "Oil Change",
    short: "Fast, factory-correct oil service with a full courtesy inspection.",
    description:
      "The single most important thing you can do for an engine's longevity. We use the exact viscosity and spec your manufacturer calls for, and while you're in, we run a 21-point courtesy inspection at no extra cost.",
    icon: "droplet",
    image: img("1486262715619-67b85e0b08d3"),
    duration: "30–45 min",
    priceFrom: "Varies",
    features: ["Conventional & Synthetic", "Filter Replacement", "Fluid Top-Offs", "21-Point Courtesy Check", "Maintenance Records", "Oil Life Reset"],
    bullets: [
      "Factory-spec oil and filters only",
      "Vehicle returned clean with a fresh air freshener",
      "Your choice of fresh scent on pickup",
    ],
  },
  {
    slug: "wheel-alignment",
    title: "Wheel Alignment",
    short: "Laser-precision alignment for even wear and razor-straight driving.",
    description:
      "Pulled, wandering, or eating tires unevenly? We use computerized laser alignment equipment to dial camber, caster and toe to exact factory angles — restoring handling and protecting your tire investment.",
    icon: "compass",
    image: img("1560958089-b8a1929cea89"),
    duration: "45–75 min",
    priceFrom: "Varies",
    features: ["3D Computerized Alignment", "Camber / Caster / Toe", "Steering Angle Reset", "Wear Pattern Analysis", "Suspension Pre-Check", "Alignment Printout"],
    bullets: [
      "Before/after printout included",
      "Fixes uneven tire wear at the source",
      "Recalibrated steering angle sensors",
    ],
  },
  {
    slug: "suspension",
    title: "Suspension",
    short: "Restore ride quality with complete steering & suspension service.",
    description:
      "From worn struts to a sagging ride, we diagnose and rebuild steering and suspension systems with OEM-quality components — returning the smooth, planted, predictable feel your car had when it was new.",
    icon: "waves",
    image: img("1494905998402-395d579af36f"),
    duration: "2–5 hours",
    priceFrom: "Varies",
    features: ["Shocks & Struts", "Control Arms & Bushings", "Ball Joints & Tie Rods", "Springs & Coilovers", "Steering Rack Repair", "Axles & CV Joints"],
    bullets: [
      "Multi-point inspection included",
      "Premium and OE-grade parts options",
      "Alignment included with major jobs",
    ],
  },
  {
    slug: "battery",
    title: "Battery Replacement",
    short: "Testing, charging and replacement with free charging-system checks.",
    description:
      "Dead batteries rarely announce themselves politely. We load-test batteries and the entire charging system — alternator, starter and cables — so you never get stranded by a part that's simply 'still working.'",
    icon: "battery-charging",
    image: img("1552519507-da3b142c6e3d"),
    duration: "20–40 min",
    priceFrom: "Varies",
    features: ["Load & CCA Testing", "Free Charging System Check", "Battery Replacement", "Terminal & Cable Service", "Parasitic Draw Testing", "New & Refurbished Options"],
    bullets: [
      "Full charging system diagnosis before selling parts",
      "Correct group size and cold-cranking amps",
      "Recycling of your old battery included",
    ],
  },
  {
    slug: "fleet",
    title: "Fleet Services",
    short: "Managed maintenance programs for small and growing fleets.",
    description:
      "We keep commercial vehicles turning revenue, not downtime. Scheduled PM programs, transparent per-vehicle records, and priority bays mean your fleet stays productive and inspection-ready, all year long.",
    icon: "truck",
    image: img("1620916566398-39f1143ab7be"),
    duration: "Custom",
    features: ["Preventive Maintenance Plans", "DOT & Safety Inspections", "Priority Scheduling", "Digital Service Records", "Monthly Fleet Reporting", "Emergency Turnaround"],
    bullets: [
      "Fixed-rate PM packages for easy budgeting",
      "One point of contact for your whole fleet",
      "Text/email alerts the moment a unit is ready",
    ],
  },
];

export const serviceImages = {
  "tires": img("1558618666-fcd25c85cd64"),
  "brakes": img("1503736334956-4c8f8e92946d"),
  "engine-diagnostics": img("1530046339160-ce3e530c7d2f"),
  "oil-change": img("1486262715619-67b85e0b08d3"),
  "wheel-alignment": img("1560958089-b8a1929cea89"),
  "suspension": img("1494905998402-395d579af36f"),
  "battery": img("1552519507-da3b142c6e3d"),
  "fleet": img("1620916566398-39f1143ab7be"),
};

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Honest and knowledgeable mechanics. We have been going to Horton's Garage for years. The owner is fair when giving an estimate and when you pick up your vehicle it is clean with an air freshener of your choice. We highly recommend Horton's Garage LLC to family and friends.",
    name: "Sarah M.",
    detail: "Mazda 3 · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "Knowledgeable staff! Professional, extremely courteous and kind. They informed me verbally and with pictures along with the quote before beginning service. The shop is much larger than you would think in a neighborhood.",
    name: "Keisha R.",
    detail: "Kia Soul · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "Amazing service and top tier staff! They were able to get me in quickly, give me a thorough report on my new vehicle, and get me on my way.",
    name: "David W.",
    detail: "Honda Civic · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "They checked the whole car and advised me — without pressure! — of cost and options. Nice folks to deal with.",
    name: "Tom H.",
    detail: "Toyota Highlander · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "Very professional. He knew right away what was wrong with my truck, got it fixed within two days. This place is no joke! If you need work done on your vehicle, definitely check him out. Way cheaper than the dealership, and he's honest!",
    name: "Marcus T.",
    detail: "Ford F-150 · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "I brought my car in to get checked out and Horton's techs diagnosed the problem and fixed it right away.",
    name: "Priya S.",
    detail: "Chrysler Pacifica · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "Highly responsive, responsible, and professional, getting the job done right. I recommend Horton's Garage to everyone.",
    name: "Danny C.",
    detail: "Chevrolet C1500 · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "While setting up his new shop, I was on and off the lift in 30 minutes to repair an ABS issue. If you don't already go to Horton's Garage, you should.",
    name: "Bill A.",
    detail: "BMW 530i · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "I really enjoyed my experience. Everyone was very kind. I had everything explained to me, even the parts removed were shown to me and explained. I feel so comfortable at Horton's. I will always use Horton's Garage for my auto care needs.",
    name: "Yolanda P.",
    detail: "Toyota Camry · Verified Google review",
    rating: 5,
  },
  {
    quote:
      "Quick and to the point — James will talk you through everything. Perfection done right every time.",
    name: "Cory L.",
    detail: "Dodge Durango · Verified Google review",
    rating: 5,
  },
];

export const stats = [
  { value: 3500, suffix: "+", label: "Vehicles Serviced", decimals: 0 },
  { value: 7, suffix: "+", label: "Years of Experience", decimals: 0 },
  { value: 98, suffix: "%", label: "Customer Satisfaction", decimals: 0 },
  { value: 4.9, suffix: "★", label: "Google Rating", decimals: 1 },
  { value: 8000, suffix: "+", label: "Tires Installed", decimals: 0 },
  { value: 12000, suffix: "+", label: "Repairs Completed", decimals: 0 },
];

export const whyUs = [
  {
    icon: "award",
    title: "Certified Technicians",
    text: "Factory-trained pros who explain every repair in plain English.",
  },
  {
    icon: "cpu",
    title: "Advanced Diagnostics",
    text: "Factory-grade scan tools and live-data analysis pinpoint real faults.",
  },
  {
    icon: "heart-handshake",
    title: "Honest, No-Pressure",
    text: "Quotes with photos before any work — we fix what's broken, not what's not.",
  },
  {
    icon: "shield-check",
    title: "Warranty Protection",
    text: "Backed workmanship and quality parts on every service we perform.",
  },
  {
    icon: "zap",
    title: "Fast Turnaround",
    text: "Rapid scheduling, priority bays and same-day service whenever possible.",
  },
  {
    icon: "badge-dollar-sign",
    title: "Competitive Pricing",
    text: "Dealership-grade quality without the dealership-sized invoice.",
  },
  {
    icon: "sparkles",
    title: "Premium Customer Care",
    text: "Clean vehicle returns, fresh scent of your choice, and follow-up check-ins.",
  },
  {
    icon: "warehouse",
    title: "Modern Workshop",
    text: "A larger-than-it-looks neighborhood shop with full lifts and proper tooling.",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Book & Diagnose",
    text: "Schedule online or call. We run advanced diagnostics and inspect your vehicle end to end.",
  },
  {
    num: "02",
    title: "Photo Estimate",
    text: "You receive a clear, itemized estimate with photos — approve only what you want done.",
  },
  {
    num: "03",
    title: "Precision Repair",
    text: "Our techs complete the work with OEM-quality parts and factory-spec techniques.",
  },
  {
    num: "04",
    title: "Clean Handover",
    text: "Your vehicle is returned clean, tested and road-verified — with a fresh-scent air freshener.",
  },
];

export const galleryItems = [
  { src: img("1503736334956-4c8f8e92946d"), alt: "Precision brake service in our Indianapolis workshop", cat: "Workshop", w: 1600, h: 1067 },
  { src: img("1558618666-fcd25c85cd64"), alt: "High-performance tire mounted and balanced", cat: "Tires", w: 1600, h: 1067 },
  { src: img("1530046339160-ce3e530c7d2f"), alt: "Engine bay diagnostics under the hood", cat: "Diagnostics", w: 1600, h: 1067 },
  { src: img("1633265486064-086b219458ec"), alt: "Vehicle raised on a lift in our workshop", cat: "Workshop", w: 1600, h: 1067 },
  { src: img("1560958089-b8a1929cea89"), alt: "Wheel alignment and rim close-up", cat: "Tires", w: 1600, h: 1067 },
  { src: img("1578844251758-2f71da64c96f"), alt: "Premium tires ready for installation", cat: "Tires", w: 1600, h: 1067 },
  { src: img("1486262715619-67b85e0b08d3"), alt: "Oil change and maintenance service", cat: "Service", w: 1600, h: 1067 },
  { src: img("1580273916550-e323be2ae537"), alt: "European performance vehicle serviced", cat: "Vehicles", w: 1600, h: 1067 },
  { src: img("1552519507-da3b142c6e3d"), alt: "Performance vehicle in for service", cat: "Vehicles", w: 1600, h: 1067 },
  { src: img("1489824904134-891ab64532f1"), alt: "Workshop tooling and equipment", cat: "Workshop", w: 1600, h: 1067 },
  { src: img("1625047509168-a7026f36de04"), alt: "Technician performing under-hood repair", cat: "Service", w: 1600, h: 1067 },
  { src: img("1494905998402-395d579af36f"), alt: "Suspension-ready performance vehicle", cat: "Vehicles", w: 1600, h: 1067 },
  { src: img("1502877338535-766e1452684a"), alt: "Customer vehicle ready for pickup", cat: "Vehicles", w: 1600, h: 1067 },
  { src: img("1583121274602-3e2820c69888"), alt: "Night-time service bay and lighting", cat: "Workshop", w: 1600, h: 1067 },
  { src: img("1518987048-93e29699e79a"), alt: "Alloy wheel detail and brake package", cat: "Tires", w: 1600, h: 1067 },
  { src: img("1592280771190-3e2e4d571952"), alt: "Modern automotive workshop interior", cat: "Workshop", w: 1600, h: 1067 },
];

export const faqs = [
  {
    q: "Do I need an appointment for repairs?",
    a: "Appointments are preferred so we can reserve a bay and your technician. That said, we keep capacity for walk-ins when possible — call ahead and we'll usually squeeze you in the same day.",
  },
  {
    q: "How much does a diagnostic cost?",
    a: "Diagnostics start with a transparent evaluation fee. The fee covers our scan, inspection and live-data analysis, and it's always applied against the repair if you choose to proceed with us.",
  },
  {
    q: "Do you provide estimates before work begins?",
    a: "Always. You'll receive a clear, itemized estimate with photos of anything we recommend — and no work happens without your approval. No surprises, no pressure.",
  },
  {
    q: "What brands do you service?",
    a: "We work on nearly every make and model — gasoline and hybrid — with particular expertise in BMW, Chevrolet, Ford, Honda, Toyota, Ram and Dodge. If we can't do it properly, we'll tell you honestly.",
  },
  {
    q: "Is there a warranty on repairs?",
    a: "Yes. Our workmanship and parts are backed by our service warranty. As a NAPA AutoCare center, qualifying repairs are also supported through the national NAPA AutoCare warranty network.",
  },
  {
    q: "Can you help with tires I bought elsewhere?",
    a: "Absolutely. We can mount and balance tires purchased anywhere, or help you buy the right set for your vehicle and driving style at honest, transparent pricing.",
  },
  {
    q: "Do you offer roadside or towing assistance?",
    a: "Yes — our affiliated towing and recovery service covers the Indianapolis area. If your vehicle can't make it in, call us and we'll help you get it here.",
  },
  {
    q: "How do I know my vehicle will be ready on time?",
    a: "We give you a realistic timeline up front and keep you posted by text or phone. Most routine services are same-day, and we communicate instantly if anything changes.",
  },
  {
    q: "Do you handle commercial vehicles and fleets?",
    a: "Yes. Our fleet program offers scheduled PMs, priority bays, digital service records and monthly reporting to keep your vehicles on the road and inspection-ready.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards, debit, and cash. Ask about our repeat-customer rewards — your next visit comes with a $10 credit coin.",
  },
];

export const vehicleOptions = ["Sedan / Coupe", "SUV / Crossover", "Truck", "Van / Minivan", "Hybrid / EV", "Commercial / Fleet"];

export const blogPosts = [
  {
    slug: "why-check-engine-light-came-on",
    title: "Why Your Check Engine Light Is On (And Why It's Not The End Of The World)",
    excerpt:
      "A glowing check engine light doesn't mean catastrophic failure. Here's what the codes really tell us, what to do first, and why ignoring it always costs more.",
    date: "2026-07-18",
    readTime: "6 min",
    image: img("1530046339160-ce3e530c7d2f"),
    tag: "Diagnostics",
    content: [
      { h: "It's a message, not a verdict", p: "The check engine light is your car's way of saying \"look at me.\" The engine computer continuously monitors dozens of sensors, and it illuminates the light when a value falls outside its expected range. Most of the time it points to something small and fixable — a loose fuel cap, a tired oxygen sensor, a failing ignition coil." },
      { h: "Solid light vs. flashing light", p: "A steady light means schedule a diagnosis soon. A flashing light means the system is actively misfiring and raw fuel is entering the exhaust — that can damage the catalytic converter, so pull over and call us promptly. Understanding the difference saves you panic, and money." },
      { h: "Why ignoring it is the expensive option", p: "A small issue like a vacuum leak can slowly ruin engine performance and fuel economy, and a damaged converter can add $1,000+ to the bill. When we read the codes, we don't stop at the code itself — we use live data, wiring diagrams and test drives to trace the root cause so we replace the part that's actually broken." },
      { h: "What we do at Horton's Garage", p: "You get a plain-English explanation, photos, and an itemized estimate before we touch a single tool. No work happens without your approval. If you want to know what your car is trying to tell you, bring it in — or call us and we'll talk you through it first." },
    ],
  },
  {
    slug: "tire-wear-patterns-decoded",
    title: "How To Read Your Tires: Wear Patterns That Diagnose Your Car",
    excerpt:
      "Your tires are forensic evidence. Edge wear, center wear, cupping and feathering each point to a specific mechanical problem — before it strands you.",
    date: "2026-06-22",
    readTime: "7 min",
    image: img("1558618666-fcd25c85cd64"),
    tag: "Tires",
    content: [
      { h: "The tread tells a story", p: "Tires wear unevenly for a reason. Shoulders worn on both edges usually mean underinflation; a worn center strip means overinflation; one shoulder worn down means alignment is off. Each pattern points to a specific fix, and catching it early protects both your tires and your suspension." },
      { h: "Cupping and feathering", p: "A scalloped, cupped appearance is a classic shock or strut symptom. Feathering — smooth on one side of a tread block and sharp on the other — points to toe misalignment. These don't fix themselves, but they're all very fixable with proper parts and a precision alignment." },
      { h: "The 4-tire rotation habit", p: "Rotating tires every 5,000–7,500 miles evens out normal wear differences between drive and non-drive axles. We include rotation in routine maintenance, and it's one of the cheapest ways to extend the life of a set." },
      { h: "Check your air monthly", p: "Tires can lose 1 psi per month and even more with temperature swings. A quick monthly check, or letting us do it during a courtesy inspection, is the simplest insurance against blowouts and premature wear." },
    ],
  },
  {
    slug: "brake-noise-mean-when-worry",
    title: "Brake Noises Decoded: When To Worry And When To Wait",
    excerpt:
      "Squeal, grind, click or thump — not every brake sound is an emergency. Here's how to tell the difference and avoid paying for panic repairs.",
    date: "2026-05-14",
    readTime: "5 min",
    image: img("1503736334956-4c8f8e92946d"),
    tag: "Brakes",
    content: [
      { h: "The morning squeal", p: "A brief squeal on the first few stops, especially after rain or overnight, is often just surface moisture or light corrosion on the rotors. If it clears quickly and stops after a few applications, it usually isn't urgent." },
      { h: "The steady grind", p: "A metallic grinding that continues at every stop means pad material is gone and metal is contacting metal. This is urgent — it damages rotors, calipers and can compromise stopping distance. Don't drive on it longer than necessary." },
      { h: "Pulsation and thumps", p: "A pedal that pulses or a thumping sensation while braking often means warped rotors. We measure rotor runout with a dial indicator rather than guessing, and we'll give you options from resurfacing to replacement." },
      { h: "Our zero-pressure approach", p: "When you bring a noise in, we strip the brakes, measure everything, and show you the actual pad and rotor condition with photos. If the noise is harmless, we'll tell you — and we won't sell you parts you don't need." },
    ],
  },
  {
    slug: "oil-change-synthetic-vs-conventional",
    title: "Synthetic vs. Conventional Oil: What Your Engine Actually Needs",
    excerpt:
      "The oil aisle is a maze of marketing. Here's the plain truth about viscosity, intervals, and which oil your car really wants.",
    date: "2026-04-02",
    readTime: "6 min",
    image: img("1486262715619-67b85e0b08d3"),
    tag: "Maintenance",
    content: [
      { h: "Viscosity is the only number that matters most", p: "The \"5W-30\" on the bottle tells you how the oil flows when cold and hot. Using the wrong viscosity is the fastest way to shorten engine life — the manufacturer's recommendation is the specification, not a suggestion." },
      { h: "Synthetic vs. conventional", p: "Synthetic oil is engineered for better high-temperature stability, cleaner engines and longer change intervals, and it's especially valuable in turbocharged and modern direct-injection engines. Conventional oil is fine for many older, low-stress engines — and significantly cheaper." },
      { h: "Never trust the marketing, trust the spec", p: "Some cars explicitly require synthetic. Others are fine with conventional. The owner's manual — and our factory-spec lookup — answers the question better than any label. We stock both and will recommend what's genuinely right for your engine and your budget." },
      { h: "The 21-point courtesy check", p: "Every oil change at Horton's Garage includes a 21-point courtesy inspection covering fluids, belts, hoses, filters, tires and brakes. You leave knowing the whole vehicle is healthy — not just the oil." },
    ],
  },
  {
    slug: "alignment-basics-guide",
    title: "The Wheel Alignment Guide: Signs, Savings And The Printout",
    excerpt:
      "A pull, a crooked steering wheel, or mysterious tire wear are all alignment clues. Learn the signs, what causes them, and why a printout matters.",
    date: "2026-03-10",
    readTime: "5 min",
    image: img("1560958089-b8a1929cea89"),
    tag: "Alignment",
    content: [
      { h: "Three angles, one goal", p: "Alignment sets camber, caster and toe to your vehicle's factory angles. Done right, the car tracks straight, the steering self-centers, and tires wear evenly across the full tread face." },
      { h: "The warning signs", p: "Your car pulls to one side on a flat road. The steering wheel sits off-center when driving straight. Tires wear more on one shoulder. Or a recent pothole left you wondering. Any of these are good reasons for a check — alignment is also recommended after suspension work or new tires." },
      { h: "Why a printout matters", p: "A proper alignment delivers a before/after printout showing each angle measured against the factory range. If a shop can't show you the numbers, they might not be measuring at all. We always print yours." },
      { h: "Suspension first, alignment second", p: "Worn tie rods, ball joints or control arms can mask or cause misalignment. That's why we pre-check the suspension before aligning — it's the difference between a fix that lasts and a fix that doesn't." },
    ],
  },
  {
    slug: "battery-maintenance-stranded",
    title: "Dead Battery Season: How To Never Get Stranded Again",
    excerpt:
      "Extreme temperatures are the enemies of batteries. Here's how to know when yours is on its way out — before it leaves you at the gas station.",
    date: "2026-02-08",
    readTime: "4 min",
    image: img("1552519507-da3b142c6e3d"),
    tag: "Electrical",
    content: [
      { h: "The 3-5 year rule", p: "Most car batteries last three to five years. After that, every season is a gamble — and cold weather is brutally honest about a weak battery's cold-cranking amps." },
      { h: "The warning signs", p: "Slow cranking when starting, headlights that dim at idle, an old battery date code, or corrosion on the terminals. Any one of these is a reason to have the battery load-tested before it leaves you stranded." },
      { h: "Test the system, not just the battery", p: "A failing alternator or a parasitic draw can kill a brand-new battery in weeks. That's why we test the whole charging system — alternator output, starter draw and cable condition — before recommending a replacement." },
      { h: "What we replace it with", p: "We install the correct group size and cold-cranking amp rating for your vehicle, clean and protect the terminals, recycle the old battery, and re-test the system when we're done. In and out in about half an hour." },
    ],
  },
];

export const makesMarquee = [...site_makes(), "Tire Service", "Brake Repair", "Diagnostics", "Oil Change", "Alignment", "Suspension", "Fleet Care"].map((m, i) => ({ id: i, label: m }));

function site_makes() {
  return ["BMW", "Chevrolet", "Ford", "Honda", "Toyota", "Ram", "Dodge", "Kia", "Nissan", "Hyundai", "Jeep", "GMC", "Mazda", "Chrysler", "Fiat", "Lexus", "Subaru", "Volkswagen"];
}
