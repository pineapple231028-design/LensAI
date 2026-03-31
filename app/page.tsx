"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

const quickTags = [
  "怀旧老电影",
  "赛博霓虹",
  "文艺清新",
  "黑色电影",
  "极简现代",
]

export default function HomePage() {
  const [query, setQuery] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      router.push(`/match?q=${encodeURIComponent(query.trim())}`)
    }, 400)
  }

  const handleTagClick = (tag: string) => {
    setIsSubmitting(true)
    setTimeout(() => {
      router.push(`/match?q=${encodeURIComponent(tag)}`)
    }, 400)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        {/* Archive Header */}
        <div className="text-center mb-12">
          <span className="section-label mb-4 block">Film Style Archive</span>
          <h1 className="font-display text-4xl md:text-5xl text-[#e8e4dc] mb-4 tracking-tight">
            风格档案室
          </h1>
          <p className="font-body text-[#8a8a8a] text-lg">
            描述你的画面，我们找到匹配的电影风格
          </p>
        </div>

        {/* Paper Input Card */}
        <div
          className={`paper-card p-8 md:p-12 mb-8 ${
            isSubmitting ? "animate-slide-out" : "animate-slide-up"
          }`}
        >
          <form onSubmit={handleSubmit}>
            {/* Archive Number */}
            <div className="flex items-center justify-between mb-8">
              <span className="archive-stamp">档案检索 No. 001</span>
              <span className="font-mono text-xs text-[#8a8a8a]">
                {new Date().toLocaleDateString("zh-CN")}
              </span>
            </div>

            {/* Input Area */}
            <div className="mb-6">
              <label className="section-label mb-3 block">画面描述</label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="想要那种怀旧的感觉，像老电影那样..."
                className="hand-input"
                maxLength={200}
              />
              <div className="text-right mt-2">
                <span className="font-mono text-xs text-[#a8a8a8]">
                  {query.length}/200
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-[#c4c4c4] my-6" />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!query.trim() || isSubmitting}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>开始检索</span>
            </button>
          </form>
        </div>

        {/* Quick Tags - Scattered */}
        <div className="flex flex-wrap justify-center gap-3">
          <span className="section-label self-center mr-2">快捷:</span>
          {quickTags.map((tag, i) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className="tag"
              style={{
                transform: `rotate(${[-1, 0.5, -0.5, 1, -0.8][i]}deg)`,
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Archive Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="font-display text-3xl text-[#e8e4dc] mb-1">30</div>
            <div className="font-mono text-xs text-[#8a8a8a] uppercase tracking-wider">
              风格档案
            </div>
          </div>
          <div>
            <div className="font-display text-3xl text-[#e8e4dc] mb-1">2</div>
            <div className="font-mono text-xs text-[#8a8a8a] uppercase tracking-wider">
              生成平台
            </div>
          </div>
          <div>
            <div className="font-display text-3xl text-[#e8e4dc] mb-1">∞</div>
            <div className="font-mono text-xs text-[#8a8a8a] uppercase tracking-wider">
              创作可能
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
