import { DocHeader } from "@/components/doc-header"
import { DocContent } from "@/components/doc-content"
import { TableOfContents } from "@/components/table-of-contents"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <DocHeader />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex gap-10">
          <DocContent />
          <TableOfContents />
        </div>
      </div>
    </div>
  )
}
