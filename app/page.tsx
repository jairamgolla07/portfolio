"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, Download, MessageCircle, Settings, GraduationCap, Code, Trophy, Award, Layers, Database, Lightbulb } from 'lucide-react'
import Link from "next/link"
import ContactSection from "@/components/contact-form"
import Chatbot from "@/components/chatbot"
import LoadingScreen from "@/components/loading-screen"
import ResumeViewer from "@/components/resume-viewer"

interface PortfolioData {
  name: string
  title: string
  objective: string
  description: string
  phone: string
  email: string
  location: string
  linkedin: string
  github: string
  education: Array<{
    id?: string
    institution: string
    degree: string
    duration: string
    grade: string
    description?: string
  }>
  skills: {
    programming: string[]
    frameworks: string[]
    databases: string[]
    tools: string[]
    web: string[]
  }
  strengths: string[]
  projects: Array<{
    id?: string
    title: string
    duration: string
    description: string
    technologies?: string[]
  }>
  certifications: Array<{
    id?: string
    title: string
    organization: string
    date: string
    certificateId?: string
    description?: string
  }>
  achievements: Array<{
    id?: string
    title: string
    organization: string
    duration: string
    description: string
  }>
}

export default function HomePage() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [showChatbot, setShowChatbot] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showResumeViewer, setShowResumeViewer] = useState(false)

  useEffect(() => {
    fetchPortfolioData()
  }, [])

  const fetchPortfolioData = async () => {
    try {
      const response = await fetch("/api/portfolio")
      if (response.ok) {
        const data = await response.json()
        setPortfolioData(data)
      }
    } catch (error) {
      console.error("Error fetching portfolio data:", error)
      setPortfolioData(getDefaultData())
    } finally {
      // Simulate loading time for smooth transition
      setTimeout(() => setLoading(false), 0)
    }
  }

  const getDefaultData = (): PortfolioData => ({
    name: "Golla Jai Ram",
    title: "AI&ML Student & Python Developer",
    objective: "Seeking a responsible position to apply my technical and interpersonal skills effectively",
    description:
      "B.Tech AI&ML Student passionate about Python development, machine learning, and creating innovative solutions. Experienced in Django web development and data analytics.",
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
    strengths: [
      "Good Communication Skills",
      "Leadership Traits",
      "Time Bound",
      "Logical Thinking",
      "Positive Attitude",
    ],
    projects: [
      {
        title: "Student Management System",
        duration: "June-July, 2025",
        description:
          "Built a Student Management System using Python, Django, TKinter, and SQL to handle student registration, course assignment, and record management.",
        technologies: ["Python", "Django", "TKinter", "SQL"],
      },
      {
        title: "Car Price Prediction",
        duration: "May-June, 2024",
        description:
          "Developed a Car Price Prediction System using machine learning models to estimate the market value of vehicles.",
        technologies: ["Python", "Machine Learning", "Scikit-Learn"],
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
  })

  const downloadResume = () => {
    const link = document.createElement("a")
    link.href = "/api/resume/download"
    link.download = "Golla_Jai_Ram_Resume.pdf"
    link.click()
  }

  if (loading) {
    return <LoadingScreen />
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0">
          {/* Floating particles */}
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${10 + Math.random() * 20}s`,
              }}
            />
          ))}
          {/* Gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full filter blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full filter blur-3xl animate-pulse-slow animation-delay-3000"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-full filter blur-3xl animate-pulse-slow animation-delay-6000"></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
          <span className="text-xl font-bold">{portfolioData.name}</span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="hover:text-green-400 transition-colors">
            About
          </a>
          <a href="#resume" className="hover:text-green-400 transition-colors">
            Resume
          </a>
          <a href="#skills" className="hover:text-green-400 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-green-400 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-green-400 transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center space-x-4">
          <Link href="/admin/login">
            <Button 
             className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600"
            variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Admin
            </Button>
           
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 w-45 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl mx-10 lg:text-7xl font-bold mb-6">
              Hi, I'm{""}
              <span className="bg-gradient-to-r mx-10 from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {portfolioData.name}
              </span>
            </h1>

            <p className="text-xl mx-10 text-gray-300 mb-6 italic">"{portfolioData.objective}"</p>

            <p className="text-lg mx-10 text-gray-400 mb-8 leading-relaxed">{portfolioData.description}</p>

            <div className="flex flex-wrap gap-0 mb-8">
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r mx-10 from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600"
              >
                <Mail className="h-4 w-4 mr-2 " />
                Get In Touch
              </Button>
               <Button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600" >
                View Projects
              </Button>
            </div>

            <div className="flex space-x-4 mx-10">
              <a href={`https://${portfolioData.github}`} target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6 hover:text-green-400 transition-colors" />
              </a>
              <a href={`https://${portfolioData.linkedin}`} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6 hover:text-green-400 transition-colors" />
              </a>
              <a href={`mailto:${portfolioData.email}`}>
                <Mail className="h-6 w-6 hover:text-green-400 transition-colors" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="w-80 h-80 rounded-full bg-gradient-to-r from-green-400 to-blue-500 p-1">
              <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
                <img
                  src="/jairampic1.jpg?height=300&width=30"
                  alt="Golla Jai Ram"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="relative z-10 container mx-auto px-6 py-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
            I'm a dedicated 4th year B.Tech student specializing in Artificial Intelligence and Machine Learning at
            Malla Reddy University, Hyderabad. With a strong foundation in Python programming and web development using
            Django, I'm passionate about leveraging technology to solve real-world problems. My experience spans from
            building comprehensive web applications to developing machine learning models for predictive analytics.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <GraduationCap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Academic Experience</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                2+ Years
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                <Code className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Projects</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {portfolioData.projects.length}+
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">CGPA</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                9.16
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="relative z-10 container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Resume
          </h2>
          <p className="text-gray-400 mb-8 text-lg">My academic journey and professional development</p>
          <Button
            onClick={downloadResume}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 text-lg mr-4"
          >
            <Download className="h-5 w-5 mr-2" />
            Download Resume
          </Button>
          <Button
            onClick={() => setShowResumeViewer(true)}
            
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 h-11 hover:to-pink-600 text-white px-8 py-3 text-lg mr-4"
         
          >
            👁️ View Resume
          </Button>
        </motion.div>

        {/* Timeline Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white flex items-center mb-6">
              <GraduationCap className="h-6 w-6 mr-2 text-purple-400" />
              Education
            </h3>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-blue-500"></div>

              {portfolioData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative pl-12 pb-8"
                >
                  <div className="absolute left-2 w-4 h-4 bg-purple-500 rounded-full border-4 border-slate-900"></div>
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                      <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">{edu.duration}</span>
                    </div>
                    <p className="text-purple-400 font-medium mb-1">{edu.institution}</p>
                    <p className="text-gray-300 text-sm mb-2">{edu.grade}</p>
                    {edu.description && <p className="text-gray-400 text-sm">{edu.description}</p>}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Leadership & Achievements */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white flex items-center mb-6">
              <Trophy className="h-6 w-6 mr-2 text-purple-400" />
              Leadership & Achievements
            </h3>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-blue-500"></div>

              {portfolioData.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative pl-12 pb-8"
                >
                  <div className="absolute left-2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900"></div>
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white">{achievement.title}</h4>
                      <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">
                        {achievement.duration}
                      </span>
                    </div>
                    <p className="text-blue-400 font-medium mb-2">{achievement.organization}</p>
                    <p className="text-gray-400 text-sm">{achievement.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white flex items-center mb-6">
              <Award className="h-6 w-6 mr-2 text-purple-400" />
              Certifications
            </h3>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-blue-500"></div>

              {portfolioData.certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative pl-12 pb-8"
                >
                  <div className="absolute left-2 w-4 h-4 bg-green-500 rounded-full border-4 border-slate-900"></div>
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white">{cert.title}</h4>
                      <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">{cert.date}</span>
                    </div>
                    <p className="text-green-400 font-medium mb-2">{cert.organization}</p>
                    {cert.certificateId && (
                      <p className="text-gray-400 text-xs mb-1">Certificate ID: {cert.certificateId}</p>
                    )}
                    {cert.description && <p className="text-gray-400 text-sm">{cert.description}</p>}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 container mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <p className="text-gray-400 text-lg">Technical skills and tools I work with</p>
          </div>

          <div className="grid md:grid-cols-3 gap-11">
            {/* Programming Languages */}
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Programming Languages</h3>
                  <p className="text-gray-400 text-sm">Core programming expertise</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.programming.map((skill, index) => (
                  <Badge key={index} className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2">
                    {skill}
                  </Badge>
                ))}
                {portfolioData.skills.web.map((skill, index) => (
                  <Badge key={index} className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Frameworks & Libraries */}
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4">
                  <Layers className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Frameworks & Libraries</h3>
                  <p className="text-gray-400 text-sm">Development frameworks and ML tools</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.frameworks.map((skill, index) => (
                  <Badge key={index} className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-2">
                    {skill}
                  </Badge>
                ))}
                {portfolioData.skills.tools.map((skill, index) => (
                  <Badge key={index} className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-2">
                    {skill}
                  </Badge>
                ))}
                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-2">TKinter</Badge>
              </div>
            </Card>

            {/* Databases & Cloud */}
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mr-4">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Databases & Cloud</h3>
                  <p className="text-gray-400 text-sm">Data storage and cloud platforms</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {portfolioData.skills.databases.map((skill, index) => (
                  <Badge key={index} className="bg-green-500/20 text-green-300 border-green-500/30 px-4 py-2">
                    {skill}
                  </Badge>
                ))}
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30 px-4 py-2">SQL</Badge>
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30 px-4 py-2">AWS</Badge>
              </div>
            </Card>

            {/* Core Strengths */}
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mr-4">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Core Strengths</h3>
                  <p className="text-gray-400 text-sm">Personal and professional skills</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {portfolioData.strengths.map((strength, index) => (
                  <Badge key={index} className="bg-orange-500/20 text-orange-300 border-orange-500/30 px-4 py-2">
                    {strength}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="relative z-10 container mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-gray-400 text-lg">
              Academic and personal projects showcasing my technical skills in AI/ML, IoT, and Web Development
            </p>
          </div>

          {/* Project Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2">
              🤖 Deep Learning & AI
            </Badge>
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-2">🌐 IoT & Hardware</Badge>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 px-4 py-2">👁️ Computer Vision</Badge>
            <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 px-4 py-2">
              💻 Web Development
            </Badge>
            <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/30 px-4 py-2">📊 Data Science</Badge>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* WAKE WATCH */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-white">WAKE WATCH</h3>
                  <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">2024</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  A Deep Learning Approach For Drowsiness Detection system that monitors driver alertness using computer
                  vision and machine learning algorithms to prevent accidents caused by drowsy driving.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Deep Learning
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Computer Vision
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Python
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    OpenCV
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    <Code className="h-4 w-4 mr-1" />
                    Code
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* ClimaSense */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-white">ClimaSense</h3>
                  <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">2024</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  IoT-Enabled Weather Forecasting System that collects real-time environmental data using sensors and
                  provides accurate weather predictions through cloud-based analytics and machine learning.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    IoT
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Arduino
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Sensors
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Cloud Analytics
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                  >
                    <Code className="h-4 w-4 mr-1" />
                    Code
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Image Captioning & Segmentation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-white">Image Captioning & Segmentation</h3>
                  <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">2024</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Advanced computer vision project combining image segmentation and automatic caption generation using
                  deep learning models to understand and describe visual content intelligently.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Computer Vision
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Deep Learning
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    CNN
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    NLP
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600"
                  >
                    <Code className="h-4 w-4 mr-1" />
                    Code
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Student Management System */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-white">Student Management System</h3>
                  <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">June-July 2025</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Comprehensive system built with Python, Django, TKinter, and SQL for handling student registration,
                  course assignment, and record management with both web and desktop interfaces.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Python
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Django
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    TKinter
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    SQL
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                  >
                    <Code className="h-4 w-4 mr-1" />
                    Code
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Car Price Prediction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="lg:col-span-2"
            >
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-white">Car Price Prediction System</h3>
                  <span className="text-sm text-gray-400 bg-white/10 px-2 py-1 rounded">May-June 2024</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Machine learning model to estimate vehicle market value based on brand, model, year, mileage, fuel
                  type, and engine specifications to assist buyers and sellers in making informed decisions.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Python
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Scikit-Learn
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Machine Learning
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Data Analytics
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                  >
                    <Code className="h-4 w-4 mr-1" />
                   <a href="https://github.com/jairamgolla07/car-price-prediction" target="_blank">Code</a> 
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="relative z-10 bg-black/20 backdrop-blur-sm border-t  border-white/10 py-8">
        <div className="container mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-1  mx-3 md:mb-0">
              <a
                href={`https://${portfolioData.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-4 hover:text-white transition-colors"
              >
                <Github className="h-5 w-5" />
                <span>GitHub</span>
              </a>
              <a
                href={`https://${portfolioData.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span>LinkedIn</span>
              </a>
            </div>
            <p className="text-gray-400 text-sm">© 2025 Golla Jai Ram. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Chatbot */}
      <Button
        onClick={() => setShowChatbot(!showChatbot)}
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} />}
      {showResumeViewer && (
        <ResumeViewer
          onClose={() => setShowResumeViewer(false)}
          portfolioData={portfolioData}
        />
      )}
    </div>
  )
}
