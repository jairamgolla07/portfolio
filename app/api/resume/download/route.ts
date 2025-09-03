import { NextResponse } from "next/server"

export async function GET() {
  // In a real application, you would generate or serve an actual PDF file
  // For now, we'll return a simple text response
  const resumeContent = `
GOLLA JAI RAM
Cell: +91 (7013555630) | Gmail: jairamgolla03@gmail.com | Place: Hyderabad, India
LinkedIn: linkedin.com/in/jairamgolla | GitHub: github.com/jairamgolla07

CAREER OBJECTIVE:
Seeking a responsible position in a reputed organization to apply my technical and interpersonal skills effectively.
Aiming to contribute to organizational growth while gaining valuable experience and enhancing my capabilities.
Focused on building a stable and progressive career through meaningful contributions.

EDUCATION
Malla Reddy University, Hyderabad (2022-2026)
Bachelor of Technology in AI&ML - CGPA: 9.16
Pursuing 4th year, 1st Semester

Resonance Junior College, Khammam (2020-2022)
Board of Intermediate - CGPA: 9.3

SVM Central Public School, Khammam (2019-2020)
Board of Secondary Education - MARKS: 326

TECHNICAL SKILLS
Programming Languages: Python & Java
Frameworks: Django, Flask
Databases: MySQL, MongoDB
Tools & Libraries: Scikit-Learn, Numpy
Web Technologies: HTML, CSS, JavaScript

STRENGTHS
• Good Communication Skills
• Leadership Traits
• Time Bound
• Logical Thinking
• Positive Attitude

PROJECTS
Student Management System (June-July, 2025)
Built a Student Management System using Python, Django, TKinter, and SQL to handle student registration, course assignment, and record management.

Car Price Prediction (May-June, 2024)
Developed a Car Price Prediction System using machine learning models to estimate the market value of vehicles.

CERTIFICATIONS
• Certified in Python Web Development - ICT Academy (Infosys Foundation Initiative)
• Certified in Data Analytics Job Simulation - Deloitte
• Certified in Programming in Java by NPTEL

RESPONSIBILITIES
• Contributed as a Expert Committee Member for Youth Diplomatic Club at the university
• Held the position of Technical Student Coordinator for Neurosplash at the University
`

  return new NextResponse(resumeContent, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Golla_Jai_Ram_Resume.pdf"',
    },
  })
}
