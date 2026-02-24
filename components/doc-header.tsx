"use client"

import { FileText, Share2, Printer } from "lucide-react"

export function DocHeader() {
  const handlePrint = () => {
    window.print()
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "FastAPI EC2 Deployment Guide",
        url: window.location.href,
      })
    } else {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card print:hidden">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground leading-tight">
              FastAPI EC2 Deployment Guide
            </h1>
            <p className="text-xs text-muted-foreground">Server Administration</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Print document"
          >
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">Print</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-primary-foreground bg-primary transition-colors hover:opacity-90"
            aria-label="Share document"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>
    </header>
  )
}
