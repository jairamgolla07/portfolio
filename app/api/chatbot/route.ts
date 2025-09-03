import { type NextRequest, NextResponse } from "next/server"

const responses: { [key: string]: string } = {
  skills:
    "Jai Ram is skilled in Python, Java, Django, Flask, MySQL, MongoDB, Scikit-Learn, and web technologies like HTML, CSS, and JavaScript. He's currently pursuing B.Tech in AI&ML with a CGPA of 9.16.",
  projects:
    "His notable projects include a Student Management System built with Python, Django, and SQL, and a Car Price Prediction system using machine learning models. Both projects showcase his full-stack development and ML capabilities.",
  education:
    "He's currently in his 4th year at Malla Reddy University, Hyderabad, pursuing B.Tech in AI&ML with an impressive CGPA of 9.16. He completed his intermediate from Resonance Junior College with 9.3 CGPA.",
  experience:
    "Jai Ram has experience in Python web development, data analytics, and machine learning. He's certified in Python Web Development by ICT Academy and has completed projects in student management and price prediction systems.",
  contact:
    "You can reach Jai Ram at jairamgolla03@gmail.com or call him at +91 7013555630. He's based in Hyderabad, India. You can also find him on LinkedIn and GitHub.",
  certifications:
    "He holds certifications in Python Web Development from ICT Academy, Data Analytics Job Simulation from Deloitte, and Programming in Java by NPTEL.",
  default:
    "I can help you learn about Jai Ram's skills, projects, education, experience, or contact information. What specific area would you like to know more about?",
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    const lowerMessage = message.toLowerCase()

    let response = responses.default

    for (const [key, value] of Object.entries(responses)) {
      if (lowerMessage.includes(key) && key !== "default") {
        response = value
        break
      }
    }

    // Add some delay to simulate thinking
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({ response })
  } catch (error) {
    return NextResponse.json(
      {
        response: "Sorry, I'm having trouble understanding. Could you please rephrase your question?",
      },
      { status: 500 },
    )
  }
}
