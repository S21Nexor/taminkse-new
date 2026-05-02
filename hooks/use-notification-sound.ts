"use client"

import { useRef, useCallback, useEffect, useState } from "react"

// تحويل base64 صوت بسيط إلى blob
const NOTIFICATION_SOUND_BASE64 = "data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU9vT08AAAAAAAAAAAAAAAAAAAAAAAAAAAD//wEAAQD//wAAAQAAAP//AAABAAAA//8AAAEAAAD//wAAAQD//wEA//8BAP//AQD//wEA//8BAP//AQD//wEA//8BAP//AQD//wEAAQAAAP//AQAAAAAAAQAAAAAAAAEAAAAAAAAAAQABAAAAAf8A/wEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAAA//8AAAAAAQAAAP//AQD//wEA//8BAP//AQD//wEA//8BAP//AQD//wEAAQD//wEAAAABAAAA//8BAP//AQD//wAAAAEAAP//AQD//wEA//8BAP//AQD//wAAAQD//wAA"

export function useNotificationSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(true)

  useEffect(() => {
    // إنشاء عنصر الصوت
    audioRef.current = new Audio()
    
    // محاولة تحميل الصوت من الملف أولاً
    audioRef.current.src = "/notification.mp3"
    audioRef.current.volume = 0.5
    
    // إذا فشل، استخدم الصوت المدمج
    audioRef.current.onerror = () => {
      if (audioRef.current) {
        audioRef.current.src = NOTIFICATION_SOUND_BASE64
      }
    }
    
    // استرجاع حالة الصوت
    const savedState = localStorage.getItem("notificationSound")
    if (savedState !== null) {
      setSoundEnabled(savedState === "true")
    }
  }, [])

  const playSound = useCallback(() => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {
        // تجاهل الخطأ إذا لم يتم التفاعل مع الصفحة بعد
      })
    }
  }, [soundEnabled])

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => {
      const newState = !prev
      localStorage.setItem("notificationSound", String(newState))
      return newState
    })
  }, [])

  return { playSound, soundEnabled, toggleSound }
}
