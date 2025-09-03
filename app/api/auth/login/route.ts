import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

const ADMIN_EMAIL = "jairamgolla03@gmail.com"
const ADMIN_PASSWORD = "admin123"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    console.log("Login attempt:", { email }) // Don't log password

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const cookieStore = await cookies()
      
      // Set secure session cookie
      cookieStore.set("admin-session", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      })

      return NextResponse.json({ 
        success: true, 
        message: "Login successful",
        redirectUrl: "/admin/dashboard"
      })
    } else {
      return NextResponse.json({ 
        success: false,
        error: "Invalid credentials" 
      }, { status: 401 })
    }
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ 
      success: false,
      error: "Server error" 
    }, { status: 500 })
  }
}
