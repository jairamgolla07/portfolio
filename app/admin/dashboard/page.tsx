"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Trash2, Save, LogOut, GraduationCap, Trophy, Award, Code, Mail, Loader2, Home } from 'lucide-react'
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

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

export default function AdminDashboard() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")
  const router = useRouter()

  useEffect(() => {
    checkAuthAndFetchData()
  }, [])

  const checkAuthAndFetchData = async () => {
    try {
      // Check authentication first
      const authResponse = await fetch("/api/auth/check")
      if (!authResponse.ok) {
        router.replace("/admin/login")
        return
      }

      // If authenticated, fetch portfolio data
      await fetchPortfolioData()
    } catch (error) {
      console.error("Auth check failed:", error)
      router.replace("/admin/login")
    }
  }

  const fetchPortfolioData = async () => {
    try {
      const response = await fetch("/api/portfolio")
      if (response.ok) {
        const data = await response.json()
        setPortfolioData(data)
      } else {
        console.error("Failed to fetch portfolio data")
      }
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const saveData = async () => {
    setSaving(true)
    setSaveMessage("")
    
    try {
      const response = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(portfolioData),
      })
      
      const result = await response.json()
      
      if (response.ok && result.success) {
        setSaveMessage("✅ Changes saved successfully! Updates are now live on your portfolio.")
        setTimeout(() => setSaveMessage(""), 5000)
      } else {
        setSaveMessage("❌ Error saving changes. Please try again.")
        setTimeout(() => setSaveMessage(""), 5000)
      }
    } catch (error) {
      console.error("Save error:", error)
      setSaveMessage("❌ Network error. Please check your connection.")
      setTimeout(() => setSaveMessage(""), 5000)
    } finally {
      setSaving(false)
    }
  }

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      router.replace("/admin/login")
    } catch (error) {
      console.error("Logout error:", error)
      router.replace("/admin/login")
    }
  }

  const addProject = () => {
    if (!portfolioData) return
    const newProject = {
      title: "",
      duration: "",
      description: "",
      technologies: [],
    }
    setPortfolioData({
      ...portfolioData,
      projects: [...portfolioData.projects, newProject],
    })
  }

  const removeProject = (index: number) => {
    if (!portfolioData) return
    const newProjects = portfolioData.projects.filter((_, i) => i !== index)
    setPortfolioData({ ...portfolioData, projects: newProjects })
  }

  const addEducation = () => {
    if (!portfolioData) return
    const newEducation = {
      institution: "",
      degree: "",
      duration: "",
      grade: "",
      description: "",
    }
    setPortfolioData({
      ...portfolioData,
      education: [...portfolioData.education, newEducation],
    })
  }

  const removeEducation = (index: number) => {
    if (!portfolioData) return
    const newEducation = portfolioData.education.filter((_, i) => i !== index)
    setPortfolioData({ ...portfolioData, education: newEducation })
  }

  const addCertification = () => {
    if (!portfolioData) return
    const newCertification = {
      title: "",
      organization: "",
      date: "",
      certificateId: "",
      description: "",
    }
    setPortfolioData({
      ...portfolioData,
      certifications: [...portfolioData.certifications, newCertification],
    })
  }

  const removeCertification = (index: number) => {
    if (!portfolioData) return
    const newCertifications = portfolioData.certifications.filter((_, i) => i !== index)
    setPortfolioData({ ...portfolioData, certifications: newCertifications })
  }

  const addAchievement = () => {
    if (!portfolioData) return
    const newAchievement = {
      title: "",
      organization: "",
      duration: "",
      description: "",
    }
    setPortfolioData({
      ...portfolioData,
      achievements: [...portfolioData.achievements, newAchievement],
    })
  }

  const removeAchievement = (index: number) => {
    if (!portfolioData) return
    const newAchievements = portfolioData.achievements.filter((_, i) => i !== index)
    setPortfolioData({ ...portfolioData, achievements: newAchievements })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="flex items-center space-x-2 text-white">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="text-lg">Loading dashboard...</span>
        </div>
      </div>
    )
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xl mb-4">Error loading portfolio data</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Portfolio Dashboard</h1>
            <p className="text-gray-400">Manage your portfolio content and settings</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={() => window.open("/", "_blank")} 
              variant="outline"
              className="bg-purple-600 hover:bg-purple-700 border-purple-500"
            >
              <Home className="h-4 w-4 mr-2" />
              View Portfolio
            </Button>
            <Button 
              onClick={() => router.push("/admin/contacts")} 
              variant="outline"
              className="bg-blue-600 hover:bg-blue-700 border-blue-500"
            >
              <Mail className="h-4 w-4 mr-2" />
              Messages
            </Button>
            <Button 
              onClick={saveData} 
              disabled={saving} 
              className="bg-green-600 hover:bg-green-700"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
            <Button onClick={logout} variant="outline">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </motion.div>

        {saveMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className={`p-4 rounded-lg ${
              saveMessage.includes('✅') 
                ? 'bg-green-500/20 border border-green-500/50 text-green-300' 
                : 'bg-red-500/20 border border-red-500/50 text-red-300'
            }`}>
              {saveMessage}
            </div>
          </motion.div>
        )}

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white/10">
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white">Full Name</Label>
                    <Input
                      value={portfolioData.name}
                      onChange={(e) => setPortfolioData({ ...portfolioData, name: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <Label className="text-white">Professional Title</Label>
                    <Input
                      value={portfolioData.title}
                      onChange={(e) => setPortfolioData({ ...portfolioData, title: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="e.g., AI&ML Student & Python Developer"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-white">Career Objective</Label>
                  <Textarea
                    value={portfolioData.objective}
                    onChange={(e) => setPortfolioData({ ...portfolioData, objective: e.target.value })}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Your career objective or goal"
                    rows={3}
                  />
                </div>
                <div>
                  <Label className="text-white">About Me Description</Label>
                  <Textarea
                    value={portfolioData.description}
                    onChange={(e) => setPortfolioData({ ...portfolioData, description: e.target.value })}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Brief description about yourself"
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-white">Phone Number</Label>
                    <Input
                      value={portfolioData.phone}
                      onChange={(e) => setPortfolioData({ ...portfolioData, phone: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="+91 1234567890"
                    />
                  </div>
                  <div>
                    <Label className="text-white">Email Address</Label>
                    <Input
                      value={portfolioData.email}
                      onChange={(e) => setPortfolioData({ ...portfolioData, email: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <Label className="text-white">Location</Label>
                    <Input
                      value={portfolioData.location}
                      onChange={(e) => setPortfolioData({ ...portfolioData, location: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="City, Country"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white">LinkedIn Profile</Label>
                    <Input
                      value={portfolioData.linkedin}
                      onChange={(e) => setPortfolioData({ ...portfolioData, linkedin: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="linkedin.com/in/yourprofile"
                    />
                  </div>
                  <div>
                    <Label className="text-white">GitHub Profile</Label>
                    <Input
                      value={portfolioData.github}
                      onChange={(e) => setPortfolioData({ ...portfolioData, github: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      placeholder="github.com/yourusername"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex justify-between items-center">
                  <span className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Education
                  </span>
                  <Button onClick={addEducation} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Education
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {portfolioData.education.map((edu, index) => (
                  <div key={index} className="border border-white/20 rounded-lg p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-white font-medium">Education {index + 1}</h4>
                      <Button onClick={() => removeEducation(index)} variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Institution</Label>
                        <Input
                          value={edu.institution}
                          onChange={(e) => {
                            const newEducation = [...portfolioData.education]
                            newEducation[index].institution = e.target.value
                            setPortfolioData({ ...portfolioData, education: newEducation })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="University/College name"
                        />
                      </div>
                      <div>
                        <Label className="text-white">Duration</Label>
                        <Input
                          value={edu.duration}
                          onChange={(e) => {
                            const newEducation = [...portfolioData.education]
                            newEducation[index].duration = e.target.value
                            setPortfolioData({ ...portfolioData, education: newEducation })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="2020 - 2024"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-white">Degree</Label>
                      <Input
                        value={edu.degree}
                        onChange={(e) => {
                          const newEducation = [...portfolioData.education]
                          newEducation[index].degree = e.target.value
                          setPortfolioData({ ...portfolioData, education: newEducation })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Bachelor of Technology in AI&ML"
                      />
                    </div>
                    <div>
                      <Label className="text-white">Grade/CGPA</Label>
                      <Input
                        value={edu.grade}
                        onChange={(e) => {
                          const newEducation = [...portfolioData.education]
                          newEducation[index].grade = e.target.value
                          setPortfolioData({ ...portfolioData, education: newEducation })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="CGPA: 9.16/10"
                      />
                    </div>
                    <div>
                      <Label className="text-white">Description (Optional)</Label>
                      <Textarea
                        value={edu.description || ""}
                        onChange={(e) => {
                          const newEducation = [...portfolioData.education]
                          newEducation[index].description = e.target.value
                          setPortfolioData({ ...portfolioData, education: newEducation })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Additional details about your education"
                        rows={2}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex justify-between items-center">
                  <span className="flex items-center">
                    <Code className="h-5 w-5 mr-2" />
                    Projects
                  </span>
                  <Button onClick={addProject} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Project
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {portfolioData.projects.map((project, index) => (
                  <div key={index} className="border border-white/20 rounded-lg p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-white font-medium">Project {index + 1}</h4>
                      <Button onClick={() => removeProject(index)} variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Project Title</Label>
                        <Input
                          value={project.title}
                          onChange={(e) => {
                            const newProjects = [...portfolioData.projects]
                            newProjects[index].title = e.target.value
                            setPortfolioData({ ...portfolioData, projects: newProjects })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="Project name"
                        />
                      </div>
                      <div>
                        <Label className="text-white">Duration</Label>
                        <Input
                          value={project.duration}
                          onChange={(e) => {
                            const newProjects = [...portfolioData.projects]
                            newProjects[index].duration = e.target.value
                            setPortfolioData({ ...portfolioData, projects: newProjects })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="June-July 2024"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-white">Project Description</Label>
                      <Textarea
                        value={project.description}
                        onChange={(e) => {
                          const newProjects = [...portfolioData.projects]
                          newProjects[index].description = e.target.value
                          setPortfolioData({ ...portfolioData, projects: newProjects })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Describe your project, its features, and impact"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label className="text-white">Technologies Used (comma separated)</Label>
                      <Input
                        value={project.technologies?.join(", ") || ""}
                        onChange={(e) => {
                          const newProjects = [...portfolioData.projects]
                          newProjects[index].technologies = e.target.value.split(",").map((tech) => tech.trim()).filter(tech => tech)
                          setPortfolioData({ ...portfolioData, projects: newProjects })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Python, Django, MySQL, React"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certifications">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex justify-between items-center">
                  <span className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Certifications
                  </span>
                  <Button onClick={addCertification} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Certification
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {portfolioData.certifications.map((cert, index) => (
                  <div key={index} className="border border-white/20 rounded-lg p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-white font-medium">Certification {index + 1}</h4>
                      <Button onClick={() => removeCertification(index)} variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Certification Title</Label>
                        <Input
                          value={cert.title}
                          onChange={(e) => {
                            const newCertifications = [...portfolioData.certifications]
                            newCertifications[index].title = e.target.value
                            setPortfolioData({ ...portfolioData, certifications: newCertifications })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="Certification name"
                        />
                      </div>
                      <div>
                        <Label className="text-white">Issuing Organization</Label>
                        <Input
                          value={cert.organization}
                          onChange={(e) => {
                            const newCertifications = [...portfolioData.certifications]
                            newCertifications[index].organization = e.target.value
                            setPortfolioData({ ...portfolioData, certifications: newCertifications })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="Organization name"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Date Issued</Label>
                        <Input
                          value={cert.date}
                          onChange={(e) => {
                            const newCertifications = [...portfolioData.certifications]
                            newCertifications[index].date = e.target.value
                            setPortfolioData({ ...portfolioData, certifications: newCertifications })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="2024"
                        />
                      </div>
                      <div>
                        <Label className="text-white">Certificate ID (Optional)</Label>
                        <Input
                          value={cert.certificateId || ""}
                          onChange={(e) => {
                            const newCertifications = [...portfolioData.certifications]
                            newCertifications[index].certificateId = e.target.value
                            setPortfolioData({ ...portfolioData, certifications: newCertifications })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="Certificate ID"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-white">Description (Optional)</Label>
                      <Textarea
                        value={cert.description || ""}
                        onChange={(e) => {
                          const newCertifications = [...portfolioData.certifications]
                          newCertifications[index].description = e.target.value
                          setPortfolioData({ ...portfolioData, certifications: newCertifications })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Brief description of the certification"
                        rows={2}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex justify-between items-center">
                  <span className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    Leadership & Achievements
                  </span>
                  <Button onClick={addAchievement} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Achievement
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {portfolioData.achievements.map((achievement, index) => (
                  <div key={index} className="border border-white/20 rounded-lg p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-white font-medium">Achievement {index + 1}</h4>
                      <Button onClick={() => removeAchievement(index)} variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white">Achievement Title</Label>
                        <Input
                          value={achievement.title}
                          onChange={(e) => {
                            const newAchievements = [...portfolioData.achievements]
                            newAchievements[index].title = e.target.value
                            setPortfolioData({ ...portfolioData, achievements: newAchievements })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="Achievement or role title"
                        />
                      </div>
                      <div>
                        <Label className="text-white">Duration</Label>
                        <Input
                          value={achievement.duration}
                          onChange={(e) => {
                            const newAchievements = [...portfolioData.achievements]
                            newAchievements[index].duration = e.target.value
                            setPortfolioData({ ...portfolioData, achievements: newAchievements })
                          }}
                          className="bg-white/10 border-white/20 text-white"
                          placeholder="2024 or Sep 2024 - Present"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-white">Organization</Label>
                      <Input
                        value={achievement.organization}
                        onChange={(e) => {
                          const newAchievements = [...portfolioData.achievements]
                          newAchievements[index].organization = e.target.value
                          setPortfolioData({ ...portfolioData, achievements: newAchievements })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Organization or institution name"
                      />
                    </div>
                    <div>
                      <Label className="text-white">Description</Label>
                      <Textarea
                        value={achievement.description}
                        onChange={(e) => {
                          const newAchievements = [...portfolioData.achievements]
                          newAchievements[index].description = e.target.value
                          setPortfolioData({ ...portfolioData, achievements: newAchievements })
                        }}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Describe your role, responsibilities, and impact"
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Skills & Technologies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-white">Programming Languages (comma separated)</Label>
                  <Input
                    value={portfolioData.skills.programming.join(", ")}
                    onChange={(e) => {
                      const newSkills = { ...portfolioData.skills }
                      newSkills.programming = e.target.value.split(",").map((skill) => skill.trim()).filter(skill => skill)
                      setPortfolioData({ ...portfolioData, skills: newSkills })
                    }}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Python, Java, JavaScript, C++"
                  />
                </div>
                <div>
                  <Label className="text-white">Frameworks & Libraries (comma separated)</Label>
                  <Input
                    value={portfolioData.skills.frameworks.join(", ")}
                    onChange={(e) => {
                      const newSkills = { ...portfolioData.skills }
                      newSkills.frameworks = e.target.value.split(",").map((skill) => skill.trim()).filter(skill => skill)
                      setPortfolioData({ ...portfolioData, skills: newSkills })
                    }}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Django, Flask, React, Node.js"
                  />
                </div>
                <div>
                  <Label className="text-white">Databases (comma separated)</Label>
                  <Input
                    value={portfolioData.skills.databases.join(", ")}
                    onChange={(e) => {
                      const newSkills = { ...portfolioData.skills }
                      newSkills.databases = e.target.value.split(",").map((skill) => skill.trim()).filter(skill => skill)
                      setPortfolioData({ ...portfolioData, skills: newSkills })
                    }}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="MySQL, MongoDB, PostgreSQL"
                  />
                </div>
                <div>
                  <Label className="text-white">Tools & Technologies (comma separated)</Label>
                  <Input
                    value={portfolioData.skills.tools.join(", ")}
                    onChange={(e) => {
                      const newSkills = { ...portfolioData.skills }
                      newSkills.tools = e.target.value.split(",").map((skill) => skill.trim()).filter(skill => skill)
                      setPortfolioData({ ...portfolioData, skills: newSkills })
                    }}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Git, Docker, AWS, Scikit-Learn"
                  />
                </div>
                <div>
                  <Label className="text-white">Web Technologies (comma separated)</Label>
                  <Input
                    value={portfolioData.skills.web.join(", ")}
                    onChange={(e) => {
                      const newSkills = { ...portfolioData.skills }
                      newSkills.web = e.target.value.split(",").map((skill) => skill.trim()).filter(skill => skill)
                      setPortfolioData({ ...portfolioData, skills: newSkills })
                    }}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="HTML, CSS, JavaScript, Bootstrap"
                  />
                </div>
                <div>
                  <Label className="text-white">Core Strengths (comma separated)</Label>
                  <Input
                    value={portfolioData.strengths.join(", ")}
                    onChange={(e) => {
                      setPortfolioData({
                        ...portfolioData,
                        strengths: e.target.value.split(",").map((strength) => strength.trim()).filter(strength => strength),
                      })
                    }}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Leadership, Communication, Problem Solving"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
