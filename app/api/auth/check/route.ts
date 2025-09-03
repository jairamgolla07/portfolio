import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const session = cookieStore.get("admin-session")

    if (!session || session.value !== "authenticated") {
      return NextResponse.json({ 
        authenticated: false,
        error: "Unauthorized" 
      }, { status: 401 })
    }

    return NextResponse.json({ 
      authenticated: true,
      success: true 
    })
  } catch (error) {
    console.error("Auth check error:", error)
    return NextResponse.json({ 
      authenticated: false,
      error: "Server error" 
    }, { status: 500 })
  }
}
