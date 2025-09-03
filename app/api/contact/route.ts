import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const contact = {
      ...data,
      created_at: new Date().toISOString(),
    }

    // Save to Supabase
    const { data: insertedData, error } = await supabase.from("contacts").insert([contact]).select().single()

    if (error) {
      console.error("Contact save error:", error)
      return NextResponse.json({ error: "Failed to save contact" }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: insertedData })
  } catch (error) {
    console.error("Contact error:", error)
    return NextResponse.json({ error: "Failed to save contact" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase.from("contacts").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Fetch contacts error:", error)
      return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Fetch contacts error:", error)
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 })
  }
}
