import { Temporal } from "@js-temporal/polyfill";
import { isStudent } from "./models/student.model.js";
import type { Student } from "./models/student.model.js";

const student: Student = {
  id: "STU-001",
  name: "Hana Tadesse",
  enrollmentDate: Temporal.Now.instant(),
};


console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

function processStudent(raw: unknown) {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
    console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
  } else {
    console.error("Invalid student data received");
  }
}

processStudent({
  id: "STU-001",
  name: "Hana",
  gpa: 3.7,
});

processStudent(42);

import { parseStudent } from "./models/student.model.js";

console.log(parseStudent({ id: "STU-001", name: "Hana" }));
// Prints a valid Student object


import { AssessmentItem, calculateGrade } from "./models/assessment.model.js";

const quiz: AssessmentItem = {
  id: "QUIZ-001",
  kind: "quiz",
  title: "SQL Basics",
  correctAnswers: 8,
  totalQuestions: 10,
};

const lab: AssessmentItem = {
  id: "LAB-001",
  kind: "lab",
  title: "REST API Project",
  functionalityScore: 85,
  codeQualityScore: 90,
};

console.log(`Quiz grade: ${calculateGrade(quiz)}%`);  // Should print 80%
console.log(`Lab grade: ${calculateGrade(lab)}%`);    // Should print 87%


import { EnrollmentStatus, describeEnrollment } from "./models/enrollment.model.js";

const pending: EnrollmentStatus = {
  status: "PENDING",
  requestedAt: Temporal.Now.instant(),
  studentId: "STU-001",
  courseId: "CRS-101",
};
console.log(describeEnrollment(pending));

import { CourseStatus, describeCourse } from "./models/course.model.js";

const webDev: CourseStatus = {
status: "ACTIVE",
enrolledCount: 28,
startDate: Temporal.PlainDate.from("2026-09-01"),
};
console.log(describeCourse(webDev));

// In index.ts, import and test your renderResponse with two different data types:
import { ApiResponse, renderResponse } from "./models/api-response.model.js";
import type { Student as ImportedStudent } from "./models/student.model.js";
import type { Course } from "./models/course.model.js";

const studentRes: ApiResponse<ImportedStudent> = {
status: "success",
data: {
id: "STU-001",
name: "Dawit Bekele",
enrollmentDate: Temporal.Now.instant(),
gpa: 3.4,
},
fetchedAt: Temporal.Now.instant(),
};
console.log(
renderResponse(studentRes, (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`),
);

// Now test with a different data type
const courseListRes: ApiResponse<Course[]> = {
status: "success",
data: [
  {
id: "CRS-101",
title: "Web Development Fundamentals",
capacity: 30,
startDate: Temporal.PlainDate.from("2026-09-01"),
},
],
fetchedAt: Temporal.Now.instant(),
};
console.log(
renderResponse(courseListRes, (courses) =>
courses.map((c) => c.title).join(", "),
),
);