"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, User, Film } from "lucide-react"
import stylesData from "@/data/style-database.json"

export default function StylesPage() {
  const [filter, setFilter] = useState<"all" | "director" | "style">("all")
  const [search, setSearch] = useState("")

  const filteredStyles = stylesData.styles.filter((style) => {
    if (filter !== "all" && style.type !== filter) return false
    if (search && !style.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-label mb-4 block">Style Archive</span>
          <h1 className="font-display text-4xl text-[#e8e4dc] mb-4">档案库</h1>
          <p className="font-body text-[#8a8a8a]">
            共 {stylesData.styles.length} 份风格档案
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          {/* Type Filter */}
          <div className="flex p-1 bg-[#2d2d2d] border border-[#404040]">
            {[
              { key: "all", label: "全部" },
              { key: "director", label: "导演" },
              { key: "style", label: "视觉" },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`font-mono text-xs uppercase tracking-wider px-4 py-2 transition-colors ${
                  filter === key
                    ? "bg-[#e8e4dc] text-[#1a1a1a]"
                    : "text-[#8a8a8a] hover:text-[#c4c4c4]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8a8a]" />
            <input
              type="text"
              placeholder="搜索档案..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#2d2d2d] border border-[#404040] text-[#e8e4dc] font-mono text-sm pl-10 pr-4 py-2 outline-none focus:border-[#8a8a8a] transition-colors"
            />
          </div>
        </div>

        {/* Archive Grid - Drawer Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredStyles.map((style, i) => (
            <Link
              key={style.id}
              href={`/style/${style.id}`}
              className="archive-card group p-5"
              style={{
                transform: `rotate(${[-0.5, 0.3, -0.3, 0.5, 0, -0.4, 0.4, -0.2][i % 8]}deg)`,
              }}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="archive-stamp text-[10px]">
                  {String(i + 1).padStart(3, "0")}
                </span>
                {style.type === "director" ? (
                  <User className="w-4 h-4 text-[#8a8a8a] group-hover:text-[#c4c4c4] transition-colors" />
                ) : (
                  <Film className="w-4 h-4 text-[#8a8a8a] group-hover:text-[#c4c4c4] transition-colors" />
                )}
              </div>

              {/* Name */}
              <h3 className="font-display text-xl text-[#e8e4dc] mb-2 group-hover:text-[#f0ece4] transition-colors">
                {style.name}
              </h3>

              {/* Works */}
              <p className="font-mono text-xs text-[#8a8a8a] leading-relaxed">
                {style.representative_works.slice(0, 2).join(" · ")}
              </p>

              {/* Hover Indicator */}
              <div className="mt-4 h-px bg-[#404040] relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-0 bg-[#a8a8a8] group-hover:w-full transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredStyles.length === 0 && (
          <div className="text-center py-24">
            <div className="w-16 h-16 mx-auto mb-4 border border-[#404040] flex items-center justify-center">
              <Search className="w-6 h-6 text-[#8a8a8a]" />
            </div>
            <p className="font-body text-[#8a8a8a]">未找到匹配档案</p>
          </div>
        )}
      </div>
    </div>
  )
}
