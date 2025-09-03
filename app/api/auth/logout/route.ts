import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST() {
  try {
    const cookieStore = await cookies()
    
    // Clear the session cookie
    cookieStore.set("admin-session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    })

    return NextResponse.json({ 
      success: true,
      message: "Logged out successfully" 
    })
  } catch (error) {
    console.error("Logout error:", error)
    return NextResponse.json({ 
      success: false,
      error: "Server error" 
    }, { status: 500 })
  }
}
