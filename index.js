"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const polyfill_1 = require("@js-temporal/polyfill");
const student_model_js_1 = require("./models/student.model.js");
const student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: polyfill_1.Temporal.Now.instant(),
};
// These lines are expected to produce compiler errors:
// student.id = "STU-999";
// console.log(student.gpa.toFixed(2));
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");
function processStudent(raw) {
    if ((0, student_model_js_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
processStudent({
    id: "STU-001",
    name: "Hana",
    gpa: 3.7,
});
processStudent(42);
const student_model_1 = require("./models/student.model");
console.log((0, student_model_1.parseStudent)({ id: "STU-001", name: "Hana" }));
// Prints a valid Student object
(0, student_model_1.parseStudent)({ id: 42, name: "Test" });
const assessment_model_1 = require("./models/assessment.model");
const quiz = {
    id: "QUIZ-001",
    kind: "quiz",
    title: "SQL Basics",
    correctAnswers: 8,
    totalQuestions: 10,
};
const lab = {
    id: "LAB-001",
    kind: "lab",
    title: "REST API Project",
    functionalityScore: 85,
    codeQualityScore: 90,
};
console.log(`Quiz grade: ${(0, assessment_model_1.calculateGrade)(quiz)}%`); // Should print 80%
console.log(`Lab grade: ${(0, assessment_model_1.calculateGrade)(lab)}%`); // Should print 87%
// This line should cause a compiler error (readonly)
//quiz.id = "QUIZ-999";  // ERROR: Cannot assign to 'id'
const enrollment_model_1 = require("./models/enrollment.model");
const pending = {
    status: "PENDING",
    requestedAt: polyfill_1.Temporal.Now.instant(),
    studentId: "STU-001",
    courseId: "CRS-101",
};
console.log((0, enrollment_model_1.describeEnrollment)(pending));
