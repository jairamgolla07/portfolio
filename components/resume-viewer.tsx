"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Download, GraduationCap, Trophy, Award, Code } from 'lucide-react'
import { motion } from "framer-motion"

interface ResumeViewerProps {
  onClose: () => void
  portfolioData: any
}

export default function ResumeViewer({ onClose, portfolioData }: ResumeViewerProps) {
  const downloadResume = () => {
    const link = document.createElement("a")
    link.href = "/api/resume/download"
    link.download = "Golla_Jai_Ram_Resume.pdf"
    link.click()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden"
      >
        <div className="flex justify-between items-center p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-white">Resume - {portfolioData.name}</h2>
          <div className="flex gap-2">
            <Button
              onClick={downloadResume}
              className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600"
            >
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4 text-white" />
            </Button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{portfolioData.name}</h1>
            <p className="text-xl text-gray-300 mb-4">{portfolioData.title}</p>
            <div className="flex flex-wrap justify-center gap-4 text-gray-400">
              <span>📧 {portfolioData.email}</span>
              <span>📱 {portfolioData.phone}</span>
              <span>📍 {portfolioData.location}</span>
            </div>
          </div>

          {/* Objective */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
            <CardHeader>
              <CardTitle className="text-white">Career Objective</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">{portfolioData.objective}</p>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <GraduationCap className="h-5 w-5 mr-2" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {portfolioData.education.map((edu: any, index: number) => (
                <div key={index} className="border-l-2 border-purple-500 pl-4">
                  <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                  <p className="text-purple-400">{edu.institution}</p>
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span>{edu.duration}</span>
                    <span>{edu.grade}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Code className="h-5 w-5 mr-2" />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h5 className="text-white font-medium">Programming Languages:</h5>
                <p className="text-gray-300">{portfolioData.skills.programming.join(", ")}</p>
              </div>
              <div>
                <h5 className="text-white font-medium">Frameworks:</h5>
                <p className="text-gray-300">{portfolioData.skills.frameworks.join(", ")}</p>
              </div>
              <div>
                <h5 className="text-white font-medium">Databases:</h5>
                <p className="text-gray-300">{portfolioData.skills.databases.join(", ")}</p>
              </div>
              <div>
                <h5 className="text-white font-medium">Tools & Libraries:</h5>
                <p className="text-gray-300">{portfolioData.skills.tools.join(", ")}</p>
              </div>
            </CardContent>
          </Card>

          {/* Projects */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Code className="h-5 w-5 mr-2" />
                Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {portfolioData.projects.map((project: any, index: number) => (
                <div key={index} className="border-l-2 border-blue-500 pl-4">
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                    <span className="text-gray-400 text-sm">{project.duration}</span>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">{project.description}</p>
                  {project.technologies && (
                    <p className="text-blue-400 text-sm mt-1">
                      Technologies: {project.technologies.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {portfolioData.certifications.map((cert: any, index: number) => (
                <div key={index}>
                  <h5 className="text-white font-medium">{cert.title}</h5>
                  <p className="text-green-400 text-sm">{cert.organization} - {cert.date}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Trophy className="h-5 w-5 mr-2" />
                Leadership & Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {portfolioData.achievements.map((achievement: any, index: number) => (
                <div key={index}>
                  <h5 className="text-white font-medium">{achievement.title}</h5>
                  <p className="text-yellow-400 text-sm">{achievement.organization} - {achievement.duration}</p>
                  <p className="text-gray-300 text-sm">{achievement.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </motion.div>
  )
}
