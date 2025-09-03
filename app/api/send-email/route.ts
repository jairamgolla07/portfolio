import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

// Email sending function (using a simple email service)
async function sendEmailNotification(contactData: any) {
  // In production, you would use services like:
  // - SendGrid
  // - Nodemailer with SMTP
  // - AWS SES
  // - Resend
  
  // For demo purposes, we'll simulate email sending
  console.log("📧 Email notification sent to jairamgolla03@gmail.com")
  console.log("Contact Details:", {
    name: contactData.name,
    email: contactData.email,
    subject: contactData.subject,
    message: contactData.message,
    timestamp: new Date().toLocaleString()
  })
  
  // Simulate email content that would be sent
  const emailContent = `
    🔔 New Contact Form Submission
    
    From: ${contactData.name} (${contactData.email})
    Subject: ${contactData.subject}
    
    Message:
    ${contactData.message}
    
    Submitted: ${new Date().toLocaleString()}
    
    ---
    This is an automated notification from your portfolio website.
  `
  
  console.log("Email Content Preview:", emailContent)
  
  // Return success for demo
  return { success: true }
}

export async function POST(request: NextRequest) {
  try {
    const contactData = await request.json()
    
    // Validate required fields
    if (!contactData.name || !contactData.email || !contactData.message) {
      return NextResponse.json({ 
        success: false,
        error: "Name, email, and message are required" 
      }, { status: 400 })
    }

    // Add timestamp
    const contactWithTimestamp = {
      ...contactData,
      status: 'new',
      created_at: new Date().toISOString(),
    }

    // Save to database first
    const { data: insertedData, error: dbError } = await supabase
      .from("contacts")
      .insert([contactWithTimestamp])
      .select()
      .single()

    if (dbError) {
      console.error("Database save error:", dbError)
      return NextResponse.json({ 
        success: false,
        error: "Failed to save your message. Please try again." 
      }, { status: 500 })
    }

    // Send email notification
    try {
      await sendEmailNotification(contactData)
    } catch (emailError) {
      console.error("Email send error:", emailError)
      // Continue even if email fails - data is saved
    }

    return NextResponse.json({ 
      success: true, 
      message: "Thank you for your message! I'll get back to you soon.",
      data: insertedData 
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ 
      success: false,
      error: "Failed to process your message. Please try again." 
    }, { status: 500 })
  }
}
