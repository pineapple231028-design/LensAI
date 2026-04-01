"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, User, Film, Palette, Camera, Music } from "lucide-react"
import stylesData from "@/data/style-database.json"
import PromptGenerator from "@/components/PromptGenerator"

export default function StyleDetailPage() {
  const params = useParams()
  const id = params.id as string

  const style = stylesData.styles.find((s) => s.id === id)

  if (!style) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 border border-[#404040] flex items-center justify-center">
            <Film className="w-8 h-8 text-[#8a8a8a]" />
          </div>
          <h1 className="font-display text-3xl text-[#e8e4dc] mb-4">
            档案未找到
          </h1>
          <Link href="/styles" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>返回档案库</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <Link
          href="/styles"
          className="btn-ghost mb-8 inline-flex"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回档案库</span>
        </Link>

        {/* Main Archive Card */}
        <div className="archive-card p-8 md:p-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start gap-8 mb-12">
            {/* Left - Archive Cover */}
            <div className="md:w-1/3">
              <div className="aspect-[3/4] bg-[#1a1a1a] border border-[#404040] flex flex-col items-center justify-center p-8 relative">
                <span className="archive-stamp absolute top-4 left-4">
                  {style.type === "director" ? "导演档案" : "视觉风格"}
                </span>
                <div className="w-16 h-16 border border-[#404040] flex items-center justify-center mb-6">
                  {style.type === "director" ? (
                    <User className="w-8 h-8 text-[#8a8a8a]" />
                  ) : (
                    <Film className="w-8 h-8 text-[#8a8a8a]" />
                  )}
                </div>
                <h1 className="font-display text-2xl md:text-3xl text-[#e8e4dc] text-center">
                  {style.name}
                </h1>
              </div>
            </div>

            {/* Right - Details */}
            <div className="md:w-2/3">
              {/* Representative Works */}
              <div className="mb-8">
                <span className="section-label mb-3 block">代表作品</span>
                <div className="flex flex-wrap gap-2">
                  {style.representative_works.map((work) => (
                    <span
                      key={work}
                      className="font-mono text-sm text-[#c4c4c4] bg-[#1a1a1a] border border-[#404040] px-3 py-1"
                    >
                      {work}
                    </span>
                  ))}
                </div>
              </div>

              {/* Visual Elements */}
              <div className="mb-8">
                <span className="section-label mb-4 block">视觉特征</span>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-[#1a1a1a] border border-[#404040] p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Palette className="w-4 h-4 text-[#8a8a8a]" />
                      <span className="font-mono text-xs text-[#8a8a8a] uppercase">光影</span>
                    </div>
                    <p className="font-body text-sm text-[#c4c4c4]">
                      {style.visual_elements.lighting}
                    </p>
                  </div>
                  <div className="bg-[#1a1a1a] border border-[#404040] p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Film className="w-4 h-4 text-[#8a8a8a]" />
                      <span className="font-mono text-xs text-[#8a8a8a] uppercase">色调</span>
                    </div>
                    <p className="font-body text-sm text-[#c4c4c4]">
                      {style.visual_elements.color}
                    </p>
                  </div>
                  <div className="bg-[#1a1a1a] border border-[#404040] p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Camera className="w-4 h-4 text-[#8a8a8a]" />
                      <span className="font-mono text-xs text-[#8a8a8a] uppercase">镜头</span>
                    </div>
                    <p className="font-body text-sm text-[#c4c4c4]">
                      {style.visual_elements.camera}
                    </p>
                  </div>
                </div>
              </div>

              {/* Keywords */}
              <div className="mb-8">
                <span className="section-label mb-3 block">关键词</span>
                <div className="flex flex-wrap gap-2">
                  {style.keywords.map((k) => (
                    <span
                      key={k}
                      className="font-mono text-xs text-[#8a8a8a] border border-[#404040] px-2 py-1"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              {/* Narrative Rhythm */}
              <div>
                <span className="section-label mb-3 block">叙事节奏</span>
                <p className="font-body text-[#a8a8a8] leading-relaxed">
                  {style.narrative_rhythm}
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="divider mb-8" />

          {/* Prompt Generator */}
          <PromptGenerator
            templates={style.prompt_templates}
            styleInfo={{
              name: style.name,
              type: style.type,
              keywords: style.keywords,
              visual_elements: style.visual_elements,
              narrative_rhythm: style.narrative_rhythm,
              representative_works: style.representative_works,
            }}
          />
        </div>
      </div>
    </div>
  )
}
