/* CONTACTS
   Staff work contacts only. Do not add students, families, home addresses or personal phone numbers:
   this site is public.
   helps: the words families might use. The search and the "Who to contact" page both read it. */
window.GLVP = window.GLVP || {};
GLVP.contacts = {
  // GLVP office and program staff
  office:    { name: "GLVP main office, Richland", role: "General questions and the full-time program", phone: "269-548-3411", group: "Offices", helps: "main office general question phone number richland rundle administration front desk fax" },
  bedford:   { name: "Bedford Building office", role: "Bedford building and the part-time program", phone: "269-548-3430", group: "Offices", helps: "bedford office battle creek building phone part-time homeschool front desk" },
  lab:       { name: "GLVP Lab, Gull Lake High School", role: "Proctored exams, by appointment", phone: "269-548-3596", group: "Offices", helps: "lab proctor exam final test appointment" },

  jaros:     { name: "Michelle Jaros", role: "Principal of Early College and Innovative Programs", email: "mjaros@gulllakecs.org", phone: "269-548-3418", group: "Leadership", helps: "principal appeal removal formal concern complaint" },
  ferency:   { name: "Nathan Ferency", role: "Assistant Principal of Early College and Innovative Programs", email: "nferency@gulllakecs.org", phone: "269-548-3991", group: "Leadership", helps: "assistant principal discipline concern academic integrity" },
  morcombe:  { name: "Kelly Morcombe", role: "Supervisor of Innovative Programs", email: "kmorcombe@gulllakecs.org", phone: "269-548-3411", group: "Leadership", helps: "full-time enrollment enroll skyward login returning family new student" },
  bast:      { name: "EJ Bast", role: "Dean of GLVP", email: "ebast@gulllakecs.org", phone: "269-548-3956", group: "Leadership", helps: "full-time advisor co-enrollment co-enrolled escalate dean" },

  willcutt:  { name: "Monica Willcutt", role: "Homeschool Partnership Director", email: "mwillcutt@gulllakecs.org", phone: "269-548-3434", group: "Part-time homeschool partnership", helps: "class changes scheduling issues part-time homeschool partnership director general" },
  springer:  { name: "Betsy Springer", role: "Homeschool Partnership Assistant Director", email: "bspringer@gulllakecs.org", phone: "269-548-3973", group: "Part-time homeschool partnership", helps: "part-time advisor homeschool assistant director escalate" },
  smith:     { name: "Tara Smith", role: "Coordinator of the Part-Time Program", email: "tsmith@gulllakecs.org", phone: "269-548-3433", group: "Part-time homeschool partnership", helps: "part-time academic advising immunization vaccine waiver shot records enrollment" },
  skoglund:  { name: "Gabrielle Skoglund", role: "Part-Time Enrollment Specialist", email: "gskoglund@gulllakecs.org", phone: "269-548-3432", group: "Part-time homeschool partnership", helps: "part-time enrollment enroll new student homeschool sign up documents" },
  esman:     { name: "Melani Esman", role: "Teacher and New Family Liaison", email: "mesman@gulllakecs.org", phone: "269-548-3964", group: "Part-time homeschool partnership", helps: "new family getting started first time liaison welcome orientation" },
  kissinger: { name: "Terri Kissinger", role: "Bedford Building Specialist", email: "tkissinger@gulllakecs.org", phone: "269-548-3430", group: "Part-time homeschool partnership", helps: "bedford building room supplies borrow kitchen cleaning ms terri miss terri" },

  schuck:    { name: "Alyssa Schuck", role: "Coordinator of the Full-Time Program", email: "aschuck@gulllakecs.org", phone: "269-548-3886", group: "Full-time program", helps: "full-time schedule coordinator core courses" },
  parker:    { name: "Caryn Parker", role: "Student Success Teacher, Being a Successful Online Learner", email: "cparker@gulllakecs.org", phone: "269-205-3383", group: "Student success", helps: "basol being a successful online learner new student course" },

  dudash:    { name: "Lorraine Dudash", role: "College Advisor, Dual Enrollment", email: "ldudash@gulllakecs.org", phone: "269-548-3963", group: "College programs", helps: "dual enrollment college advisor tuition kcc kvcc wmu" },
  addy:      { name: "Lisa Addy", role: "Dean of Early College", email: "laddy@gulllakecs.org", phone: "269-548-3980", group: "College programs", helps: "early college dean fifth year associate degree" },

  hoover:    { name: "Doug Hoover", role: "GLVP Technology Coach", email: "dhoover@gulllakecs.org", phone: "269-548-3966", group: "Technology", helps: "globe help full-time device chromebook laptop tech support password login" },
  ackerman:  { name: "Jacob Ackerman", role: "Tech Support", email: "jackerman@gulllakecs.org", phone: "269-548-3985", group: "Technology", helps: "part-time device chromebook laptop tech support broken password login" },
  wilder:    { name: "Kyle Wilder", role: "GLVP Technology Coordinator", email: "kwilder@gulllakecs.org", phone: "269-548-3436", group: "Technology", helps: "technology coordinator fencing it" },

  whitaker:  { name: "Erika Whitaker", role: "Office Specialist, Business Operations and Communications", email: "ewhitaker@gulllakecs.org", group: "Applications and field trips", helps: "application absence extended pause vacation injury attendance" },
  brown:     { name: "Nancy Brown", role: "Partner and Instructor Support, Music Scheduling", email: "nbrown@gulllakecs.org", phone: "269-548-3435", group: "Applications and field trips", helps: "music lessons scheduling partner instructor" },
  rosie:     { name: "Tim Rosie", role: "Partner and Instructor Support, Music Scheduling", email: "trosie@gulllakecs.org", phone: "269-548-3435", group: "Applications and field trips", helps: "music lessons scheduling partner instructor community partner tim rose" },
  amos:      { name: "Sue Amos", role: "Teacher, Field Experience (field trips)", email: "samos@gulllakecs.org", group: "Applications and field trips", helps: "field trip field experience trips waitlist" },

  sped:      { name: "Special Education Office", role: "Evaluations and services under IDEA", phone: "269-548-3416", group: "District offices", helps: "iep special education evaluation testing disability speech services" },
  barrett:   { name: "Suzy Barrett", role: "Special Education Supervisor", email: "sbarrett@gulllakecs.org", phone: "269-548-3400", group: "District offices", helps: "504 plan disability discrimination special education supervisor accommodations" },
  anderson:  { name: "Lisa Anderson", role: "Assistant Superintendent, Title IX Coordinator", email: "landerson@gulllakecs.org", phone: "269-548-3400", group: "District offices", helps: "title ix sexual harassment discrimination report civil rights" },
  stoner:    { name: "Bobbi Jo Stoner", role: "Assistant Superintendent of Curriculum, Title IX Coordinator", email: "bstoner@gulllakecs.org", phone: "269-548-3400", group: "District offices", helps: "title ix sexual harassment discrimination report civil rights curriculum" },
  food:      { name: "Food Service Director", role: "Free and reduced-price meals", phone: "269-548-3550", group: "District offices", helps: "lunch meals free reduced payschools food" }
};

/* WHO TO CONTACT
   Each need has steps for families. "people" can be one list for everyone, or a list per program:
   full (full-time), part (part-time homeschool), co (co-enrolled), college (dual enrollment and Early College). */
GLVP.programs = [
  ["part", "Part-time homeschool"], ["full", "Full-time"], ["co", "Co-enrolled in a Gull Lake building"], ["college", "Dual enrollment or Early College"]
];
GLVP.needs = [
  { id: "coursework", label: "An assignment, a grade or a teacher",
    steps: ["Message the teacher in GLOBE.", "No reply after 24 hours? Message your mentor.", "No reply from your mentor after 24 hours? Contact the advisor below."],
    people: { full: ["bast"], part: ["springer"], co: ["bast"], college: ["dudash", "addy"] } },
  { id: "tech", label: "GLOBE, a password or a device",
    steps: ["Contact tech support for your program: Doug Hoover for full-time students, Jacob Ackerman for part-time students.", "Locked out of an assignment or test? Ask your mentor instead."],
    people: { full: ["hoover"], part: ["ackerman"], co: ["hoover"], college: ["hoover", "ackerman"] } },
  { id: "schedule", label: "Changing a course or application",
    steps: ["Sign in to the Parent Menu, open Course Registration and use the red Request a Change button.", "Changes are open for the first 10 school days of the semester. After that, your mentor and advisor must approve."],
    people: { full: ["schuck"], part: ["willcutt"], co: ["bast"], college: ["dudash", "addy"] } },
  { id: "enroll", label: "Enrolling or getting started",
    steps: ["Start with the New Student Enrollment page.", "Contact the person below with questions about documents or eligibility."],
    people: { full: ["morcombe"], part: ["skoglund", "esman"], co: ["bast"], college: ["dudash", "addy"] }, link: ["Open the enrollment page", "enrollment"] },
  { id: "absent", label: "Missing an in-person application",
    steps: ["Tell the instructor or partner, for any absence.", "Away for a while, such as a trip or an injury? Also email Erika Whitaker so the application can be paused."],
    people: ["whitaker"], link: ["Read the attendance expectations", "applAttendance"] },
  { id: "sick", label: "Being sick or away from online courses",
    steps: ["Message your mentor in GLOBE as soon as you can. Mentors take reports of absences due to illness.", "Keep answering the weekly check-in if you are able. It counts as attendance."],
    people: [], link: ["Open GLOBE", "globe"] },
  { id: "building", label: "The Bedford building",
    steps: ["Call or stop by the Bedford office. Ms. Terri can help with rooms, supplies and building questions."],
    people: ["kissinger"] },
  { id: "music", label: "Music lessons or a community partner",
    steps: ["Ask your instructor about lesson times and cancellations.", "For scheduling or partner questions, contact the staff below."],
    people: ["brown", "rosie"] },
  { id: "trips", label: "Field trips",
    steps: ["Sign up in the Parent Menu under Field Trips. If a trip is full, add your family to the waitlist."],
    people: ["amos"], link: ["See the field trip list", "fieldTripList"] },
  { id: "college", label: "College courses",
    steps: ["Dual enrollment questions go to Lorraine Dudash. Early College questions go to Lisa Addy."],
    people: ["dudash", "addy"] },
  { id: "special", label: "An IEP, a 504 plan or an evaluation",
    steps: ["Call the Special Education Office about IEPs and evaluations.", "Email Suzy Barrett about 504 plans."],
    people: ["sped", "barrett"] },
  { id: "shots", label: "Immunizations or waivers",
    steps: ["Email Tara Smith. Waivers come from your county health department."],
    people: ["smith"] },
  { id: "safety", label: "Bullying, harassment or a safety worry",
    steps: ["In immediate danger, call 911.", "Tell any staff member. You can report anonymously.", "To send a safety tip at any hour, call OK2SAY at 855-565-2729 or text 652729.", "For sexual harassment, contact a Title IX Coordinator below."],
    people: ["ferency", "anderson", "stoner"], link: ["Open OK2SAY", "ok2say"] },
  { id: "concern", label: "A concern that isn't getting resolved",
    steps: ["Start with the person closest to it, usually the teacher, then your mentor.", "Next, contact the advisor for your program.", "If it still isn't settled, contact the Assistant Principal or Principal."],
    people: { full: ["bast", "ferency", "jaros"], part: ["springer", "ferency", "jaros"], co: ["bast", "ferency", "jaros"], college: ["dudash", "ferency", "jaros"] } }
];

GLVP.places = [
  { name: "Bedford Building", address: "315 Hutchinson Road, Battle Creek, MI 49017", phone: "269-548-3430", map: "mapBedford", note: "In-person applications and the part-time program" },
  { name: "GLVP office, Rundle Administration Building", address: "10100 East D Avenue, Richland, MI 49083", phone: "269-548-3411", map: "mapRichland", note: "Full-time program and administration" },
  { name: "GLVP Lab, inside Gull Lake High School", address: "7753 N. 34th Street, Richland, MI 49083", phone: "269-548-3596", map: "mapLab", note: "Proctored exams, by appointment" }
];
