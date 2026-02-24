"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

const sections = [
  { id: "prerequisites", label: "Prerequisites" },
  { id: "ssh-connect", label: "SSH Connection" },
  { id: "verify-server", label: "Verify Server" },
  { id: "systemd-config", label: "Systemd Config" },
  { id: "nginx-config", label: "Nginx Configuration" },
  { id: "nginx-status", label: "Nginx Status" },
  { id: "troubleshooting", label: "Troubleshooting" },
]

export function TableOfContents() {
  const [activeId, setActiveId] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleClick = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <nav className="hidden lg:block sticky top-20 w-56 shrink-0 print:hidden" aria-label="Table of contents">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        On this page
      </p>
      <ul className="space-y-1">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <button
              onClick={() => handleClick(id)}
              className={cn(
                "block w-full rounded-md px-3 py-1.5 text-left text-sm transition-colors",
                activeId === id
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
