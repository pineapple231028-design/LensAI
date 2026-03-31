"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

interface PromptTemplates {
  jiming: string
  keling: string
}

export default function PromptGenerator({ templates }: { templates: PromptTemplates }) {
  const [subject, setSubject] = useState("")
  const [platform, setPlatform] = useState<"jiming" | "keling">("jiming")
  const [generated, setGenerated] = useState("")
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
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

    setGenerated(result)
  }

  const handleCopy = () => {
    if (!generated) return
    navigator.clipboard.writeText(generated)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border-t border-[#404040] pt-8">
      <span className="section-label mb-6 block">Prompt 生成器</span>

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

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="btn-primary"
        >
          生成 Prompt
        </button>

        {/* Generated Result */}
        {generated && (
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
