export const gymInfo = {
  name: "ROCK XTREME FITNESS 2.0",
  shortName: "ROCK XTREME FITNESS",
  edition: "2.0",
  locationShort: "Utai, Chhattisgarh",
  address: "College Colony, Near Govt. School & Utai Thana, Utai, Chhattisgarh",
  phones: [
    {
      label: "Primary Desk",
      display: "+91 90983 83898",
      raw: "9098383898",
      tel: "tel:+919098383898",
      wa: "919098383898",
    },
    {
      label: "Alternate Line",
      display: "+91 81090 03555",
      raw: "8109003555",
      tel: "tel:+918109003555",
      wa: "918109003555",
    },
  ],
  timingsNote:
    "Morning & evening training batches available. Call or message on WhatsApp to confirm current batch timings.",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=College+Colony,+Near+Govt.+School+%26+Utai+Thana,+Utai,+Chhattisgarh&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=College+Colony,+Near+Govt.+School+%26+Utai+Thana,+Utai,+Chhattisgarh",
};

export const getWhatsAppUrl = (
  phone = gymInfo.phones[0].wa,
  message = "Hi, I would like to enquire about membership at ROCK XTREME FITNESS 2.0 in Utai."
) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export const heroData = {
  locationTag: "College Colony • Near Govt. School & Utai Thana",
  headlineLines: ["IRON.", "DISCIPLINE.", "UTAI."],
  description:
    "Strength training, free weights, cardio conditioning, and personal coaching at ROCK XTREME FITNESS 2.0.",
  backgroundImage:
    "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920",
};

export const aboutContent = {
  eyebrow: "About The Gym",
  headline: "A gym built around iron, space to move, and honest coaching.",
  paragraphs: [
    "ROCK XTREME FITNESS 2.0 serves lifters, students, and working regulars across Utai from College Colony, right near Govt. School and Utai Thana. Rather than crowding the floor with gimmicks, the space prioritizes solid barbells, full dumbbell racks, smooth cable stations, and dedicated cardio equipment.",
    "Whether you are learning proper squat and press mechanics on day one or pushing heavier weekly splits, our floor environment is kept organized, ventilated, and focused so every session counts.",
  ],
  wideImage: {
    src: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Main barbell and strength training floor at ROCK XTREME FITNESS 2.0",
    caption: "Strength floor & free-weight racks — College Colony, Utai",
  },
  standards: [
    {
      index: "01",
      title: "Dedicated Iron & Machine Zones",
      detail:
        "Barbell racks, dumbbells, benches, and plate-loaded stations laid out for smooth training flow.",
    },
    {
      index: "02",
      title: "Cardio & Conditioning Deck",
      detail:
        "Treadmills, stationary cycles, and open floor space for stamina, warm-ups, and fat-loss intervals.",
    },
    {
      index: "03",
      title: "Practical Floor Guidance",
      detail:
        "Hands-on posture checks, machine setup help, and structured routines for beginners and regulars.",
    },
  ],
};

export const programs = [
  {
    id: "strength-training",
    index: "01",
    title: "Strength Training",
    focus: "Barbells, Squat Racks & Progressive Overload",
    description:
      "Compound lifts—squats, deadlifts, overhead presses, and rows—structured around steady load progression and clean technique.",
    details: [
      "Olympic barbells, racks & heavy benches",
      "Technique coaching for safe compound lifts",
      "Progressive weekly load tracking",
    ],
    image:
      "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "weight-training",
    index: "02",
    title: "Weight Training",
    focus: "Hypertrophy, Muscle Tone & Balanced Splits",
    description:
      "Targeted muscle development using full dumbbell ranges, cable crossovers, and plate-loaded machines tailored to upper/lower or push-pull splits.",
    details: [
      "Complete dumbbell & kettlebell range",
      "Cable stacks & isolation stations",
      "Hypertrophy & physique conditioning splits",
    ],
    image:
      "https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "cardio",
    index: "03",
    title: "Cardio",
    focus: "Endurance, Stamina & Fat Loss",
    description:
      "Steady-state and interval sessions on treadmills and cycles designed to improve heart health, lung capacity, and sustainable fat loss.",
    details: [
      "Treadmill & cycle conditioning intervals",
      "Heart-rate & stamina progression",
      "Low-impact & high-output fat-loss blocks",
    ],
    image:
      "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "personal-training",
    index: "04",
    title: "Personal Training",
    focus: "1-on-1 Coaching & Form Accountability",
    description:
      "Direct floor coaching built around your schedule, injury history, and goals—covering form correction, rep pacing, and habit consistency.",
    details: [
      "Dedicated 1-on-1 floor supervision",
      "Custom workout pacing & rep cues",
      "Weekly accountability check-ins",
    ],
    image:
      "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "fitness-programs",
    index: "05",
    title: "Fitness Programs",
    focus: "Beginner Onboarding & Total Conditioning",
    description:
      "All-around programs combining mobility, core work, resistance training, and basic nutrition habits for first-time gym-goers and busy schedules.",
    details: [
      "Guided first-month beginner onboarding",
      "Core stability & joint mobility drills",
      "Sustainable weight management routines",
    ],
    image:
      "https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

// Editable placeholder profiles — replace with verified trainer names, photos, and credentials when provided by management.
export const trainers = [
  {
    id: "trainer-slot-1",
    slot: "01",
    name: "Coach Profile 01 (Placeholder)",
    specialization: "Strength & Weight Training",
    image_url:
      "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=900",
    bio: "Editable placeholder for Lead Strength Coach. Update with verified name, experience, and batch timings.",
  },
  {
    id: "trainer-slot-2",
    slot: "02",
    name: "Coach Profile 02 (Placeholder)",
    specialization: "Cardio & Fat Loss",
    image_url:
      "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=900",
    bio: "Editable placeholder for Conditioning & Fat-Loss Coach. Update with actual credentials when finalized.",
  },
  {
    id: "trainer-slot-3",
    slot: "03",
    name: "Coach Profile 03 (Placeholder)",
    specialization: "Personal Training",
    image_url:
      "https://images.pexels.com/photos/6550838/pexels-photo-6550838.jpeg?auto=compress&cs=tinysrgb&w=900",
    bio: "Editable placeholder for 1-on-1 Personal Trainer. Replace with actual coach photo and specialization notes.",
  },
  {
    id: "trainer-slot-4",
    slot: "04",
    name: "Coach Profile 04 (Placeholder)",
    specialization: "General Fitness & Mobility",
    image_url:
      "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=900",
    bio: "Editable placeholder for Beginner Onboarding & Mobility Coach. Ready for management profile details.",
  },
];

// Editable sample pricing — clearly marked for confirmation at the gym desk.
export const membershipPlans = [
  {
    id: "plan-basic",
    code: "01",
    name: "Basic",
    subtitle: "Open Gym Floor",
    samplePrice: 999,
    billingLabel: "/ month (sample)",
    is_popular: false,
    features: [
      "Strength & Weight Training floor access",
      "Free weights, racks & plate-loaded machines",
      "First-day equipment orientation",
      "Locker & changing area access",
    ],
  },
  {
    id: "plan-standard",
    code: "02",
    name: "Standard",
    subtitle: "Strength + Cardio",
    samplePrice: 1499,
    billingLabel: "/ month (sample)",
    is_popular: true,
    features: [
      "Everything in Basic",
      "Unlimited Cardio section access",
      "Workout split guidance on the floor",
      "Periodic progress & weight check-ins",
    ],
  },
  {
    id: "plan-premium",
    code: "03",
    name: "Premium",
    subtitle: "Coaching & Support",
    samplePrice: 2999,
    billingLabel: "/ month (sample)",
    is_popular: false,
    features: [
      "Everything in Standard",
      "Dedicated Personal Training support",
      "Tailored workout & meal guidance",
      "Priority form reviews & check-ins",
    ],
  },
];

export const galleryImages = [
  {
    id: "gallery-1",
    title: "Strength & Barbell Floor",
    image_url:
      "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1400",
    category: "training",
    categoryLabel: "Training Floor",
  },
  {
    id: "gallery-2",
    title: "Free Weights & Dumbbell Rack",
    image_url:
      "https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "equipment",
    categoryLabel: "Equipment",
  },
  {
    id: "gallery-3",
    title: "Cardio & Treadmill Zone",
    image_url:
      "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "cardio",
    categoryLabel: "Cardio",
  },
  {
    id: "gallery-4",
    title: "Plate-Loaded & Cable Area",
    image_url:
      "https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "equipment",
    categoryLabel: "Equipment",
  },
  {
    id: "gallery-5",
    title: "Heavy Compound Training",
    image_url:
      "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "equipment",
    categoryLabel: "Equipment",
  },
  {
    id: "gallery-6",
    title: "1-on-1 Floor Coaching",
    image_url:
      "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "training",
    categoryLabel: "Training Floor",
  },
  {
    id: "gallery-7",
    title: "Functional Conditioning",
    image_url:
      "https://images.pexels.com/photos/3838389/pexels-photo-3838389.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "cardio",
    categoryLabel: "Cardio",
  },
];
