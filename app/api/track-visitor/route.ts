import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // الحصول على معلومات الزائر
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || 
               request.headers.get("x-real-ip") || 
               "unknown"
    
    const userAgent = request.headers.get("user-agent") || ""
    
    // تحديد الجهاز
    const isMobile = /mobile|android|iphone|ipad|phone/i.test(userAgent)
    const device = isMobile ? "Mobile" : "Desktop"
    
    // تحديد المتصفح
    let browser = "Unknown"
    if (userAgent.includes("Firefox")) browser = "Firefox"
    else if (userAgent.includes("Chrome")) browser = "Chrome"
    else if (userAgent.includes("Safari")) browser = "Safari"
    else if (userAgent.includes("Edge")) browser = "Edge"
    else if (userAgent.includes("Opera")) browser = "Opera"
    
    // تحديد نظام التشغيل
    let os = "Unknown"
    if (userAgent.includes("Windows")) os = "Windows"
    else if (userAgent.includes("Mac")) os = "macOS"
    else if (userAgent.includes("Linux")) os = "Linux"
    else if (userAgent.includes("Android")) os = "Android"
    else if (userAgent.includes("iOS") || userAgent.includes("iPhone")) os = "iOS"
    
    const visitorData = {
      ip,
      device,
      browser,
      os,
      userAgent,
      page: body.page || "/",
      referrer: body.referrer || "direct",
      timestamp: new Date().toISOString(),
      country: body.country || "Unknown",
      city: body.city || "Unknown"
    }
    
    // هنا يمكنك إضافة الكود لحفظ البيانات في Firebase
    // سيتم ذلك من جانب العميل مباشرة في هذه الحالة
    
    return NextResponse.json({ 
      success: true, 
      visitor: visitorData 
    })
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: "Failed to track visitor" 
    }, { status: 500 })
  }
}
