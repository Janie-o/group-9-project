import { TextSummarizer } from "@/components/text-summarizer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Academic Text Summarizer</h1>
          <p className="text-muted-foreground text-lg text-balance">
            Powered by T5 model for intelligent academic text summarization
          </p>
        </div>
        <TextSummarizer />
      </div>
    </main>
  )
}
