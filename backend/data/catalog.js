export const HERO_IMAGE = {
  src: '/frontend/assets/images/hero_fit_buddy_duo_1797662706018.jpg',
  alt: 'Two Fit Buddy training partners talking and resting between dumbbell sets in a sunlit concrete and oak gym',
};

export const KEY_METRICS = [
  { value: '14,800+', label: 'Active paired partners', detail: 'Across 18 cities' },
  { value: '64', label: 'Guided training blocks', detail: 'Strength to mobility' },
  { value: '92%', label: '12-week completion rate', detail: 'Paired vs 54% solo' },
  { value: '4.9 / 5', label: 'Average member rating', detail: 'From 3,240 reviews' },
];

export const TRAINING_PROGRAMS = [
  {
    id: 'iron-foundation',
    index: '01',
    title: 'Barbell Strength Foundation',
    category: 'Strength',
    weeks: 8,
    daysPerWeek: 4,
    level: 'Intermediate',
    sessionMinutes: 55,
    summary:
      'Progressive compound lifting built around back squat, bench press, deadlift, and overhead press with paired spotting cues.',
    description:
      'Designed for partners ready to add real numbers to the main lifts. Every four-week wave pairs heavy primary sets with controlled tempo accessories so technique stays crisp as load climbs.',
    equipment: ['Barbell & Power Rack', 'Bumper Plates', 'Adjustable Bench', 'Pull-Up Bar'],
    coach: 'Devon Alvarez, CSCS',
    image: '/frontend/assets/images/program_strength_rack_1797662705262.jpg',
    imageAlt: 'Athlete preparing a barbell back squat inside a sunlit minimalist strength rack',
    featured: true,
    split: [
      {
        day: 'Day 1',
        focus: 'Lower Strength A',
        durationMin: 55,
        exercises: [
          'Back Squat 4x5',
          'Romanian Deadlift 3x8',
          'Walking Lunge 3x12/side',
          'Hanging Knee Raise 3x12',
        ],
      },
      {
        day: 'Day 2',
        focus: 'Upper Push & Pull A',
        durationMin: 50,
        exercises: [
          'Barbell Bench Press 4x5',
          'Chest-Supported Row 4x8',
          'Seated Overhead Press 3x8',
          'Face Pull 3x15',
        ],
      },
      {
        day: 'Day 3',
        focus: 'Lower Strength B',
        durationMin: 55,
        exercises: [
          'Conventional Deadlift 4x4',
          'Pause Front Squat 3x6',
          'Bulgarian Split Squat 3x10/side',
          'Plank Hold 3x60s',
        ],
      },
      {
        day: 'Day 4',
        focus: 'Upper Hypertrophy B',
        durationMin: 50,
        exercises: [
          'Incline Dumbbell Press 4x8',
          'Weighted Pull-Up 4x6',
          'Cable Lateral Raise 3x15',
          'Farmer Carry 4x30m',
        ],
      },
    ],
  },
  {
    id: 'turf-engine',
    index: '02',
    title: 'Turf & Sled Conditioning',
    category: 'Conditioning',
    weeks: 6,
    daysPerWeek: 3,
    level: 'All Levels',
    sessionMinutes: 45,
    summary:
      'Heavy sled pushes, erg intervals, and loaded carries that build aerobic work capacity without joint burnout.',
    description:
      'Alternating low-skill, high-output work blocks keep your heart rate in the productive zone. Partners trade sets on a strict clock so rest periods stay honest and intensity scales to you.',
    equipment: ['Turf Prowler Sled', 'Rowing Ergometer', 'Sandbags', 'Medicine Ball'],
    coach: 'Nadia Patel',
    image: '/frontend/assets/images/program_conditioning_sled_1797662706570.jpg',
    imageAlt: 'Athlete pushing a weighted black sled across dark indoor turf in daylight',
    split: [
      {
        day: 'Day 1',
        focus: 'Lactate Threshold',
        durationMin: 45,
        exercises: ['Sled Push 6x20m', 'Row Erg 4x500m', 'KB Dead Bug 3x12/side'],
      },
      {
        day: 'Day 2',
        focus: 'Mixed Aerobic Capacity',
        durationMin: 45,
        exercises: [
          'Ski Erg 30 min EMOM',
          'Sandbag Bear Hug Carry 5x30m',
          'Assault Bike Flush 8 min',
        ],
      },
      {
        day: 'Day 3',
        focus: 'Power Repeats',
        durationMin: 40,
        exercises: ['Light Sprint Sled 8x15m', 'Med Ball Slam 4x12', 'Box Step-Over 4x16'],
      },
    ],
  },
  {
    id: 'daily-mobility',
    index: '03',
    title: 'Joint Range & Recovery',
    category: 'Mobility',
    weeks: 4,
    daysPerWeek: 3,
    level: 'Beginner',
    sessionMinutes: 30,
    summary:
      'Guided thoracic, hip, and shoulder drills that restore squat depth and ease desk stiffness.',
    description:
      'Short, repeatable movement flows built to slot between heavy lifting days or close out the workday. No pretzel poses—only active end-range control that translates directly to better training.',
    equipment: ['Cork Yoga Blocks', 'Mobility Band', 'Floor Mat'],
    coach: 'Hannah Brooks',
    image: '/frontend/assets/images/program_mobility_studio_1797662706692.jpg',
    imageAlt:
      'Athlete performing a thoracic extension stretch on a cork block inside a pale oak sunlit studio',
    split: [
      {
        day: 'Day 1',
        focus: 'Thoracic & Overhead',
        durationMin: 30,
        exercises: [
          'Cork Block Thoracic Opener 3x45s',
          'Wall Slide 3x10',
          '90/90 Shoulder CARs 2x5/side',
        ],
      },
      {
        day: 'Day 2',
        focus: 'Hips & Ankles',
        durationMin: 30,
        exercises: [
          '90/90 Hip Switch 3x10',
          'Cossack Squat 3x8/side',
          'Loaded Ankle Dorsiflexion 3x45s',
        ],
      },
      {
        day: 'Day 3',
        focus: 'Full Body Down-Regulation',
        durationMin: 25,
        exercises: ['Couch Stretch 2x60s/side', 'Dead Hang 3x30s', 'Box Breathing 5 min'],
      },
    ],
  },
  {
    id: 'partner-kettlebell',
    index: '04',
    title: 'Partner Kettlebell Duo',
    category: 'Partner',
    weeks: 6,
    daysPerWeek: 3,
    level: 'All Levels',
    sessionMinutes: 40,
    summary:
      'You-go-I-go ballistic swings, clean-and-press ladders, and core finishers built for two people sharing one bell pair.',
    description:
      'Nothing matches the pace of a partner counting your reps. Every workout pairs synchronized warm-ups with alternating work blocks so both buddies finish drained at the exact same minute.',
    equipment: ['Two Cast-Iron Kettlebells', 'Gym Timer'],
    coach: 'Maya Lin & Owen Grant',
    image: '/frontend/assets/images/program_partner_kettlebell_1797662707682.jpg',
    imageAlt:
      'Two fitness partners performing synchronized cast-iron kettlebell swings in a bright loft studio',
    split: [
      {
        day: 'Day 1',
        focus: 'Hinge & Press Sync',
        durationMin: 40,
        exercises: [
          'KB Swing You-Go-I-Go 10x15',
          'Double Clean & Press 5x6',
          'Renegade Row 4x10/side',
        ],
      },
      {
        day: 'Day 2',
        focus: 'Total Body Density',
        durationMin: 40,
        exercises: [
          'Goblet Squat Relay 5x12',
          'Single-Arm Snatch 4x10/side',
          'Suitcase Carry Exchange 4x40m',
        ],
      },
      {
        day: 'Day 3',
        focus: 'Weekend Engine',
        durationMin: 45,
        exercises: [
          '100-Rep Partner Swing Buy-In',
          'Turkish Get-Up 3x3/side',
          'Farmer Hold Challenge 3x max',
        ],
      },
    ],
  },
];

export const EXERCISE_LIBRARY = [
  { id: 'ex-squat', name: 'Barbell Back Squat', group: 'Lower Body', defaultSets: 4, defaultReps: '6', defaultWeightKg: 70, restSeconds: 120 },
  { id: 'ex-rdl', name: 'Romanian Deadlift', group: 'Lower Body', defaultSets: 3, defaultReps: '8', defaultWeightKg: 60, restSeconds: 90 },
  { id: 'ex-lunge', name: 'Walking Dumbbell Lunge', group: 'Lower Body', defaultSets: 3, defaultReps: '12', defaultWeightKg: 16, restSeconds: 60 },
  { id: 'ex-bench', name: 'Barbell Bench Press', group: 'Upper Push', defaultSets: 4, defaultReps: '6', defaultWeightKg: 60, restSeconds: 120 },
  { id: 'ex-ohp', name: 'Standing Overhead Press', group: 'Upper Push', defaultSets: 3, defaultReps: '8', defaultWeightKg: 35, restSeconds: 90 },
  { id: 'ex-dips', name: 'Weighted Ring Dip', group: 'Upper Push', defaultSets: 3, defaultReps: '10', defaultWeightKg: 10, restSeconds: 90 },
  { id: 'ex-row', name: 'Chest-Supported Row', group: 'Upper Pull', defaultSets: 4, defaultReps: '10', defaultWeightKg: 24, restSeconds: 90 },
  { id: 'ex-pullup', name: 'Pull-Up', group: 'Upper Pull', defaultSets: 3, defaultReps: '8', defaultWeightKg: 0, restSeconds: 90 },
  { id: 'ex-kb-swing', name: 'Kettlebell Swing', group: 'Conditioning', defaultSets: 5, defaultReps: '15', defaultWeightKg: 20, restSeconds: 60 },
  { id: 'ex-sled', name: 'Turf Sled Push (20m)', group: 'Conditioning', defaultSets: 6, defaultReps: '1', defaultWeightKg: 80, restSeconds: 90 },
  { id: 'ex-deadbug', name: 'Weighted Dead Bug', group: 'Core & Mobility', defaultSets: 3, defaultReps: '12', defaultWeightKg: 8, restSeconds: 45 },
  { id: 'ex-thoracic', name: 'Cork Block Thoracic Opener', group: 'Core & Mobility', defaultSets: 3, defaultReps: '45s', defaultWeightKg: 0, restSeconds: 30 },
];

export const STUDIO_SCHEDULE = [
  { id: 's-mon-1', day: 'Mon', time: '06:30', title: 'Barbell Strength A', coach: 'Devon Alvarez', room: 'Main Rack Hall', durationMin: 55, spotsTotal: 16, spotsTaken: 13, category: 'Strength' },
  { id: 's-mon-2', day: 'Mon', time: '12:15', title: 'Partner Kettlebell Lunch', coach: 'Maya Lin', room: 'Loft Studio', durationMin: 40, spotsTotal: 14, spotsTaken: 9, category: 'Partner' },
  { id: 's-mon-3', day: 'Mon', time: '18:00', title: 'Turf Sled Intervals', coach: 'Nadia Patel', room: 'Track Lane', durationMin: 45, spotsTotal: 18, spotsTaken: 15, category: 'Conditioning' },
  { id: 's-tue-1', day: 'Tue', time: '07:00', title: 'Thoracic & Hip Reset', coach: 'Hannah Brooks', room: 'Oak Room', durationMin: 35, spotsTotal: 12, spotsTaken: 7, category: 'Mobility' },
  { id: 's-tue-2', day: 'Tue', time: '17:30', title: 'Upper Push & Pull Duo', coach: 'Owen Grant', room: 'Main Rack Hall', durationMin: 50, spotsTotal: 16, spotsTaken: 12, category: 'Partner' },
  { id: 's-tue-3', day: 'Tue', time: '19:00', title: 'Engine & Erg Row', coach: 'Nadia Patel', room: 'Track Lane', durationMin: 45, spotsTotal: 16, spotsTaken: 10, category: 'Conditioning' },
  { id: 's-wed-1', day: 'Wed', time: '06:30', title: 'Deadlift & Carry Block', coach: 'Devon Alvarez', room: 'Main Rack Hall', durationMin: 55, spotsTotal: 16, spotsTaken: 14, category: 'Strength' },
  { id: 's-wed-2', day: 'Wed', time: '12:30', title: 'Midweek Mobility Flow', coach: 'Hannah Brooks', room: 'Oak Room', durationMin: 30, spotsTotal: 12, spotsTaken: 6, category: 'Mobility' },
  { id: 's-wed-3', day: 'Wed', time: '18:30', title: 'Kettlebell Density Pair', coach: 'Maya Lin', room: 'Loft Studio', durationMin: 45, spotsTotal: 14, spotsTaken: 11, category: 'Partner' },
  { id: 's-thu-1', day: 'Thu', time: '07:00', title: 'Sled & Carry Conditioning', coach: 'Nadia Patel', room: 'Track Lane', durationMin: 45, spotsTotal: 18, spotsTaken: 13, category: 'Conditioning' },
  { id: 's-thu-2', day: 'Thu', time: '18:00', title: 'Strength Accessory Lab', coach: 'Owen Grant', room: 'Main Rack Hall', durationMin: 50, spotsTotal: 16, spotsTaken: 9, category: 'Strength' },
  { id: 's-fri-1', day: 'Fri', time: '06:30', title: 'Partner Friday Finish', coach: 'Maya Lin', room: 'Loft Studio', durationMin: 45, spotsTotal: 20, spotsTaken: 17, category: 'Partner' },
  { id: 's-fri-2', day: 'Fri', time: '17:00', title: 'Decompress & Stretch', coach: 'Hannah Brooks', room: 'Oak Room', durationMin: 35, spotsTotal: 12, spotsTaken: 5, category: 'Mobility' },
  { id: 's-sat-1', day: 'Sat', time: '09:00', title: 'Saturday Team Strength', coach: 'Devon Alvarez', room: 'Main Rack Hall', durationMin: 60, spotsTotal: 24, spotsTaken: 19, category: 'Partner' },
  { id: 's-sat-2', day: 'Sat', time: '10:30', title: 'Long Aerobic Erg', coach: 'Nadia Patel', room: 'Track Lane', durationMin: 50, spotsTotal: 16, spotsTaken: 8, category: 'Conditioning' },
];

export const MEMBER_RESULTS = [
  {
    id: 'm1',
    name: 'Kieran Douglas',
    initials: 'KD',
    role: 'Product Engineer',
    city: 'Seattle',
    programCompleted: 'Barbell Strength Foundation',
    outcome: '+35 kg back squat in 16 weeks',
    quote:
      'Training alone meant skipping Friday legs half the time. Being paired with a buddy on the same 6:30 rack slot fixed my consistency in three weeks.',
  },
  {
    id: 'm2',
    name: 'Priya Menon',
    initials: 'PM',
    role: 'Physical Therapist',
    city: 'Chicago',
    programCompleted: 'Partner Kettlebell Duo',
    outcome: '48 consecutive sessions logged',
    quote:
      'The alternating work-to-rest clock keeps intensity honest without wrecking my recovery between shifts. The workout logger is refreshingly uncluttered.',
  },
  {
    id: 'm3',
    name: 'Tomasz Nowak',
    initials: 'TN',
    role: 'Industrial Designer',
    city: 'Austin',
    programCompleted: 'Turf & Sled Conditioning',
    outcome: '-6.4% body fat in 12 weeks',
    quote:
      'I paired the 6-week conditioning block with the daily macro calculator targets. Zero guesswork, steady progress, and my 500m row dropped 14 seconds.',
  },
];
