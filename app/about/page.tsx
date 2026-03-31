import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Back Link */}
        <Link
          href="/"
          className="btn-ghost mb-8 inline-flex"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回首页</span>
        </Link>

        {/* Archive Card */}
        <div className="archive-card p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="section-label mb-4 block">About LensAI</span>
            <h1 className="font-display text-4xl text-[#e8e4dc] mb-4">
              关于风格档案室
            </h1>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Introduction */}
            <div>
              <h2 className="font-display text-xl text-[#e8e4dc] mb-3">项目简介</h2>
              <p className="font-body text-[#a8a8a8] leading-relaxed">
                LensAI 是一个面向 AI 视频创作者的智能风格推荐工具。
                我们收录了 30 种经典电影导演风格和视觉类型，
                帮助用户将模糊的视觉想象转化为精准的 AI 视频生成 Prompt。
              </p>
            </div>

            {/* How to Use */}
            <div>
              <h2 className="font-display text-xl text-[#e8e4dc] mb-3">使用方法</h2>
              <ol className="space-y-3">
                {[
                  "在检索台输入你想要的视频风格描述",
                  "系统为你匹配最合适的 3 种电影风格",
                  "选择风格查看详情，使用 Prompt 生成器",
                  "一键复制，粘贴到即梦或可灵生成视频",
                ].map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-4 p-4 bg-[#1a1a1a] border border-[#404040]"
                  >
                    <span className="font-display text-2xl text-[#404040]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-body text-[#c4c4c4] pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Platforms */}
            <div>
              <h2 className="font-display text-xl text-[#e8e4dc] mb-3">支持平台</h2>
              <div className="flex gap-3">
                {["即梦 AI", "可灵 AI"].map((platform) => (
                  <span
                    key={platform}
                    className="font-mono text-sm text-[#8a8a8a] border border-[#404040] px-4 py-2"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Note */}
            <div className="pt-8 border-t border-[#404040]">
              <p className="font-mono text-xs text-[#8a8a8a] text-center">
                基于公开电影知识整理 · 仅供学习交流使用
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
