/* All editable content for the site lives here.

   Entries marked  sample: true  are invented demo data for the client preview.
   While any of them remain, the page shows a small "Demo preview" label.
   Replace the entry with real information, then delete its  sample: true.
   The label disappears on its own when none are left.

   Person photos: demoprofile/pfp1.webp ... pfp10.webp
   If a file is missing, the person's initials are shown instead.            */

const SITE = {
  whatsapp: "919588078286",   // country code + number, digits only

  stats: [
    { value: 10,   suffix: "+", label: "Years of teaching" },
    { value: 1200, suffix: "+", label: "Students guided", sample: true },
    { value: 94,   suffix: "%", label: "First division in boards", sample: true },
    { value: 35,   suffix: "",  label: "Students in a batch, at most", sample: true }
  ],

  subjects: [
    {
      id: "chemistry", symbol: "Ch", name: "Chemistry", hindi: "रसायन विज्ञान", color: "#4a2a9a",
      intro: "Physical, organic and inorganic chemistry taught from first principles, with regular practice of numericals, reactions and board-style answers.",
      batch: 35, perWeek: 6, minutes: 75, teacher: "Vikash Sharma",
      sample: true,
      fees: [["Class 11", 9000], ["Class 12", 10000]],
      method: ["Reaction maps for every organic chapter", "Weekly numerical practice sheet", "Salt analysis and titration practice"]
    },
    {
      id: "physics", symbol: "Ph", name: "Physics", hindi: "भौतिक विज्ञान", color: "#087a74",
      intro: "Concepts built with diagrams and daily-life examples, followed by derivations and numericals until students can solve them on their own.",
      batch: 35, perWeek: 6, minutes: 75, teacher: "Neha Agarwal",
      sample: true,
      fees: [["Class 11", 9000], ["Class 12", 10000]],
      method: ["Derivation revision every week", "Numericals graded from easy to board level", "Ray diagrams and circuit practice"]
    },
    {
      id: "math", symbol: "Ma", name: "Mathematics", hindi: "गणित", color: "#c4141c",
      intro: "Step-by-step problem solving with daily practice, so that method and speed both improve before the board examination.",
      batch: 30, perWeek: 6, minutes: 90, teacher: "Rahul Jain",
      sample: true,
      fees: [["Class 11", 9000], ["Class 12", 10000]],
      method: ["Daily practice problems", "Formula sheet for every chapter", "Timed full-length papers before boards"]
    },
    {
      id: "biology", symbol: "Bi", name: "Biology", hindi: "जीव विज्ञान", color: "#8a1f78",
      intro: "Clear explanations with labelled diagrams, correct terminology and frequent revision, covering both botany and zoology.",
      batch: 35, perWeek: 5, minutes: 75, teacher: "Priya Singh",
      sample: true,
      fees: [["Class 11", 8500], ["Class 12", 9500]],
      method: ["Diagram practice in every class", "Short revision quiz each week", "Spotting and slide preparation practice"]
    },
    {
      id: "agriculture", symbol: "Ag", name: "Agriculture", hindi: "कृषि विज्ञान", color: "#2f7d32",
      intro: "A complete agriculture stream for students aiming at B.Sc. Agriculture, with crop, soil, plant and animal science linked to field examples.",
      batch: 30, perWeek: 6, minutes: 75, teacher: "Mohit Verma",
      sample: true,
      fees: [["Class 11", 18000], ["Class 12", 20000]],
      method: ["Agriculture, agri-biology and agri-chemistry together", "Specimen and field identification practice", "Guidance for agriculture entrance exams"]
    }
  ],

  /* Tests are the same for every subject */
  tests: [
    ["After every chapter", "Chapter test"],
    ["Every Sunday", "Weekly test"],
    ["Every two months", "Revision test of finished chapters"],
    ["Before board exams", "Complete syllabus tests in board pattern"]
  ],

  feeInfo: {
    unit: "per year",
    instalments: "Fees can be paid in 3 instalments.",
    class10: "Class 10 Science and Mathematics together: \u20b914,000 per year.",
    sample: true
  },

  batches: [
    { name: "Class 10 Foundation", subjects: "Science and Mathematics", time: "6:30 AM to 8:30 AM", start: "5 April 2027", seats: 12, size: 30, sample: true },
    { name: "Class 11 Science",    subjects: "Physics, Chemistry, Math or Biology", time: "2:00 PM to 5:45 PM", start: "7 June 2027", seats: 9, size: 35, sample: true },
    { name: "Class 12 Science",    subjects: "Physics, Chemistry, Math or Biology", time: "7:00 AM to 10:45 AM", start: "5 April 2027", seats: 6, size: 35, sample: true },
    { name: "Agriculture 11 and 12", subjects: "Agriculture, Agri-Biology, Agri-Chemistry", time: "11:00 AM to 1:45 PM", start: "7 June 2027", seats: 14, size: 30, sample: true }
  ],

  teachers: [
    { name: "Vikash Sharma", role: "Director, Chemistry", qualification: "B.Sc., M.Sc. (Chemistry), B.Ed.", experience: "10 years of experience", photo: "assets/director.jpg",
      about: "Leads the centre as director, with a postgraduate degree in Chemistry and a B.Ed." },
    { name: "Neha Agarwal", role: "Physics", qualification: "M.Sc. (Physics), B.Ed.", experience: "8 years", photo: "demoprofile/pfp1.webp", sample: true },
    { name: "Rahul Jain",   role: "Mathematics", qualification: "M.Sc. (Mathematics), B.Ed.", experience: "9 years", photo: "demoprofile/pfp2.webp", sample: true },
    { name: "Priya Singh",  role: "Biology", qualification: "M.Sc. (Zoology), B.Ed.", experience: "6 years", photo: "demoprofile/pfp3.webp", sample: true },
    { name: "Mohit Verma",  role: "Agriculture", qualification: "M.Sc. (Agronomy)", experience: "7 years", photo: "demoprofile/pfp4.webp", sample: true }
  ],

  facilities: [
    { icon: "board", name: "Smart classrooms",    text: "Digital boards for diagrams, 3D molecules and recorded revision.", sample: true },
    { icon: "test",  name: "Weekly tests",        text: "A test every Sunday with a written report shared with parents.",   sample: true },
    { icon: "doubt", name: "Daily doubt hour",    text: "One fixed hour each day to clear questions with the teacher.",     sample: true },
    { icon: "notes", name: "Printed study notes", text: "Chapter notes and question banks in Hindi and English medium.",    sample: true },
    { icon: "flask", name: "Practical lab",       text: "Hands-on preparation for board practicals and viva.",              sample: true },
    { icon: "group", name: "Library and study room", text: "A quiet place to study before and after class.",                sample: true }
  ],

  results: [
    { name: "Anjali Sharma", score: 97.4, exam: "RBSE Class 12", year: 2026, best: "Chemistry 100", photo: "demoprofile/pfp5.webp",  sample: true },
    { name: "Rohit Meena",   score: 96.2, exam: "CBSE Class 12", year: 2026, best: "Physics 98",    photo: "demoprofile/pfp6.webp",  sample: true },
    { name: "Kavya Gupta",   score: 95.6, exam: "RBSE Class 10", year: 2026, best: "Science 99",    photo: "demoprofile/pfp7.webp",  sample: true },
    { name: "Deepak Singh",  score: 94.8, exam: "RBSE Class 12", year: 2026, best: "Agriculture 99", photo: "demoprofile/pfp8.webp", sample: true },
    { name: "Sneha Jain",    score: 93.4, exam: "CBSE Class 12", year: 2025, best: "Biology 98",    photo: "demoprofile/pfp9.webp",  sample: true },
    { name: "Aman Kumar",    score: 92.8, exam: "RBSE Class 12", year: 2025, best: "Mathematics 99", photo: "demoprofile/pfp10.webp", sample: true }
  ],

  faqs: [
    { q: "Which classes can join?", a: "Class 10, 11 and 12 students of the RBSE and CBSE boards." },
    { q: "Is teaching in Hindi or English?", a: "Both Hindi medium and English medium students are welcome." },
    { q: "How big is a batch?", a: "Batches are limited to 30 to 35 students.", sample: true },
    { q: "Can I attend a demo class?", a: "Yes. The first three classes are free to attend before you take admission.", sample: true },
    { q: "What are the fees?", a: "Open a subject above to see its yearly fee. Fees can be paid in 3 instalments.", sample: true }
  ]
};
