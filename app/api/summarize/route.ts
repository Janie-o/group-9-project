export async function POST(req: Request) {
  try {
    const { text } = await req.json()

    if (!text || typeof text !== "string") {
      return Response.json({ error: "Text is required" }, { status: 400 })
    }

    // Simple extractive summarization algorithm
    const summary = extractiveSummarize(text, 3)

    return Response.json({ summary })
  } catch (error) {
    console.error("Summarization error:", error)
    return Response.json({ error: "Failed to generate summary" }, { status: 500 })
  }
}

function extractiveSummarize(text: string, numSentences = 3): string {
  // Split into sentences
  const sentences = text
    .replace(/([.?!])\s*(?=[A-Z])/g, "$1|")
    .split("|")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)

  if (sentences.length <= numSentences) {
    return text
  }

  // Calculate word frequency
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 3) // Filter out short words

  const wordFreq: Record<string, number> = {}
  words.forEach((word) => {
    wordFreq[word] = (wordFreq[word] || 0) + 1
  })

  // Score sentences based on word frequency
  const sentenceScores = sentences.map((sentence) => {
    const sentenceWords = sentence
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3)

    const score = sentenceWords.reduce((sum, word) => {
      return sum + (wordFreq[word] || 0)
    }, 0)

    return { sentence, score: score / sentenceWords.length }
  })

  // Get top N sentences and maintain original order
  const topSentences = sentenceScores
    .sort((a, b) => b.score - a.score)
    .slice(0, numSentences)
    .map((item) => item.sentence)
    .sort((a, b) => sentences.indexOf(a) - sentences.indexOf(b))

  return topSentences.join(" ")
}
