"use client"

import { useState } from "react"
import { Copy, Check, Loader2, Sparkles } from "lucide-react"

interface StyleInfo {
  name: string
  type: string
  keywords: string[]
  visual_elements: {
    lighting: string
    color: string
    camera: string
  }
  narrative_rhythm: string
  representative_works: string[]
}

interface PromptTemplates {
  jiming: string
  keling: string
}

export default function PromptGenerator({
  templates,
  styleInfo
}: {
  templates: PromptTemplates
  styleInfo: StyleInfo
}) {
  const [subject, setSubject] = useState("")
  const [platform, setPlatform] = useState<"jiming" | "keling">("jiming")
  const [generated, setGenerated] = useState("")
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [useAI, setUseAI] = useState(true)

  // 本地模板生成（备用方案）
  const generateLocal = () => {
    const template = templates[platform]
    const replacement = subject.trim() || "主体"

    let result = template
      .replace(/\[主体\]/g, replacement)
      .replace(/\{主体\]/g, replacement)

    if (platform === "jiming") {
      result += ", 4K, high quality"
    } else {
      result += "，4K画质，高清"
    }

    return result
  }

  // AI 生成
  const generateWithAI = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          styleInfo,
          subject: subject.trim() || "一个场景",
          platform,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '生成失败')
      }

      setGenerated(data.prompt)
    } catch (err) {
      console.error('生成失败:', err)
      setError(err instanceof Error ? err.message : '生成失败，请重试')
      // 如果AI生成失败，回退到本地模板
      if (useAI) {
        setGenerated(generateLocal())
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = () => {
    if (useAI) {
      generateWithAI()
    } else {
      setGenerated(generateLocal())
    }
  }

  const handleCopy = () => {
    if (!generated) return
    navigator.clipboard.writeText(generated)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border-t border-[#404040] pt-8">
      <div className="flex items-center justify-between mb-6">
        <span className="section-label">Prompt 生成器</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setUseAI(!useAI)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono transition-colors ${
              useAI
                ? 'bg-[#e8e4dc] text-[#1a1a1a]'
                : 'bg-[#1a1a1a] text-[#8a8a8a] border border-[#404040]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            {useAI ? 'AI 生成' : '模板生成'}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Subject Input */}
        <div>
          <label className="section-label mb-2 block">画面主体</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="输入主体，如：雨夜中的街道..."
            className="w-full bg-[#1a1a1a] border border-[#404040] text-[#e8e4dc] font-mono text-sm px-4 py-3 outline-none focus:border-[#8a8a8a] transition-colors"
          />
        </div>

        {/* Platform Toggle */}
        <div className="flex p-1 bg-[#1a1a1a] border border-[#404040] w-fit">
          <button
            onClick={() => setPlatform("jiming")}
            className={`font-mono text-xs uppercase px-4 py-2 transition-colors ${
              platform === "jiming"
                ? "bg-[#e8e4dc] text-[#1a1a1a]"
                : "text-[#8a8a8a] hover:text-[#c4c4c4]"
            }`}
          >
            即梦
          </button>
          <button
            onClick={() => setPlatform("keling")}
            className={`font-mono text-xs uppercase px-4 py-2 transition-colors ${
              platform === "keling"
                ? "bg-[#e8e4dc] text-[#1a1a1a]"
                : "text-[#8a8a8a] hover:text-[#c4c4c4]"
            }`}
          >
            可灵
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/20 border border-red-900/50 p-3 text-red-400 text-sm">
            {error}
            <span className="text-[#8a8a8a] ml-2">已使用本地模板生成</span>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>AI 生成中...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>{useAI ? 'AI 生成 Prompt' : '生成 Prompt'}</span>
            </>
          )}
        </button>

        {/* Generated Result */}
        {generated && !loading && (
          <div className="animate-slide-up">
            <div className="relative">
              <div className="bg-[#1a1a1a] border border-[#404040] p-4 pr-12">
                <p className="font-mono text-sm text-[#c4c4c4] leading-relaxed break-all">
                  {generated}
                </p>
              </div>
              <button
                onClick={handleCopy}
                className="absolute right-3 top-3 p-2 bg-[#2d2d2d] border border-[#404040] hover:border-[#8a8a8a] transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#e8e4dc]" />
                ) : (
                  <Copy className="w-4 h-4 text-[#8a8a8a]" />
                )}
              </button>
            </div>
            {copied && (
              <p className="font-mono text-xs text-[#a8a8a8] mt-2 flex items-center gap-1">
                <Check className="w-3 h-3" />
                已复制到剪贴板
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
