"use client"

import { Suspense } from "react"
import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, RefreshCcw } from "lucide-react"
import stylesData from "@/data/style-database.json"

interface MatchResult {
  id: string
  name: string
  type: string
  matchScore: number
  matchReason: string
  representative_works: string[]
}

function MatchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q")
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [results, setResults] = useState<MatchResult[]>([])

  useEffect(() => {
    if (!query) {
      router.push("/")
      return
    }

    // Simulate API call
    const fetchMatches = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simple matching algorithm - shuffle and pick top 3
      const shuffled = [...stylesData.styles]
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map((style, index) => ({
          ...style,
          matchScore: 95 - index * 8,
          matchReason: generateMatchReason(query, style.name),
        }))

      setResults(shuffled)
      setLoading(false)
    }

    fetchMatches()
  }, [query, router])

  const generateMatchReason = (query: string, styleName: string) => {
    const reasons = [
      `您的描述「${query}」与${styleName}的视觉特征高度契合。`,
      `${styleName}的影调风格完美匹配您描述的「${query}」氛围。`,
      `基于「${query}」，${styleName}是最适合呈现这种质感的风格。`,
    ]
    return reasons[Math.floor(Math.random() * reasons.length)]
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="loading-bar w-48 mx-auto mb-8" />
          <span className="section-label mb-4 block">检索中</span>
          <p className="font-body text-[#8a8a8a] text-lg">
            正在档案室中查找匹配的风格...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 block">Match Results</span>
          <h1 className="font-display text-4xl text-[#e8e4dc] mb-4">
            检索结果
          </h1>
          <p className="font-body text-[#8a8a8a] text-lg mb-6">
            「{query}」
          </p>
          <button
            onClick={() => router.push("/")}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>重新检索</span>
          </button>
        </div>

        {/* Results Cards - Scattered Layout */}
        <div className="relative max-w-5xl mx-auto" style={{ minHeight: "600px" }}>
          {results.map((result, index) => {
            // Scattered positions with slight rotation
            const positions = [
              { x: 0, y: 0, rotate: -2 },
              { x: 20, y: 40, rotate: 1 },
              { x: -10, y: 80, rotate: -1 },
            ]
            const pos = positions[index]

            return (
              <div
                key={result.id}
                className="archive-card p-6 md:p-8 w-full md:w-[420px] absolute animate-slide-up"
                style={{
                  left: index === 1 ? "50%" : index === 2 ? "10%" : "5%",
                  top: `${pos.y + index * 180}px`,
                  transform: `rotate(${pos.rotate}deg)`,
                  zIndex: 3 - index,
                  animationDelay: `${index * 150}ms`,
                }}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="archive-stamp mb-2 block">
                      No. {String(index + 1).padStart(3, "0")}
                    </span>
                    <span className="font-mono text-xs text-[#8a8a8a] uppercase">
                      {result.type === "director" ? "导演档案" : "视觉风格"}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="score-badge">{result.matchScore}%</div>
                    <div className="font-mono text-xs text-[#8a8a8a] mt-1">
                      匹配度
                    </div>
                  </div>
                </div>

                {/* Style Name */}
                <h2 className="font-display text-3xl text-[#e8e4dc] mb-4">
                  {result.name}
                </h2>

                {/* Match Reason */}
                <p className="font-body text-[#a8a8a8] text-sm leading-relaxed mb-6">
                  {result.matchReason}
                </p>

                {/* Representative Works */}
                <div className="mb-6">
                  <span className="section-label mb-2 block">代表作品</span>
                  <div className="flex flex-wrap gap-2">
                    {result.representative_works.slice(0, 2).map((work) => (
                      <span
                        key={work}
                        className="font-mono text-xs text-[#c4c4c4] bg-[#1a1a1a] px-2 py-1"
                      >
                        {work}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <Link
                  href={`/style/${result.id}`}
                  className="btn-ghost w-full justify-center border-t border-[#404040] pt-4"
                >
                  <span>查看档案</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function MatchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="loading-bar w-48 mx-auto mb-8" />
          <span className="section-label mb-4 block">检索中</span>
          <p className="font-body text-[#8a8a8a] text-lg">
            正在档案室中查找匹配的风格...
          </p>
        </div>
      </div>
    }>
      <MatchContent />
    </Suspense>
  )
}
