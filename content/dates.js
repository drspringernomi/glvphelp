/* DATES
   Shown on the Dates page, on the front page under "Coming up", and in search. Past dates drop off on their own.
   date:  "YYYY-MM-DD". Add end: for a range.
   title: what it is
   when:  time and place, if there is one
   note:  anything else families should know
   ask:   id of the answer to open (from faq.js)
   words: extra words people might search for
   Checked against the GLVP calendar (Virtual Partnership Web Calendar) on December 28, 2026.
   When the calendar, the handbook and the GLVP website disagree on a date, use the website's date.
   Leave Zoom links and passcodes out. Families can open those from the calendar itself. */
window.GLVP = window.GLVP || {};
GLVP.dates = [
  { date: "2027-01-04", title: "Courses resume after winter break", ask: "breaks", words: "classes school start again back" },
  { date: "2027-01-05", end: "2027-01-06", title: "Course orientations", when: "eDynamic: Jan 5, 11:00 am. Lincoln electives: Jan 5, 12:00 pm. Michigan Virtual electives: Jan 6, 1:00 pm.", note: "Each lasts 30 minutes. Open the GLVP calendar for details.", ask: "orientation", words: "orientation edynamic lincoln michigan virtual mv training" },
  { date: "2027-01-07", title: "First-year family check-in", when: "11:00 am or 7:00 pm, on Zoom", note: "Bring your second-semester questions. The Zoom link is on the GLVP calendar.", ask: "orientation", words: "new family mid-year meeting zoom" },
  { date: "2027-01-15", title: "Second-semester schedules must be verified", note: "Also the last day to enroll for second semester.", ask: "verify-schedule", words: "verify verification deadline enroll" },
  { date: "2027-01-18", end: "2027-01-22", title: "First-semester exams", ask: "final-exams", words: "finals final end of semester" },
  { date: "2027-01-25", title: "Second semester and applications begin", note: "Community partners may start on a different day.", ask: "semester-dates", words: "start first day bedford classes 2nd semester" },
  { date: "2027-02-01", title: "Commencement requests due", note: "Send a written request to the Superintendent.", ask: "commencement", words: "graduation walk ceremony senior" },
  { date: "2027-02-05", title: "Last day to change second-semester courses", note: "After this, your mentor and advisor must approve.", ask: "change-course", words: "drop add switch withdraw deadline" },
  { date: "2027-02-10", title: "Count Day", note: "Finish an assignment in every virtual course, then tell your mentor.", ask: "count-day-what" },
  { date: "2027-03-19", title: "March Mingle at Bedford", when: "Bedford Building. Time to be announced.", ask: "community", words: "event party meet families social" },
  { date: "2027-03-26", end: "2027-04-04", title: "Spring break", note: "No applications March 29 to April 2.", ask: "breaks", words: "vacation holiday no school" },
  { date: "2027-04-26", end: "2027-04-30", title: "Last week of second-semester applications", note: "Community partners may end on a different day.", ask: "application-dates", words: "end bedford classes 2nd semester" },
  { date: "2027-05-10", title: "GLVP recitals", when: "6:15 pm and 7:00 pm, Gull Lake Center for the Fine Arts", ask: "recital", words: "music concert performance piano" },
  { date: "2027-06-03", title: "Graduation ceremony", when: "7:00 pm, Miller Auditorium. Doors open at 6:00 pm.", note: "No tickets needed. Graduates wear a cap and gown.", ask: "commencement", words: "commencement senior diploma grad bash" },
  { date: "2027-06-07", end: "2027-06-10", title: "Final exams", ask: "final-exams", words: "finals exam end of year second semester" },
  { date: "2027-06-10", title: "Last day of school", note: "All work is due.", ask: "semester-dates", words: "end of year summer school out" },
  { date: "2027-08-01", title: "Early College applications due", ask: "early-college-apply", words: "deadline sophomore" }
];
