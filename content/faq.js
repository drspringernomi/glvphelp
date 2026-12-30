/* ANSWERS
   Each answer looks like this:
     id:   short name used in the web address. Keep it the same once families have the link.
     t:    topic (see GLVP.topics below)
     q:    the question
     also: other ways families might ask it. Adding phrases here is the best way to improve the search.
     a:    the answer. Leave a blank line between paragraphs, start list lines with "- ", use **bold** sparingly,
           and link with [words](link:shortname) from links.js or [words](https://...).
     who:  who can help (short names from contacts.js)
     src:  where the answer comes from
   Wording: virtual ones are always "courses" and in-person ones are always "applications". Don't write "class" in a
   question or answer. It's fine in the also: list, because families may still type it.
   Never put a student's name, photo, grade, schedule or story in an answer. This site is public. */
window.GLVP = window.GLVP || {};
GLVP.topics = [
  ["start", "Getting started and enrolling"],
  ["checkins", "Weekly check-ins and mentors"],
  ["count", "Count Day"],
  ["courses", "Courses, schedules and grades"],
  ["tech", "GLOBE, passwords and devices"],
  ["apps", "In-person applications and field trips"],
  ["bedford", "The Bedford building"],
  ["college", "College, graduation and testing"],
  ["health", "Health, support and safety"],
  ["rules", "Rules and academic honesty"],
  ["records", "Forms and records"]
];
GLVP.popular = ["checkin-due", "absent-application", "change-course", "globe-login", "count-day-when", "drop-off", "weather", "who-first"];

GLVP.faq = [
/* ---------- Getting started ---------- */
{ id: "who-first", t: "start", q: "Who should I contact first with a question?",
  also: ["who do I call", "who do I ask for help", "contact person", "phone number for GLVP", "how do I reach the office", "talk to someone", "customer service"],
  a: `Start with your mentor. Each family is paired with one, and you can message them in [GLOBE](link:globe).

For a question about an assignment or a grade, message the course teacher first.

You can also call the office:
- Part-time homeschool and the Bedford building: 269-548-3430
- Full-time program: 269-548-3411

The [Who to contact](#contacts) page matches your question to the right person.`,
  who: ["office", "bedford"], src: "Welcome to GLVP, Common questions; Student Handbook, p. 2 and 9" },

{ id: "what-is-glvp", t: "start", q: "What is GLVP and what are my options?",
  also: ["what does GLVP stand for", "Gull Lake Virtual Partnership", "types of programs", "what programs do you offer", "how does GLVP work", "is this an online school"],
  a: `Gull Lake Virtual Partnership (GLVP) is a public school program of Gull Lake Community Schools for grades K-12. Families choose from:

- **Full-time virtual school:** six virtual courses a semester, including core courses.
- **Part-time homeschool partnership:** you keep your homeschool status and add elective courses and optional in-person applications.
- **Co-enrollment:** in-person courses at a Gull Lake school building combined with GLVP virtual courses.
- **College options:** dual enrollment or Early College for eligible high school students.`,
  who: ["morcombe", "skoglund"], src: "Welcome to GLVP; Student Handbook, p. 5" },

{ id: "full-vs-part", t: "start", q: "What's the difference between full-time and part-time?",
  also: ["full time or part time", "compare full-time and part-time", "essential and elective", "which program is right for my child"],
  a: `**Full-time** students take six courses a semester, including essential (core) courses. They are full-time public school students, take state tests and can earn a diploma.

**Part-time** students take up to four courses a semester, all nonessential (elective). Families keep their homeschool status, and state testing is optional.`,
  who: ["morcombe", "skoglund"], src: "Student Handbook, p. 5, 10 and 12; Course Catalog, p. 5; Part-Time and Full-Time Program pages" },

{ id: "who-can-enroll", t: "start", q: "Who can enroll in GLVP?",
  also: ["we moved to a new district", "moving out of the district", "moving away", "are we eligible", "do we live in the right district", "out of district", "residency", "school of choice", "release from my district", "which counties", "do we live close enough to join", "how close do we have to live", "Calhoun County", "Battle Creek resident"],
  a: `GLVP is open to students who live in Kalamazoo County or in a school district that borders it.

- **Full-time, inside the Gull Lake district:** enroll directly.
- **Full-time, outside the district:** you need a School of Choice application or a release from your home district.
- **Part-time homeschool, outside the district:** no release is needed.

If your child has attended any Gull Lake program before, call the office at 269-548-3411 instead of filling out the standard application.`,
  who: ["morcombe", "skoglund"], links: [["New Student Enrollment", "enrollment"]], src: "New Student Enrollment page; Student Handbook, p. 6" },

{ id: "how-to-enroll", t: "start", q: "How do I enroll my child?",
  also: ["sign up for GLVP", "register new student", "apply", "join GLVP", "application form for new students", "enrollment form", "start homeschool partnership"],
  a: `1. Check that you're eligible and gather your documents.
2. Complete the online form on the [New Student Enrollment](link:enrollment) page.
3. Turn in the documents. The application isn't complete until they're received.

Full-time questions go to Kelly Morcombe. Part-time questions go to Gabrielle Skoglund.`,
  who: ["morcombe", "skoglund"], links: [["New Student Enrollment", "enrollment"]], src: "New Student Enrollment page; Student Handbook, p. 6" },

{ id: "enroll-documents", t: "start", q: "What documents do I need to enroll?",
  also: ["birth certificate", "proof of residency", "paperwork for enrollment", "what do I need to bring", "immunization record for enrollment", "kindergarten screening", "vision hearing dental"],
  a: `- Your child's original birth certificate
- Immunization record or waiver
- Proof of residency, such as a driver's license with your current address or a utility bill with your name and address
- Kindergarten: dental, hearing and vision screening
- Grades 9-12: a transcript or report card
- The Virtual Partnership Agreement form
- If they apply to you: School of Choice form or district release, custody papers, 504 plan, IEP

Full-time students with an IEP need approval from the Special Education Department before enrolling.`,
  who: ["morcombe", "skoglund"], links: [["New Student Enrollment", "enrollment"]], src: "Student Handbook, p. 6; New Student Enrollment page" },

{ id: "enroll-deadline", t: "start", q: "When is the deadline to enroll for second semester?",
  also: ["last day to enroll", "can we start mid-year", "enroll in January", "second semester enrollment", "is it too late to enroll"],
  a: `**January 15, 2027**, for both the full-time and part-time programs.`,
  who: ["morcombe", "skoglund"], links: [["New Student Enrollment", "enrollment"]], src: "GLVP website home page, December 2026" },

{ id: "verify-schedule", t: "start", q: "Do I need to do anything for second semester?",
  also: ["verify second semester schedule", "schedule verification", "2nd semester verification", "confirm classes for second semester", "January 15"],
  a: `Yes. Current families must verify their second-semester schedule in the [Parent Menu](link:parentMenu) by **Friday, January 15, 2027**. Look under Registration 26-27 for 2nd Semester Verification.`,
  who: ["willcutt", "schuck"], links: [["2nd Semester Verification", "verify2"], ["2nd semester offerings", "offerings2"]], src: "GLVP website home page, December 2026" },

{ id: "re-enroll", t: "start", q: "Do we have to re-enroll every year?",
  also: ["returning students", "reenroll next year", "intentions form", "data verification", "sign up again next year"],
  a: `No. If your child is still enrolled, you don't register again. Each year you do need to complete the Intentions form and the Data Verification form.

If you don't know your Skyward login, email Kelly Morcombe.`,
  who: ["morcombe"], links: [["New Student Enrollment", "enrollment"]], src: "New Student Enrollment page" },

{ id: "homeschool-status", t: "start", q: "Are we still homeschoolers if we join part-time?",
  also: ["keep homeschool status", "does this affect homeschooling", "is my child a public school student", "homeschool legal"],
  a: `Yes. Part-time families keep their homeschool status and take only nonessential (elective) courses. Core (essential) courses are for full-time students, so you cover those subjects at home.`,
  who: ["willcutt", "springer"], links: [["Part-Time Program", "partTime"]], src: "Welcome to GLVP; Part-Time Program page" },

{ id: "other-school", t: "start", q: "Can my child attend another school or program at the same time?",
  also: ["enrolled in two schools", "private school and GLVP", "another virtual school", "other homeschool partnership", "two partnerships", "dual enrolled in another partnership", "charter school"],
  a: `Not in another publicly funded program. The agreement form also asks families to confirm that their student isn't in any other private, parochial or public school program outside Gull Lake Community Schools.

Combining GLVP with a Gull Lake school building is fine. That's called [co-enrollment](#q-co-enroll).`,
  who: ["skoglund", "morcombe"], src: "Welcome to GLVP; Virtual Partnership Agreement form" },

{ id: "co-enroll", t: "start", q: "Can my child take courses at a Gull Lake school and GLVP?",
  also: ["take classes at a Gull Lake school", "co-enrollment", "co enrolled", "split between high school and virtual", "take one class at the high school", "shared time", "traditional school and online"],
  a: `Yes. Co-enrollment blends a Gull Lake building schedule with GLVP courses. Set it up with the building's principal or counselor, and contact EJ Bast with questions.`,
  who: ["bast"], links: [["Co-Enrollment", "coEnroll"]], src: "Co-Enrollment page; Welcome to GLVP" },

{ id: "cost", t: "start", q: "Does GLVP cost anything?",
  also: ["cost of piano lessons", "do lessons cost extra", "how much does it cost", "does it cost money", "is it free", "tuition", "fees", "do I have to pay for applications", "who pays for lessons", "price"],
  a: `The district provides the basic supplies needed for required coursework, and GLVP pays instructors and partners for the application sessions on your child's schedule.

You may be charged for lost or damaged school property, and for college costs above the district's allotted amount.

Before you register, ask your instructor or the office whether an application has any extra cost, such as gear or a performance fee.`,
  who: ["willcutt", "morcombe"], src: "Student Handbook, p. 17, 34 and 38; Application Attendance Expectations" },

{ id: "basol", t: "start", q: "What is the Being a Successful Online Learner course?",
  also: ["BASOL", "new student course", "is BASOL required", "nine week course", "online learner class"],
  a: `It's a nine-week, nine-unit course that all new GLVP students complete in their first semester. It covers time management, online communication, digital citizenship, keyboarding, computer basics and using GLOBE.`,
  who: ["parker"], src: "Student Handbook, p. 11; Welcome to GLVP; Virtual Partnership Agreement form" },

{ id: "orientation", t: "start", q: "Is there an orientation for new families?",
  also: ["when is orientation", "eDynamic orientation", "Lincoln orientation", "Michigan Virtual orientation", "first year family check-in", "new parent training", "how do I learn to use this", "tutorial", "getting started help", "info session"],
  a: `Yes. GLVP offers in-person and online orientations on course navigation, communication, assignments and expectations. Melani Esman is the liaison for new part-time families.

Coming up in January 2027:
- **eDynamic courses:** January 5, 11:00 am
- **Lincoln electives:** January 5, 12:00 pm
- **Michigan Virtual electives:** January 6, 1:00 pm
- **First-year family check-in, on Zoom:** January 7, 11:00 am or 7:00 pm

Open the [GLVP calendar](link:glvpCalendar) for details and the Zoom link. For help at any time, use the GLVP Student Resources course in GLOBE or the video tutorials in the Parent Menu.`,
  who: ["esman"], links: [["GLVP calendar", "glvpCalendar"], ["Video tutorials", "videos"], ["GLOBE basics", "globeBasics"]], src: "GLVP calendar; Student Handbook, p. 11; Parent Menu" },

{ id: "learning-coach", t: "start", q: "What does a parent learning coach do?",
  also: ["what is a learning coach", "what do parents have to do", "parent role", "how involved do I need to be", "parent expectations"],
  a: `You are your child's primary learning coach. That means supervising and guiding coursework, checking grades regularly, keeping a routine, and staying in touch with teachers and your mentor.

You can see your child's schedule, lessons, progress and grades at any time.`,
  who: ["esman"], src: "Student Handbook, p. 9" },

{ id: "three-things", t: "start", q: "What does my child have to do to stay enrolled?",
  also: ["requirements to stay in GLVP", "minimum requirements", "what is required each week", "main responsibilities", "attendance requirement"],
  a: `Three things:

- Answer the [weekly mentor check-in](#q-checkin-due) by Friday at noon.
- Complete [Count Day](#q-count-day-what) assignments twice a year.
- Keep working in every virtual course.

Full-time students also take state tests.`,
  src: "Welcome to GLVP, Common questions; Student Handbook, p. 10" },

{ id: "locations", t: "start", q: "Where are GLVP's buildings?",
  also: ["address", "directions", "where is Bedford", "where is the office", "map", "location", "where do I go"],
  a: `- **Bedford Building:** 315 Hutchinson Road, Battle Creek, MI 49017. Phone 269-548-3430. In-person applications meet here.
- **GLVP office, Rundle Administration Building:** 10100 East D Avenue, Richland, MI 49083. Phone 269-548-3411.
- **GLVP Lab, inside Gull Lake High School:** 7753 N. 34th Street, Richland, MI 49083. Phone 269-548-3596. By appointment.`,
  links: [["Map to Bedford", "mapBedford"], ["Map to the Richland office", "mapRichland"], ["Map to the lab", "mapLab"]], src: "Student Handbook, p. 2" },

{ id: "overwhelmed", t: "start", q: "I'm feeling overwhelmed. What should I do?",
  also: ["this is too much", "we are behind", "struggling to keep up", "need help managing", "falling behind", "stressed parent"],
  a: `Take a breath and reach out. Message your mentor and say what's hard right now. They can help you prioritize, contact teachers and adjust the plan.

Please keep answering the weekly check-in, even in a tough week. A short reply is how we know you need support.`,
  who: ["esman"], links: [["Help for learning at home", "support"]], src: "Welcome to GLVP, Common questions" },

{ id: "leave-glvp", t: "start", q: "How do I withdraw from GLVP?",
  also: ["exit form", "leave the program", "unenroll", "disenroll", "drop out of GLVP", "transfer to another school", "quit"],
  a: `Tell your mentor, then sign in to the [Parent Menu](link:parentMenu) and complete the Exit Form. Return any borrowed books, Chromebooks and hotspots.`,
  who: ["skoglund", "morcombe"], links: [["Exit Form (Parent Menu sign-in)", "exitForm"]], src: "Parent Menu; Forms and Transcripts page; Student Handbook, p. 11" },

{ id: "community", t: "start", q: "How can we meet other GLVP families?",
  also: ["March Mingle", "family events", "what events are coming up", "facebook group", "events", "social opportunities", "make friends", "meetups", "clubs", "parent group"],
  a: `Come to GLVP events, field trips and meetups. Next up at Bedford is the **March Mingle on March 19, 2027**.

You can also ask to join two private Facebook groups: Gull Lake Virtual Partnership Families and Staff, and GLVP Events. See our [dates](#dates) page or the GLVP calendar for more.`,
  links: [["GLVP calendar", "glvpCalendar"], ["GLVP on Facebook", "facebook"]], src: "GLVP calendar; Welcome to GLVP, Our community" },

/* ---------- Check-ins ---------- */
{ id: "checkin-due", t: "checkins", q: "When are weekly check-ins due?",
  also: ["latest we can answer the mentor", "check-in deadline", "what day is the check in", "Wednesday check-in", "Friday noon", "how long do we have to answer the mentor", "weekly question due"],
  a: `**Friday at 12:00 noon.** Your mentor posts a new check-in in GLOBE every Wednesday.

Once your student answers, attendance for that week is complete.`,
  src: "Student Handbook, p. 9 and 10" },

{ id: "checkin-how", t: "checkins", q: "How do weekly check-ins work?",
  also: ["what is a check-in", "how to respond to mentor", "what should we write in the check-in", "two way communication", "where is the check-in", "mentor question"],
  a: `1. Open the Mentor Check-In course in [GLOBE](link:globe).
2. Read the message your mentor posted on Wednesday.
3. Have your student answer the question by Friday at noon.

Answers need to be about schoolwork and fit your student's grade level. For example: "I finished my fiber arts quiz, and I have a question about lesson 4."`,
  src: "Student Handbook, p. 9 and 10; Welcome to GLVP" },

{ id: "checkin-missed", t: "checkins", q: "What happens if we miss a check-in?",
  also: ["forgot check-in", "missed check in", "late check-in", "missed two check-ins", "missed three check-ins", "did not answer mentor", "dropped for not checking in"],
  a: `Message your mentor right away and answer as soon as you can. Missing check-ins, especially as a pattern, can affect your child's enrollment.

Missing **two weeks in a row, or three in a semester,** may lead to removal from applications, district-paid college courses or GLVP.

Dual enrollment students who miss three also meet with the college advisor about staying eligible.`,
  src: "Student Handbook, p. 10, 11 and 18" },

{ id: "checkin-why", t: "checkins", q: "Why do we have to check in every week?",
  also: ["why are check-ins required", "point of check-ins", "is the check-in mandatory", "state requirement attendance"],
  a: `Check-ins are how the State of Michigan counts attendance for virtual students. They work like a teacher taking roll, and they support the funding that pays for courses and applications. They also give your mentor a chance to help early.`,
  src: "Student Handbook, p. 10; Welcome to GLVP" },

{ id: "mentor-role", t: "checkins", q: "What does a mentor do?",
  also: ["what is a mentor", "mentor vs teacher", "what can my mentor help with", "difference between mentor and teacher"],
  a: `Your mentor supports your student across all of their courses. They aren't the course teacher. A mentor can help with:

- Setting goals and staying on track
- Attendance and weekly check-ins
- Unlocking assignments and tests
- Computer glitches
- Choosing courses
- Solving problems with a course or teacher`,
  links: [["Teachers and mentors directory", "mentorDirectory"]], src: "Student Handbook, p. 9" },

{ id: "find-mentor", t: "checkins", q: "Who is my mentor and how do I reach them?",
  also: ["mentor name", "mentor email", "contact my mentor", "find my mentor", "message mentor", "who is our mentor"],
  a: `Sign in to [GLOBE](link:globe) and look for the Mentor Check-In course. Your mentor's name is on the tile, and you can message them from GLOBE.

Mentors also contact students by GLOBE or school email, and parents by email. If you can't tell who your mentor is, call the office.`,
  who: ["office", "bedford"], links: [["Teachers and mentors directory", "mentorDirectory"]], src: "Welcome to GLVP; Student Handbook, p. 10" },

{ id: "no-reply", t: "checkins", q: "What if a teacher or mentor doesn't answer?",
  also: ["mentor never wrote back", "teacher never got back to me", "teacher not responding", "mentor not responding", "mentor hasn't responded", "no reply from teacher", "nobody is answering", "escalate", "who is my advisor", "teacher won't email back"],
  a: `1. Message the teacher.
2. After 24 hours with no reply, message your mentor.
3. After 24 more hours with no reply, contact your program's advisor:
- Full-time and co-enrolled: EJ Bast
- Part-time: Betsy Springer
- Dual enrollment: Lorraine Dudash
- Early College: Lisa Addy`,
  who: ["bast", "springer", "dudash", "addy"], links: [["Student support page", "support"]], src: "Student Support and Parent Resources page" },

{ id: "sick-online", t: "checkins", q: "My child is sick or we're traveling. What about online courses?",
  also: ["child is sick", "vacation", "excused absence", "going out of town", "report an absence", "in the hospital", "how do I call in sick", "family emergency"],
  a: `Message your mentor as soon as you can. Mentors take reports of absences due to illness, and they can work with teachers on a plan.

Courses are online, so students can often work ahead or catch up. Three weeks without activity in a course counts as an absence problem and can lead to removal.

Have an in-person application that day too? [Tell the instructor](#q-absent-application).`,
  src: "Student Handbook, p. 9 and 11" },

{ id: "inactive", t: "checkins", q: "Can my child be removed from GLVP?",
  also: ["dismissed", "kicked out", "removed from the program", "not logging in", "inactivity", "appeal removal", "dismissal letter", "no progress"],
  a: `Yes. Reasons include missed check-ins, more than three weeks without activity in a course, missing Count Day, lack of academic progress and repeated academic dishonesty.

Parents get a letter with the reasons first. You can appeal in writing to the Principal **within 10 days** of the notice.`,
  who: ["jaros", "ferency"], src: "Student Handbook, p. 10, 11 and 16; Virtual Partnership Agreement form" },

/* ---------- Count Day ---------- */
{ id: "count-day-when", t: "count", q: "When is Count Day?",
  also: ["count day date", "October count", "February count day", "next count day", "fall count", "winter count"],
  a: `Count Day is the first Wednesday in October and the second Wednesday in February. The next one is **Wednesday, February 10, 2027**.`,
  src: "Student Handbook, p. 10" },

{ id: "count-day-what", t: "count", q: "What do we have to do on Count Day?",
  also: ["count day requirements", "count day assignments", "what is count day", "how do we do count day"],
  a: `1. Complete and submit at least one assignment in **every** virtual course that day.
2. Message your mentor that you've finished.

The work has to be submitted on Count Day itself.`,
  src: "Student Handbook, p. 10; Welcome to GLVP" },

{ id: "count-day-missed", t: "count", q: "What if we miss Count Day?",
  also: ["forgot count day", "sick on count day", "out of town on count day", "count day consequences", "can't do count day"],
  a: `Call or message your mentor right away. Missing the Count Day requirements results in dismissal from GLVP, so if you know that day will be hard, talk with your mentor ahead of time.`,
  who: ["office", "bedford"], src: "Student Handbook, p. 10" },

{ id: "count-day-why", t: "count", q: "Why does Count Day matter?",
  also: ["why is count day important", "count day funding"],
  a: `The state funds schools based on the number of students counted on these two days. That money pays for courses, applications, field trips and supplies.`,
  src: "Welcome to GLVP; Student Handbook, p. 10" },

/* ---------- Courses ---------- */
{ id: "course-vs-app", t: "courses", q: "What's the difference between a course and an application?",
  also: ["what is an application", "course or application", "meaning of application", "what are applications", "online class vs in person class"],
  a: `**Courses** are virtual. They have regular assignments and earn credit or a grade.

**Applications** are optional in-person activities that go with a course, such as music lessons, pottery at Bedford or gymnastics with a partner. You need a matching course to sign up for one.`,
  src: "Welcome to GLVP; GLVP Bedford Schedule page" },

{ id: "course-limits", t: "courses", q: "How many courses can my child take?",
  also: ["course limit", "maximum number of classes", "how many classes can a kindergartner take", "how many classes per semester", "limit by grade", "extra course", "fourth course", "4th course", "add another class", "can my child take 4 classes", "take three courses"],
  a: `**Part-time, each semester:**
- Kindergarten: up to 2
- Grades 1-5: up to 3. You can request a fourth, assigned later if space allows.
- Grades 6-12: up to 4

**Full-time:** six courses each semester.

You can't take more courses in second semester than you took in first semester.`,
  who: ["willcutt", "schuck"], src: "Student Handbook, p. 11 and 12; Welcome to GLVP" },

{ id: "change-course", t: "courses", q: "How do I change or drop a course or application?",
  also: ["last day to change second semester classes", "drop a class", "switch classes", "add a class", "request a change", "schedule change", "deadline to change classes", "swap courses", "wrong class"],
  a: `Sign in to the [Parent Menu](link:parentMenu), open Course Registration and click the red **Request a Change** button.

You have the **first 10 school days** of the semester. For second semester, that's January 25 to February 5, 2027. After that, your mentor and advisor must approve, and approval isn't guaranteed.`,
  who: ["willcutt", "schuck"], links: [["Parent Menu", "parentMenu"]], src: "Student Handbook, p. 11; Welcome to GLVP, Common questions; GLVP calendar" },

{ id: "withdraw-course", t: "courses", q: "What happens if we drop a course after the change window?",
  also: ["withdraw from a course", "W on transcript", "stop taking a class", "late drop", "quit a class", "drop after two weeks"],
  a: `Talk with your mentor before your student stops working. After the first two weeks, courses stay on the permanent transcript, and withdrawing can show as a Withdraw with no credit or as a failing grade.

Exceptions for special circumstances need staff approval. College courses follow the college's own withdrawal dates.`,
  who: ["willcutt", "schuck"], src: "Student Handbook, p. 11 and 14; Course Catalog, p. 5" },

{ id: "semester-dates", t: "courses", q: "When do semesters start and end?",
  also: ["when does second semester start", "first day of second semester", "when do 2nd semester classes start", "last day of school", "end of the school year", "when does school get out", "when does first semester end", "how long is a semester", "when is all work due", "semester calendar"],
  a: `**First semester** began August 31, 2026. Exams are January 18-22, 2027.

**Second semester** begins January 25, 2027. Applications end at the end of April. Final exams are June 7-10.

The last day of school is **June 10, 2027**, and all work is due that day.`,
  links: [["All dates", "#dates"], ["GLVP calendar", "glvpCalendar"]], src: "GLVP calendar, December 2026" },

{ id: "essential", t: "courses", q: "What do essential and nonessential mean?",
  also: ["essential courses", "non-essential courses", "electives", "core classes", "can homeschoolers take math", "can part-time students take core classes"],
  a: `**Essential** courses are core courses that meet the state's grade-level requirements. Only full-time students can take them.

**Nonessential** courses are electives, open to everyone. AP and dual enrollment courses count as nonessential.`,
  links: [["Full course catalog", "catalog"]], src: "Course Catalog, p. 5" },

{ id: "find-courses", t: "courses", q: "Where can I see the courses you offer?",
  also: ["course catalog", "list of classes", "what classes are available", "course descriptions", "browse courses"],
  a: `Search all 632 course listings in our [course finder](#courses) by grade, subject or keyword. You can also open the [GLVP course catalog](link:catalog).`,
  links: [["GLVP course catalog", "catalog"]], src: "Course Catalog 2026-27" },

{ id: "see-schedule", t: "courses", q: "Where can I see my child's schedule?",
  also: ["how do I know what my child is signed up for", "view schedule", "what classes is my child signed up for", "my schedule", "class schedule", "when do classes meet"],
  a: `Sign in to the [Parent Menu](link:parentMenu) and look under Registration. The Info section often has kit pickup times, partner messages and packet details.

This site can't show an individual student's schedule.`,
  links: [["Parent Menu", "parentMenu"]], src: "Welcome to GLVP, Your schedule and Common questions" },

{ id: "materials", t: "courses", q: "How do we get course materials, kits and login links?",
  also: ["books for language arts", "pick up kit", "robotics kit", "American Girl packet", "supplies", "books", "textbooks", "where are my materials", "workbook", "do you provide supplies"],
  a: `Most login links are in GLOBE. For applications, check the Info section of your student's schedule for kit pickup times and packet details. Some packets are ready at Bedford.

The district provides the basic supplies a required course needs. Many Lincoln courses come with a supply kit.`,
  who: ["bedford"], src: "Welcome to GLVP, Common questions; Student Handbook, p. 34; Course Catalog, p. 4" },

{ id: "return-materials", t: "courses", q: "Do we have to return books, Chromebooks or hotspots?",
  also: ["return chromebook", "return textbooks", "lost book", "damaged computer cost", "give back materials"],
  a: `Yes. Families take care of and return district textbooks, Chromebooks, hotspots and other borrowed materials. You may be charged for anything lost or damaged.`,
  who: ["ackerman", "hoover"], src: "Student Handbook, p. 11 and 38" },

{ id: "hours-per-week", t: "courses", q: "How much time does each course take?",
  also: ["hours per week", "how long per day", "time commitment", "workload", "how much work is it"],
  a: `The handbook's readiness guide uses 5 to 10 hours a week for each virtual course. Time varies by course and grade, so ask the teacher what to expect for yours.`,
  src: "Student Handbook, p. 7 and 8" },

{ id: "grading-scale", t: "courses", q: "What is the grading scale?",
  also: ["letter grades", "what percent is an A", "what is a B minus", "what percent is a B", "GPA", "how are grades calculated", "what is a passing grade"],
  a: `- A: 93-100, A-: 90-92
- B+: 87-89, B: 83-86, B-: 80-82
- C+: 77-79, C: 73-76, C-: 70-72
- D+: 67-69, D: 63-66, D-: 60-62
- E: 0-59, no credit

Many GLVP courses are graded [Credit or No Credit](#q-credit-no-credit) instead. The course syllabus says which.`,
  src: "Student Handbook, p. 13; GLVP staff" },

{ id: "credit-no-credit", t: "courses", q: "What does Credit or No Credit mean?",
  also: ["CR NC", "pass fail", "70 percent", "140 points", "how do we pass a GLOBE course", "no credit GPA"],
  a: `Most courses written by GLVP teachers in GLOBE use Credit or No Credit instead of a letter grade. Students need **at least 70%, or 140 of 200 points,** to earn credit.

Credit counts toward graduation but doesn't raise a GPA. No Credit lowers it.`,
  src: "Student Handbook, p. 14; Course Catalog, p. 5" },

{ id: "see-grades", t: "courses", q: "How do I see my child's grades and progress?",
  also: ["see what my child wrote", "see messages to the teacher", "check grades", "parent access to GLOBE", "observer app", "view assignments", "missing assignments", "report card"],
  a: `Sign in to [GLOBE](link:globe). Families can see courses, assignments, messages and grades there. The handbook encourages checking grades regularly.`,
  who: ["hoover", "ackerman"], links: [["GLOBE", "globe"], ["GLOBE basics video", "globeBasics"]], src: "Welcome to GLVP, Using GLOBE; Student Handbook, p. 9" },

{ id: "late-work", t: "courses", q: "Can my child turn in work late?",
  also: ["late assignments", "due dates", "missed assignment", "late penalty", "make up work"],
  a: `It depends on the teacher. Each course lists its own late-work rules, and late work may lose points. If something serious got in the way, ask the teacher and your mentor about extra time.`,
  src: "Student Handbook, p. 14" },

{ id: "extension", t: "courses", q: "Can we get an extension to finish a course?",
  also: ["more time to finish", "course extension", "incomplete", "extend first semester", "not finished by the end of the semester"],
  a: `Sometimes, for **first semester only**. Ask at least two weeks before the course ends. First-semester exams finish January 22, 2027, so ask by January 8. Your student needs:

- At least 50% of the course's total points
- An extension request form, with a plan to finish, completed by the student and a parent

If approved, an extension lasts two weeks. Second-semester courses can't be extended.`,
  src: "Student Handbook, p. 14; GLVP calendar" },

{ id: "final-exams", t: "courses", q: "How do final exams work?",
  also: ["when are finals", "exam week", "when are first semester exams", "exam dates", "exam", "proctored exam", "final test", "where do we take finals", "notes on the final", "lab appointment"],
  a: `Students in grades 9-12 have a final exam or project. Exams are taken in person at the GLVP Lab, inside Gull Lake High School, with a proctor. Call 269-548-3596 for an appointment.

- **First-semester exams:** January 18-22, 2027
- **Final exams:** June 7-10, 2027

Students may bring their own handwritten notes. Websites, other browser windows and talking aren't allowed.`,
  who: ["lab"], src: "Student Handbook, p. 2 and 14; GLVP calendar" },

{ id: "struggling", t: "courses", q: "My child is struggling in a course. What can we do?",
  also: ["my child won't do the work", "refuses to do schoolwork", "failing", "failing math", "failing a class", "bad grade", "needs tutoring", "too hard", "need extra help", "tutor", "doesn't understand"],
  a: `Message the course teacher with a specific question, then let your mentor know. Together they can suggest supports, adjust the pace or talk about a better fit.`,
  who: ["bast", "springer"], links: [["Help for learning at home", "support"]], src: "Student Handbook, p. 9 and 14" },

{ id: "teacher-conflict", t: "courses", q: "What if we have a problem with a teacher?",
  also: ["conflict with teacher", "unfair grade", "complaint about a teacher", "disagree with grade"],
  a: `1. The student contacts the teacher directly.
2. If it isn't settled, tell your mentor.
3. Your mentor works with you and the teacher.
4. If it continues, the advisor is brought in.`,
  who: ["bast", "springer"], src: "Student Handbook, p. 9" },

{ id: "weighted", t: "courses", q: "Are AP or college courses weighted?",
  also: ["are college classes weighted", "weighted grades", "weighted GPA", "AP credit", "0.7"],
  a: `Students can ask. An approved course adds 0.7 to a passing grade on the GPA scale. College courses at the 100/200 or 1000/2000 level aren't considered. Ask your advisor for the grade weighting form.`,
  who: ["bast", "dudash"], links: [["Weighted grade criteria and forms", "forms"]], src: "Student Handbook, p. 13 and 18" },

{ id: "sports", t: "courses", q: "Can GLVP students play Gull Lake sports or join clubs?",
  also: ["be on the swim team", "join a team", "athletics", "sports eligibility", "try out for a team", "extracurricular", "band", "homeschool sports", "football", "basketball team"],
  a: `Yes, if they meet the enrollment and academic requirements:

- **Grades 6-8:** at least three credit-bearing courses
- **Grades 9-12:** at least four credit-bearing courses

Other rules may apply. Check with your mentor and the Gull Lake Athletic Department before tryouts.`,
  who: ["office"], src: "Student Handbook, p. 5 and 12" },

/* ---------- Tech ---------- */
{ id: "globe-login", t: "tech", q: "How do I log in to GLOBE?",
  also: ["globe sign in", "globe website", "globe link", "what is GLOBE", "buzz login", "student login", "where are my online classes"],
  a: `Go to [glvp.agilixbuzz.com](link:globe) and select Login. Each student gets their own login information before the school year begins.

GLOBE is where students find courses, assignments, messages and weekly check-ins.`,
  who: ["ackerman", "hoover"], links: [["Open GLOBE", "globe"], ["GLOBE basics video", "globeBasics"]], src: "Welcome to GLVP, Using GLOBE" },

{ id: "password", t: "tech", q: "We forgot a password or can't sign in. Who can help?",
  also: ["login page not loading", "website not working", "reset password", "locked out of account", "login not working", "can't log in", "forgot username", "password reset", "parent menu password", "skyward login"],
  a: `- **Part-time students:** Jacob Ackerman
- **Full-time students and GLOBE:** Doug Hoover
- **Skyward:** Kelly Morcombe

Say which site you're trying to open. Please don't send passwords by email.`,
  who: ["ackerman", "hoover", "morcombe"], src: "Student Support and Parent Resources page; New Student Enrollment page" },

{ id: "device-request", t: "tech", q: "How do we get a Chromebook or hotspot?",
  also: ["borrow a computer", "need a laptop", "device request", "loaner computer", "wifi at home", "internet access", "ipad"],
  a: `Sign in to the [Parent Menu](link:parentMenu) and fill out the Device Request form.`,
  who: ["ackerman", "hoover"], links: [["Device Request (Parent Menu sign-in)", "deviceRequest"]], src: "Parent Menu; Student Handbook, p. 11" },

{ id: "device-broken", t: "tech", q: "Our school Chromebook is broken or lost. What do we do?",
  also: ["cracked screen", "laptop won't turn on", "computer not working", "lost device", "chromebook repair", "tech support"],
  a: `Contact tech support for your program:

- **Part-time:** Jacob Ackerman
- **Full-time:** Doug Hoover

Families may be charged for lost or damaged devices.`,
  who: ["ackerman", "hoover"], src: "Student Support and Parent Resources page; Student Handbook, p. 38" },

{ id: "locked-assignment", t: "tech", q: "My child is locked out of an assignment or test.",
  also: ["unlock test", "assignment locked", "quiz won't open", "ran out of attempts", "reopen assignment"],
  a: `Ask your mentor. Mentors can help with locked assignments and assessments.`,
  src: "Student Handbook, p. 9" },

{ id: "parent-menu", t: "tech", q: "What is the Parent Menu and how do I get to it?",
  also: ["parent account", "parent portal", "gulllakeschools.net", "parent login", "registration site"],
  a: `The [Parent Menu](link:parentMenu) is where parents register for courses and applications, request changes, sign up for field trips, request devices and find calendars. Sign in with your parent account.

It's separate from GLOBE, where students do their coursework.`,
  who: ["bedford"], links: [["Parent sign-in", "parentLogin"], ["Video tutorials", "videos"]], src: "GLVP Parent Menu" },

{ id: "acceptable-use", t: "tech", q: "What are the rules for school devices and accounts?",
  also: ["acceptable use policy", "is my school computer monitored", "privacy on chromebook", "computer rules"],
  a: `School technology is for learning, and using it is a privilege. Students have no right to privacy on district devices or accounts. The full rules are in the acceptable use agreement on the district forms page.`,
  links: [["District forms", "districtForms"]], src: "Student Handbook, p. 36 and 37" },

/* ---------- Applications ---------- */
{ id: "drop-off", t: "apps", q: "Can I drop my child off at Bedford?",
  also: ["be in the building the whole time", "wait in the car", "can I leave during class", "do parents have to stay", "leave my child", "drop off", "can I run errands", "do I need to stay on site", "parent stay during class", "can a babysitter stay with my child", "can grandma bring my child"],
  a: `No. A parent or caregiver stays at the building while children are in activities. Please know where your children are and check in often.`,
  who: ["kissinger"], src: "Bedford Family Promise; Welcome to GLVP" },

{ id: "absent-application", t: "apps", q: "What do I do if my child will miss an application?",
  also: ["out for weeks with an injury", "broken leg or broken arm", "gone for a month", "absent from class at Bedford", "miss a lesson", "child is sick today", "skip music lesson", "cancel lesson", "call in absent", "not coming today", "attendance for applications", "report an absence for a lesson"],
  a: `**Tell the instructor or partner** every time, whether it's planned or last-minute.

- **Three absences in a row:** GLVP will contact you.
- **Five absences in a row:** GLVP will remove the application.
- **A longer absence,** such as a trip or a broken arm: tell the instructor and email Erika Whitaker. GLVP will pause the application and restart it when your child returns.`,
  who: ["whitaker"], links: [["Attendance expectations (PDF)", "applAttendance"], ["Find an instructor's contact details", "staffShow"]], src: "Application Attendance Expectations 2026-27" },

{ id: "stop-application", t: "apps", q: "We want to stop an application. What should I do?",
  also: ["quit an application", "cancel application", "drop music lessons", "cancel piano lessons", "don't like the class", "stop going"],
  a: `Tell GLVP right away instead of just not going. GLVP pays instructors for scheduled sessions, so letting us know stops the cost.

Use **Request a Change** in the [Parent Menu](link:parentMenu), and tell the instructor.`,
  who: ["whitaker", "willcutt"], src: "Application Attendance Expectations 2026-27; Welcome to GLVP" },

{ id: "how-many-apps", t: "apps", q: "How many applications can my child have?",
  also: ["two music lessons", "more than one application", "application limit", "number of in-person classes", "one application per course", "can we do two applications"],
  a: `One application for each virtual course. A student in three courses can have up to three applications.`,
  who: ["willcutt"], src: "Welcome to GLVP, Courses and applications" },

{ id: "register-application", t: "apps", q: "How do I sign up for an application?",
  also: ["register for Bedford class", "join a class at Bedford", "sign up for lessons", "how to register", "course registration"],
  a: `1. Browse the [Bedford schedule](#schedule) or our [instructors and partners](#partners).
2. Sign in to the [Parent Menu](link:parentMenu) and check for open seats.
3. Register for the application and one of its matching virtual courses.

The registration instructions in the Parent Menu cover each program.`,
  who: ["willcutt"], links: [["Registration instructions", "regInstructions"], ["Live schedules and open seats", "applSchedules"]], src: "GLVP Bedford Schedule page; Parent Menu" },

{ id: "application-full", t: "apps", q: "The application we want is full. Is there a waitlist?",
  also: ["the class we want is full", "no seats", "waiting list", "pink seats", "class is closed", "get into a full class"],
  a: `Field trips have a waitlist, and you can add your family when you register.

For applications, check the live schedule in the Parent Menu, since seats open when families change plans. You can also ask about other days, or a similar application.`,
  who: ["willcutt"], links: [["Live schedules and open seats", "applSchedules"]], src: "Field Experience staff page; GLVP Bedford Schedule page" },

{ id: "application-dates", t: "apps", q: "When do applications start and end?",
  also: ["when do applications end", "last week of Bedford classes", "when do second semester applications start", "how many weeks", "13 weeks", "first day of Bedford classes", "application calendar", "last day of applications", "when does Bedford start"],
  a: `**Second semester:** applications begin January 25, 2027, and end at the end of April. There are none the week of March 29.

They usually meet once a week for 13 weeks. Online courses run the full semester, so they continue after applications end.

Off-site partners may follow different weeks. Check the application calendar in the Parent Menu for yours.`,
  who: ["bedford"], links: [["1st semester application calendar", "applCal1"], ["2nd semester application calendar", "applCal2"]], src: "GLVP calendar; GLVP staff; Welcome to GLVP, Your schedule" },

{ id: "weather", t: "apps", q: "Is Bedford closed when there's a snow day?",
  also: ["weather closing", "snow day", "is school cancelled", "closed today", "delay", "ice storm", "is there class today"],
  a: `Yes. If Gull Lake Community Schools closes for weather, the Bedford building closes too.

Closings are posted at [gulllakecs.org](link:district), on Gull Lake's social media, by automated call, and on WWMT 3, WOOD 8, channel 41 and FOX 17.

Off-site partners make their own decisions, so contact your instructor directly.`,
  who: ["bedford"], src: "Welcome to GLVP, Your schedule; Student Handbook, p. 36" },

{ id: "off-site", t: "apps", q: "Are there applications outside of Bedford?",
  also: ["Richland classes", "near me", "Kalamazoo", "Marshall", "Hastings", "Zoom classes", "swimming", "gymnastics", "horseback riding", "community partners", "other locations"],
  a: `Yes. Applications meet in Bedford, the Richland area, at community partners across the region and on Zoom. See our [instructors and partners](#partners), or use Applications Near Me in the Parent Menu.`,
  links: [["Applications Near Me", "applNearMe"], ["Schedules by location", "applSchedules"]], src: "GLVP Building Schedules page; Instructional Staff by Career Pathway" },

{ id: "instructor-contact", t: "apps", q: "How do I contact an application instructor?",
  also: ["instructor phone number", "instructor email", "music teacher contact", "reach my child's piano teacher", "coach contact"],
  a: `Sign in to the [Parent Menu](link:parentMenu) and open Instructional Staff Show under Applications 26-27. This site doesn't list instructors' personal phone numbers or email addresses.`,
  who: ["rosie"], links: [["Instructional Staff Show", "staffShow"]], src: "GLVP Parent Menu" },

{ id: "transport", t: "apps", q: "Is there transportation to applications?",
  also: ["bus", "ride to Bedford", "transportation plan", "do you provide a bus"],
  a: `Families usually bring their own children, since a caregiver stays on site. The course catalog says a transportation plan is available on request. Contact your advisor to set one up.`,
  who: ["springer", "bast"], src: "Course Catalog, p. 3 and 6; Welcome to GLVP" },

{ id: "field-trips", t: "apps", q: "How do field trips work?",
  also: ["sign up for a field trip", "field experience", "trip list", "zoo trip", "field trip waitlist", "field trip schedule"],
  a: `Trips are optional. Take as many or as few as you like. Sign up in the [Parent Menu](link:parentMenu) under Field Trips, and join the waitlist if a trip is full.

Students in the Field Experience course must still complete one GLOBE lesson each week, even if they skip a trip.`,
  who: ["amos"], links: [["Full list of field trips", "fieldTripList"], ["Field trip registration", "fieldTripSignup"]], src: "Field Experience staff page; Parent Menu" },

{ id: "music-lessons", t: "apps", q: "How do private music lessons work?",
  also: ["who schedules music lessons", "schedule a music lesson", "piano lessons", "guitar lessons", "violin lessons", "voice lessons", "drum lessons", "learn an instrument"],
  a: `Music lessons are applications that go with a virtual music course. Several instructors teach at Bedford each week, and others teach in their studios or online.

See lesson days on the [Bedford schedule](#schedule), or browse [music instructors](#partners).`,
  who: ["rosie"], src: "GLVP Bedford Schedule page; Instructional Staff by Career Pathway" },

{ id: "recital", t: "apps", q: "When are the GLVP recitals?",
  also: ["recital", "music recital", "piano recital", "concert", "student performance"],
  a: `The spring recitals are **Monday, May 10, 2027, at 6:15 pm and 7:00 pm** at the Gull Lake Center for the Fine Arts. Ask your music instructor how to take part.`,
  who: ["rosie"], src: "GLVP calendar, December 2026" },

/* ---------- Bedford ---------- */
{ id: "bedford-schedule", t: "bedford", q: "What applications are at Bedford and when?",
  also: ["what classes are at Bedford", "Bedford class schedule", "class times", "what room", "Monday classes", "Tuesday classes", "Wednesday classes", "Thursday classes", "is Bedford open Friday"],
  a: `Applications, including private music lessons, run Monday through Thursday. Use our [Bedford schedule](#schedule) to filter by day and grade.

You can also ask in the search box, for example "Tuesday applications for 3rd grade."`,
  who: ["bedford"], links: [["Live schedule and open seats", "applSchedules"]], src: "GLVP Bedford Schedule 2026-27" },

{ id: "bedford-hours", t: "bedford", q: "What are Bedford's hours?",
  also: ["when is Bedford open", "what time does Bedford open", "what time does the building close", "office hours", "how early can we get there"],
  a: `Applications run Monday through Thursday. The first starts at 9:00 am and the last ends by 4:30 pm. For office hours, or to check before you visit, call 269-548-3430.`,
  who: ["bedford"], src: "GLVP Bedford Schedule 2026-27" },

{ id: "bedford-rules", t: "bedford", q: "What are the rules at Bedford?",
  also: ["family promise", "expectations at Bedford", "building rules", "behavior at Bedford"],
  a: `The Bedford Family Promise asks everyone to:

- Stay at the building and know where your children are.
- Watch for others in hallways and walkways.
- Clean up every space you use, inside and out.
- Ask before touching food, books, toys or classroom projects.
- Be gentle with furniture, toys and books, and share the couches and play areas.
- Use kind words and solve problems calmly.`,
  who: ["kissinger"], src: "Bedford Family Promise" },

{ id: "bedford-kitchen", t: "bedford", q: "Can we use the kitchen or eat at Bedford?",
  also: ["bring lunch", "microwave", "eat lunch", "food at Bedford", "snacks", "dishes"],
  a: `You can use the kitchen. If you use dishes, wash, dry and put them away right away. Please don't touch other families' food.`,
  who: ["kissinger"], src: "Bedford Family Promise" },

{ id: "bedford-supplies", t: "bedford", q: "Can we borrow supplies at Bedford?",
  also: ["borrow scissors", "use classroom supplies", "art supplies", "toys", "books to borrow"],
  a: `See Ms. Terri for supplies you can borrow. Please don't take supplies or touch projects in the classrooms.`,
  who: ["kissinger"], src: "Bedford Family Promise" },

{ id: "bedford-conflict", t: "bedford", q: "What if there's a problem with another family or child?",
  also: ["kids fighting", "argument with another parent", "conflict at Bedford", "someone was mean to my child", "disagreement"],
  a: `Start with a calm conversation between the parents. If you still need help, ask a staff member to sit down with you both.

If it involves bullying, threats or someone's safety, [tell staff right away](#q-bullying).`,
  who: ["kissinger"], src: "Bedford Family Promise" },

{ id: "visitors", t: "bedford", q: "Can we bring a visitor?",
  also: ["bring a friend", "guest", "visitor badge", "cousin come to class", "grandparent visit"],
  a: `Visitors check in at the main office when they arrive. Call ahead if you want to meet with a staff member. District rules don't allow students to bring visitors to school.`,
  who: ["bedford"], src: "Student Handbook, p. 36" },

{ id: "drills", t: "bedford", q: "Are there fire, tornado and lockdown drills?",
  also: ["emergency drills", "fire drill", "lockdown", "tornado drill", "emergency plan"],
  a: `Yes. State law requires them, and staff will tell you what to do. The district posts drill logs for Bedford online.`,
  links: [["Emergency drill logs", "https://www.gulllakecs.org/glvp/our-school/emergency-drills"]], src: "Student Handbook, p. 35 and 36; Emergency Drills page" },

{ id: "breaks", t: "bedford", q: "When are school breaks and days off?",
  also: ["Thanksgiving", "week off", "spring break", "winter break", "Christmas break", "holiday", "no school", "calendar", "school calendar", "when do we go back to school", "Memorial Day"],
  a: `- **Winter break:** ends January 3. Courses resume Monday, January 4, 2027.
- **Spring break:** March 26 to April 4. No applications March 29 to April 2.
- **Last day of school:** June 10

The district calendar also has no school on February 26 and on Memorial Day, May 31. Ask your instructor whether an application meets on those days.`,
  links: [["All dates", "#dates"], ["GLVP calendar", "glvpCalendar"], ["District calendar", "districtCalendar"]], src: "GLVP calendar; Gull Lake Community Schools 2026-27 calendar" },

/* ---------- College, graduation, testing ---------- */
{ id: "dual-enrollment", t: "college", q: "What is dual enrollment and who can do it?",
  also: ["college classes in high school", "take college courses", "KCC", "KVCC", "WMU", "Kellogg Community College", "Kalamazoo Valley", "free college"],
  a: `Dual enrollment lets students in grades 9-12 take college courses while in high school. Students must also stay in at least one Gull Lake course each semester.

- **Part-time:** up to three college courses a semester
- **Full-time:** up to five college courses a semester

Part-time students can't take more courses in second semester than in first.`,
  who: ["dudash"], links: [["Dual enrollment information", "dual"]], src: "Student Handbook, p. 17; Course Catalog, p. 5" },

{ id: "dual-steps", t: "college", q: "How do I start dual enrollment?",
  also: ["permission for college classes", "approval for college classes", "dual enrollment steps", "apply for college classes", "accuplacer", "sign up for KVCC", "placement test", "bruin portal", "dual enrollment agreement"],
  a: `1. Meet with the GLVP advisor.
2. Complete the Dual Enrollment Agreement.
3. Apply to the college. Choose GLVP as your high school, **not** homeschool.
4. Take the college's placement tests, such as ACCUPLACER.
5. Plan your schedule with an advisor.
6. Attend the college's orientation.
7. Submit the tuition form for approval. At KCC, get approval **before** you register.`,
  who: ["dudash"], links: [["Dual enrollment information", "dual"], ["College tuition forms", "forms"]], src: "Student Handbook, p. 17; Dual Enrollment page" },

{ id: "dual-cost", t: "college", q: "Who pays for college courses?",
  also: ["who pays for college classes", "tuition reimbursement", "college textbooks", "cost of dual enrollment", "failed college class", "pay back tuition", "$150 per credit"],
  a: `The district pays up to a set amount per course. Families pay anything above that. Textbooks may be reimbursed if money is left, so save your receipts.

If a student fails a course or withdraws after the college's drop deadline, the family repays the district **$150 per credit hour**.

Summer courses aren't covered.`,
  who: ["dudash"], src: "Student Handbook, p. 17 and 18" },

{ id: "dual-credit", t: "college", q: "How do college courses count on the high school transcript?",
  also: ["how do college classes count", "high school credit for college class", "transfer credit", "college credit transcript", "how many credits"],
  a: `Each 3, 4 or 5 credit college course counts as 1.0 high school credit, and a 2 credit course counts as 0.5. Grades go into the GPA and stay on the permanent record.

Check with future colleges about whether credits transfer.`,
  who: ["dudash"], src: "Student Handbook, p. 17" },

{ id: "early-college", t: "college", q: "What is Early College?",
  also: ["fifth year", "grade 13", "associate degree in high school", "GLEC", "early middle college", "five year program"],
  a: `Early College is a five-year high school program. Students start blending college courses in 11th grade and are full-time college students by the fifth year. They can finish with a diploma plus an associate degree, a certificate or 60 or more transferable credits.

Partners are KVCC, KCC and WMU. Students must be full-time and keep at least one GLVP course.`,
  who: ["addy"], links: [["Early College", "earlyCollege"]], src: "Student Handbook, p. 18 and 19; Course Catalog, p. 5" },

{ id: "early-college-apply", t: "college", q: "When do we apply for Early College?",
  also: ["when do early college applications open", "when is early college due", "early college deadline", "early college application", "sophomore apply"],
  a: `Apply during 10th grade. Applications for the Class of 2029 open in early winter, and they're due **by August 1**. Students must be accepted before junior year begins.

Watch the application page for the opening date.`,
  who: ["addy"], links: [["Early College application", "earlyApply"], ["Early College", "earlyCollege"]], src: "Early College application page; Student Handbook, p. 17 and 19" },

{ id: "diploma", t: "college", q: "What does my child need to graduate with a GLVP diploma?",
  also: ["graduation requirements", "how many credits to graduate", "22 credits", "high school diploma", "Michigan Merit Curriculum", "required classes for graduation"],
  a: `Full-time students earning a diploma need **22 credits:**

- English: 4
- Math: 4, including a math or math-related course in the final year
- Science: 3
- Social studies: 3
- World language: 2, in the same language
- Physical education: 0.5
- Health: 0.5
- Visual, performing or applied arts: 1
- Electives: 4

Personal Finance meets the math-related requirement for the Class of 2028.`,
  who: ["schuck", "bast"], src: "Student Handbook, p. 12 and 13" },

{ id: "commencement", t: "college", q: "When is graduation, and can homeschool students walk?",
  also: ["when is graduation", "graduation date", "what time is commencement", "tickets for graduation", "grad bash", "Miller Auditorium", "graduation ceremony", "commencement", "cap and gown", "homeschool diploma", "senior year ceremony", "can homeschool students walk at graduation"],
  a: `Yes. GLVP students, including those earning a homeschool diploma, may take part in the Gull Lake Community Schools ceremony. Send a written request to the Superintendent by **February 1**.

The ceremony is **Thursday, June 3, 2027, at 7:00 pm** at Miller Auditorium. Doors open at 6:00 pm, and no tickets are needed. Students must wear a cap and gown. Grad Bash follows.`,
  who: ["office"], src: "Student Handbook, p. 12; GLVP calendar" },

{ id: "testing", t: "college", q: "Does my child have to take state tests?",
  also: ["M-STEP", "MSTEP", "SAT", "PSAT", "NWEA", "MME", "standardized testing", "opt out of testing", "opt in to testing", "WorkKeys"],
  a: `**Full-time students:** yes, in person at a GLVP location.
**Part-time students:** no. If you'd like your child to test, ask your advisor to sign them up.

Tests by grade:
- NWEA/MAP: grades K-8, in fall, winter and spring
- M-STEP: grades 3-11, in spring
- PSAT: grades 9 and 10 in spring, grade 11 in fall
- SAT, WorkKeys and M-STEP (the MME): grade 11, in spring`,
  who: ["schuck", "springer"], src: "Student Handbook, p. 10 and 11" },

{ id: "ncaa", t: "college", q: "Are GLVP courses NCAA approved?",
  also: ["NCAA eligibility", "college athlete", "play college sports"],
  a: `Some are. Turn on "NCAA approved" in the [course finder](#courses) to see them. Talk with your advisor early if your student plans to play college sports.`,
  who: ["bast"], src: "Course Catalog, p. 5" },

/* ---------- Health, support, safety ---------- */
{ id: "crisis", t: "health", q: "I'm worried about someone's safety or mental health. Where can I get help now?",
  also: ["suicide", "self-harm", "hurting myself", "depressed", "anxiety", "mental health", "counselor", "crisis", "abuse", "threat", "weapon", "I want to die", "kill myself", "unsafe at home", "gun"],
  a: `**In immediate danger, call 911.**

- **988 Suicide and Crisis Lifeline:** call or text 988 at any hour.
- **OK2SAY, Michigan's student safety tip line:** call 855-565-2729 or text 652729 at any hour.

You can also tell any GLVP staff member. The district's support page lists local counseling and mental health resources.`,
  links: [["OK2SAY", "ok2say"], ["Mental health resources", "support"]], src: "Michigan OK2SAY; Student Support and Parent Resources page" },

{ id: "bullying", t: "health", q: "How do I report bullying, harassment or discrimination?",
  also: ["bully", "harassed", "racist comments", "sexual harassment", "title ix", "discrimination", "being picked on", "hazing"],
  a: `Tell any district employee, in person or in writing. You can report anonymously, and retaliation isn't allowed. Students don't need a parent's permission to report.

- **Sexual harassment, race or other discrimination:** Lisa Anderson or Bobbi Jo Stoner
- **Disability discrimination:** Suzy Barrett

If someone is in danger, call 911. To send a safety tip at any hour, call OK2SAY at 855-565-2729 or text 652729.`,
  who: ["anderson", "stoner", "barrett"], links: [["OK2SAY", "ok2say"], ["Board policies", "policies"]], src: "Student Handbook, p. 28 to 30; Michigan OK2SAY" },

{ id: "iep-504", t: "health", q: "Can my child get special education or 504 support?",
  also: ["IEP", "504 plan", "special needs", "accommodations", "dyslexia", "speech therapy", "evaluation", "learning disability", "ADHD", "autism"],
  a: `Yes. Students with disabilities who are enrolled in GLVP can receive services, and the IEP or 504 team makes placement decisions. Full-time students with an IEP need approval from the Special Education Department before enrolling.

- **IEPs and evaluations:** Special Education Office, 269-548-3416
- **504 plans:** Suzy Barrett`,
  who: ["sped", "barrett"], src: "Student Handbook, p. 6 and 33" },

{ id: "immunizations", t: "health", q: "Do we need immunization records or a waiver?",
  also: ["vaccines", "shots", "vaccine waiver", "exemption", "immunization", "health department"],
  a: `Yes. Every student needs current immunizations or an authorized waiver from your county health department to take part in GLVP. Send questions to Tara Smith.`,
  who: ["smith"], links: [["Vaccine requirements and forms", "forms"]], src: "Student Handbook, p. 31" },

{ id: "medication", t: "health", q: "Can my child take medicine at school?",
  also: ["medication", "inhaler", "epipen", "epinephrine", "prescription", "allergy", "tylenol", "diabetes"],
  a: `When you can, give medicine at home. If a student needs it at school, a parent submits the district's written consent form each year, and medicine stays in its original container in the exact dose needed.

Students may carry an inhaler or epinephrine auto-injector with written approval from a doctor and parent, plus an emergency care plan on file.`,
  who: ["bedford"], links: [["Board policies (see 5703)", "policies"]], src: "Student Handbook, p. 32" },

{ id: "illness-rules", t: "health", q: "What are the rules about lice or contagious illness?",
  also: ["lice", "nits", "bed bugs", "fever", "covid", "strep", "pink eye", "contagious", "can I bring a sick child"],
  a: `Please keep sick children home and [tell the instructor](#q-absent-application).

Staff may ask a student with a contagious illness to stay away while they can spread it. Students with live lice, nits or bed bugs return after treatment. Staff keep this private.`,
  who: ["bedford"], src: "Student Handbook, p. 33" },

{ id: "injury", t: "health", q: "What if someone gets hurt or sick at school?",
  also: ["accident", "injury", "first aid", "hurt at Bedford", "emergency card"],
  a: `Tell an instructor or the office right away. For a serious emergency, call 911.

Every student needs an emergency medical card on file with the office, signed by a parent or guardian.`,
  who: ["bedford"], src: "Student Handbook, p. 31" },

{ id: "homebound", t: "health", q: "What if my child can't do school because of a medical condition?",
  also: ["homebound instruction", "surgery", "long illness", "hospital", "medical leave"],
  a: `The district can arrange individual instruction for a student who is hospitalized or confined to home for more than five days. A licensed doctor must certify the need. Call the office to start an application.`,
  who: ["office"], src: "Student Handbook, p. 32" },

{ id: "meals", t: "health", q: "Can we get free or reduced-price meals?",
  also: ["school lunch", "free lunch", "breakfast", "payschools", "lunch money"],
  a: `Gull Lake schools take part in the National School Lunch Program, and applications for free or reduced-price meals go to all students. If you didn't get one, or want to ask how meals work for GLVP students, call the Food Service Director at 269-548-3550.`,
  who: ["food"], src: "Student Handbook, p. 35" },

/* ---------- Rules ---------- */
{ id: "integrity", t: "rules", q: "What counts as cheating or plagiarism?",
  also: ["academic integrity", "cheating", "plagiarism", "copying", "copied from the internet", "looking up answers", "academic honesty"],
  a: `Students must turn in their own work. These are violations:

- Getting answers from someone else, an answer key or a web search
- Copying and pasting, or lightly rewording, without citing the source
- Turning in another student's work
- Using AI tools in ways the assignment doesn't allow

Not sure? Ask the teacher before turning it in.`,
  src: "Student Handbook, p. 15" },

{ id: "ai-use", t: "rules", q: "Can my child use ChatGPT or other AI for schoolwork?",
  also: ["artificial intelligence", "chatgpt", "AI tools", "using AI", "gemini", "claude", "grammarly"],
  a: `Ask the teacher first. The handbook treats inappropriate use of AI tools as cheating, and each course syllabus may have its own rules.`,
  src: "Student Handbook, p. 15" },

{ id: "integrity-steps", t: "rules", q: "What happens if a student is caught cheating?",
  also: ["consequences for plagiarism", "first offense cheating", "zero on assignment", "appeal cheating", "accused of cheating"],
  a: `Within one school year:

- **First time:** the teacher talks with the student and parent. The teacher may allow a redo.
- **Second time:** a zero, with no redo.
- **Third time:** a parent meeting, and possible removal from the course or GLVP. Later exams are taken in the GLVP Lab.

Serious cases can move faster. You can appeal a removal in writing to the Principal within 10 days of the parent meeting.`,
  who: ["ferency", "jaros"], src: "Student Handbook, p. 15 and 16" },

{ id: "discipline", t: "rules", q: "What are the rules for behavior at in-person activities?",
  also: ["code of conduct", "suspension", "expelled", "vaping", "dress code", "weapons", "fighting", "discipline", "drugs", "school rules"],
  a: `Gull Lake's code of conduct applies at every GLVP location and activity. Be safe, respectful, on time and careful with property. Drugs, alcohol, tobacco, vapes, weapons, fighting, threats and harassment aren't allowed.

The handbook lists consequences and each student's right to due process, beginning on page 20.`,
  who: ["ferency"], links: [["Student Handbook", "handbook"]], src: "Student Handbook, p. 20 to 28, 37 and 38" },

{ id: "phones", t: "rules", q: "Can students use phones at school?",
  also: ["cell phone", "phone policy", "ipod", "electronics", "texting in class", "games"],
  a: `Personal phones and electronics stay put away during instruction. Students may use them between sessions and at lunch. The school isn't responsible for lost or damaged devices.`,
  src: "Student Handbook, p. 26" },

/* ---------- Records ---------- */
{ id: "transcripts", t: "records", q: "How do I request a transcript?",
  also: ["order transcript", "send transcript to college", "parchment", "official transcript", "school records for college"],
  a: `Order transcripts online through [Parchment](link:parchment). It sends them to colleges or scholarship programs, and you can order your own copy. You'll get an email when it's delivered.`,
  links: [["Parchment", "parchment"], ["Parchment guide and forms", "forms"]], src: "Forms and Transcripts page" },

{ id: "forms", t: "records", q: "Where do I find GLVP forms?",
  also: ["form list", "agreement form", "release form", "FERPA form", "exit form", "download form", "partnership agreement"],
  a: `- **Parent Menu:** exit form, device request, registration and field trips
- **Forms and Transcripts page:** enrollment, vaccine information, FERPA consent, student release and college tuition forms`,
  links: [["Parent Menu", "parentMenu"], ["Forms and Transcripts", "forms"]], src: "Parent Menu; Forms and Transcripts page" },

{ id: "handbook", t: "records", q: "Where is the student handbook?",
  also: ["rules book", "handbook pdf", "policies", "board policy", "school policy"],
  a: `The 2026-27 Student Handbook is on the [GLVP website](link:handbook) and in the Parent Menu. Board policies are on the [district site](link:policies).

If an answer here ever differs from the handbook, follow the handbook.`,
  links: [["Student Handbook", "handbook"], ["Board policies", "policies"]], src: "Student Handbook; Parent Menu" },

{ id: "see-records", t: "records", q: "How do I see or correct my child's school records?",
  also: ["education records", "review records", "FERPA rights", "copy of records", "fix a mistake in records", "request file"],
  a: `Write to the building office and say which records you want to see. Staff will gather them and set up a time to answer questions. You can also ask for corrections or copies. Copies may have a fee.`,
  who: ["office", "bedford"], links: [["FERPA consent and other forms", "forms"]], src: "Student Handbook, p. 34" },

{ id: "privacy", t: "records", q: "Who can see my child's information?",
  also: ["student privacy", "FERPA", "directory information", "opt out", "photo permission", "share my child's name", "pictures of my child"],
  a: `Student records are confidential under FERPA, a federal law. In most cases they're released only with written consent.

"Directory information," such as a student's name, photo or honors, can be shared unless you opt out. The district sends the Directory Information Opt-Out form within the first 30 days of the school year.`,
  who: ["office"], links: [["Forms and Transcripts", "forms"]], src: "Student Handbook, p. 33 and 34" }
];
