import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

// Default portfolio data
const defaultPortfolioData = {
  name: "Golla Jai Ram",
  title: "AI&ML Student & Python Developer",
  objective: "Seeking a responsible position to apply my technical and interpersonal skills effectively",
  description:
    "I'm a dedicated 4th year B.Tech student specializing in Artificial Intelligence and Machine Learning at Malla Reddy University, Hyderabad. With a strong foundation in Python programming and web development using Django, I'm passionate about leveraging technology to solve real-world problems. My experience spans from building comprehensive web applications to developing machine learning models for predictive analytics.",
  phone: "+91 7013555630",
  email: "jairamgolla03@gmail.com",
  location: "Hyderabad, India",
  linkedin: "linkedin.com/in/jairamgolla",
  github: "github.com/jairamgolla07",
  education: [
    {
      institution: "Malla Reddy University, Hyderabad",
      degree: "Bachelor of Technology - Artificial Intelligence & Machine Learning",
      duration: "2022 - 2026",
      grade: "CGPA: 9.16/10",
      description:
        "Current Status: 4th Year, 1st Semester. Specializing in AI/ML with strong focus on Python programming, data analytics, and machine learning algorithms.",
    },
    {
      institution: "Resonance Junior College, Khammam",
      degree: "Intermediate (12th) - Board of Intermediate Education",
      duration: "2020 - 2022",
      grade: "CGPA: 9.3/10",
      description: "Strong foundation in Mathematics, Physics, and Chemistry.",
    },
    {
      institution: "SVM Central Public School, Khammam",
      degree: "Secondary Education (10th) - Board of Secondary Education",
      duration: "2019 - 2020",
      grade: "Marks: 326/500",
      description: "Solid academic foundation with consistent performance.",
    },
  ],
  skills: {
    programming: ["Python", "Java"],
    frameworks: ["Django", "Flask"],
    databases: ["MySQL", "MongoDB"],
    tools: ["Scikit-Learn", "Numpy"],
    web: ["HTML", "CSS", "JavaScript"],
  },
  strengths: ["Good Communication Skills", "Leadership Traits", "Time Bound", "Logical Thinking", "Positive Attitude"],
  projects: [
    {
      title: "WAKE WATCH",
      duration: "2024",
      description:
        "A Deep Learning Approach For Drowsiness Detection system that monitors driver alertness using computer vision and machine learning algorithms to prevent accidents caused by drowsy driving.",
      technologies: ["Deep Learning", "Computer Vision", "Python", "OpenCV"],
    },
    {
      title: "ClimaSense",
      duration: "2024",
      description:
        "IoT-Enabled Weather Forecasting System that collects real-time environmental data using sensors and provides accurate weather predictions through cloud-based analytics and machine learning.",
      technologies: ["IoT", "Arduino", "Sensors", "Cloud Analytics"],
    },
    {
      title: "Image Captioning & Segmentation",
      duration: "2024",
      description:
        "Advanced computer vision project combining image segmentation and automatic caption generation using deep learning models to understand and describe visual content intelligently.",
      technologies: ["Computer Vision", "Deep Learning", "CNN", "NLP"],
    },
    {
      title: "Student Management System",
      duration: "June-July, 2025",
      description:
        "Comprehensive system built with Python, Django, TKinter, and SQL for handling student registration, course assignment, and record management with both web and desktop interfaces.",
      technologies: ["Python", "Django", "TKinter", "SQL"],
    },
    {
      title: "Car Price Prediction System",
      duration: "May-June, 2024",
      description:
        "Machine learning model to estimate vehicle market value based on brand, model, year, mileage, fuel type, and engine specifications to assist buyers and sellers in making informed decisions.",
      technologies: ["Python", "Scikit-Learn", "Machine Learning", "Data Analytics"],
    },
  ],
  certifications: [
    {
      title: "AWS Academy Graduate - AWS Academy Cloud Foundations",
      organization: "Amazon Web Services",
      date: "2024",
      certificateId: "e745a3ef33723d6bdad405b9bc61d2b0",
      description: "Student ID: STU64edfb4ed37df169331796",
    },
    {
      title: "Python Web Development",
      organization: "ICT Academy (Infosys Foundation Initiative)",
      date: "2024",
      description: "Comprehensive web development training using Python and Django framework.",
    },
    {
      title: "Data Analytics Job Simulation",
      organization: "Deloitte",
      date: "2024",
      description: "Hands-on experience with real-world data analytics challenges and solutions.",
    },
    {
      title: "Programming in Java",
      organization: "NPTEL",
      date: "2023",
      description: "Comprehensive Java programming course covering OOP concepts and applications.",
    },
  ],
  achievements: [
    {
      title: "Student Member",
      organization: "CSI Chapter Hyderabad - Computer Society of India",
      duration: "Sep 2024 - Sep 2025",
      description:
        "Active member of India's premier IT professional society. Participating in technical workshops and seminars. Networking with industry professionals.",
    },
    {
      title: "National Level Hackathon Participant",
      organization: "Competitive Programming",
      duration: "2024",
      description:
        "Participated in national level coding competition. Collaborated with team members on solutions. Applied problem-solving skills under pressure.",
    },
    {
      title: "Expert Committee Member",
      organization: "Youth Diplomatic Club - Malla Reddy University",
      duration: "Current",
      description:
        "Contributing to diplomatic activities. Organizing events and workshops. Facilitating global affairs discussions.",
    },
    {
      title: "Technical Student Coordinator",
      organization: "Neurosplash Event - Malla Reddy University",
      duration: "2024",
      description:
        "Coordinated technical aspects of flagship event. Managed technical teams and logistics. Demonstrated leadership skills.",
    },
  ],
}

export async function GET() {
  try {
    // Try to get data from Supabase
    const { data, error } = await supabase
      .from("portfolio")
      .select("*")
      .order("id", { ascending: false })
      .limit(1)
      .single()

    if (error && error.code !== "PGRST116") {
      console.error("Supabase error:", error)
      // Return default data if database error
      return NextResponse.json(defaultPortfolioData)
    }

    if (!data) {
      // Initialize database with default data
      const { data: insertedData, error: insertError } = await supabase
        .from("portfolio")
        .insert([{ ...defaultPortfolioData, id: 1 }])
        .select()
        .single()

      if (insertError) {
        console.error("Insert error:", insertError)
        return NextResponse.json(defaultPortfolioData)
      }

      return NextResponse.json(insertedData)
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Database connection error:", error)
    return NextResponse.json(defaultPortfolioData)
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()

    // Validate required fields
    if (!data.name || !data.email) {
      return NextResponse.json({ 
        success: false,
        error: "Name and email are required" 
      }, { status: 400 })
    }

    // Update data in Supabase
    const { data: updatedData, error } = await supabase
      .from("portfolio")
      .upsert([{ 
        id: 1, 
        ...data,
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) {
      console.error("Update error:", error)
      return NextResponse.json({ 
        success: false,
        error: "Failed to update portfolio data" 
      }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true, 
      message: "Portfolio updated successfully",
      data: updatedData 
    })
  } catch (error) {
    console.error("Update error:", error)
    return NextResponse.json({ 
      success: false,
      error: "Failed to update portfolio data" 
    }, { status: 500 })
  }
}
