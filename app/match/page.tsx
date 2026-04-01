"use client"

import { Suspense } from "react"
import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, RefreshCcw } from "lucide-react"
import stylesData from "@/data/style-database.json"

// 同义词映射表：把用户常用词映射到数据库中的相关词
const synonymMap: Record<string, string[]> = {
  // 文艺情感类
  "文艺": ["诗意", "柔和", "抒情", "淡雅", "朴素", "自然", "温暖", "治愈"],
  "清新": ["纯净", "柔和", "淡雅", "温暖", "治愈", "自然", "诗意"],
  "文艺清新": ["诗意", "柔和", "抒情", "淡雅", "纯净", "温暖", "治愈", "自然"],
  "唯美": ["诗意", "梦幻", "柔和", "纯净", "糖果色", "粉彩", "精致"],
  "浪漫": ["诗意", "温暖", "柔和", "梦幻", "怀旧", "治愈", "金色"],
  "忧郁": ["孤独", "疏离", "阴郁", "悲伤", "沉思", "物哀", "悲伤"],
  "伤感": ["悲伤", "忧郁", "孤独", "离别", "哀愁", "思念"],
  "治愈": ["温暖", "柔和", "纯净", "自然", "诗意", "舒适", "安宁"],
  "孤独": ["疏离", "寂寞", "独处", "寂静", "冷清", "物哀"],
  "压抑": ["阴郁", "沉重", "紧张", "黑暗", "窒息", "痛苦"],

  // 时代风格类
  "复古": ["怀旧", "复古", "老电影", "胶片", "sepia", "70年代", "80年代"],
  "怀旧": ["复古", "老电影", "胶片", "温暖", "记忆", "过去"],
  "老电影": ["复古", "怀旧", "胶片", "颗粒", " sepia", "泛黄"],
  "未来": ["科幻", "科技", "未来感", "赛博", "太空", "全息"],
  "未来感": ["科幻", "科技", "赛博朋克", "高科技", "宇宙", "星际"],
  "科幻": ["未来", "太空", "宇宙", "高科技", "赛博", "机械"],
  "现代": ["极简", "冷峻", "简洁", "都市", "科技", "当代"],
  "古典": ["传统", "优雅", "庄重", "历史", "宫廷", "古典美"],
  "前卫": ["实验", "先锋", "创新", "突破", "大胆", "前卫"],

  // 视觉光影类
  "黑白": ["高对比", "单色", "去饱和", "纯粹", "经典", "质感"],
  "彩色": ["高饱和", "鲜艳", "多彩", "丰富", "生动", "糖果色"],
  "高对比": ["黑白", "强烈", "鲜明", "冲击", "对比", "分明"],
  "朦胧": ["模糊", "雾气", "梦幻", "柔和", "过曝", "诗意"],
  "清晰": ["锐利", "高清", "细腻", "清楚", "鲜明", "锐利"],
  "逆光": ["剪影", "轮廓", "发光", "神圣", "唯美", "梦幻"],
  "剪影": ["逆光", "轮廓", "神秘", "黑色", "形状", "对比"],
  "过曝": ["明亮", "梦幻", "朦胧", "高调", "白色", "纯净"],
  "低调": ["暗调", "阴郁", "神秘", "深沉", "黑色", "暗部"],
  "颗粒": ["胶片", "质感", "粗糙", "复古", "噪点", "真实"],

  // 色彩调性类
  "冷色调": ["冷峻", "冷蓝灰", "青色", "蓝色", "冷静", "疏离"],
  "暖色调": ["暖调", "暖黄", "金色", "橙色", "温暖", "阳光"],
  "鲜艳": ["高饱和", "明亮", "生动", "多彩", "强烈", "糖果色"],
  "暗淡": ["去饱和", "灰暗", "阴沉", "低调", "阴郁", "压抑"],
  "金色": ["暖调", "暖黄", "黄昏", "阳光", "温暖", "华丽"],
  "蓝色": ["冷调", "忧郁", "冷静", "科技", "天空", "海洋"],
  "红色": ["热情", "激烈", "危险", "爱情", "暴力", "喜庆"],
  "绿色": ["自然", "生机", "平静", "丛林", "环保", "清新"],

  // 构图镜头类
  "对称": ["居中", "平衡", "和谐", "韦斯安德森", "精致", "秩序"],
  "居中": ["对称", "正面", "直视", "突出", "稳定", "庄重"],
  "倾斜": ["不稳定", "紧张", "动感", "荷兰角", "危险", "不安"],
  "留白": ["极简", "空旷", "寂静", "东方", "禅意", "意境"],
  "特写": ["细节", "微观", "表情", "局部", "放大", "聚焦"],
  "全景": ["宏大", "广阔", "全貌", "风景", "空间", "环境"],
  "手持": ["晃动", "真实", "纪录片", "现场", "粗糙", "即兴"],
  "稳定": ["平滑", "流畅", "专业", "精准", "控制", "冷静"],
  "航拍": ["俯瞰", "宏大", "全景", "壮观", "上帝视角", "空间"],
  "长镜头": ["一镜到底", "连续", "真实", "时间", "沉浸", "观察"],

  // 叙事节奏类
  "快节奏": ["紧张", "刺激", "动作", "剪辑", "动感", "压迫"],
  "慢节奏": ["舒缓", "沉思", "诗意", "长镜头", "时间", "冥想"],
  "碎片化": ["跳跃", "蒙太奇", "非线性", "记忆", "意识流", "拼贴"],
  "线性": ["顺序", "传统", "清晰", "因果", "逻辑", "经典"],
  "非线性": ["碎片", "跳跃", "倒叙", "循环", "时间", "实验"],
  "诗意": ["抒情", "意象", "美感", "文学", "含蓄", "意境"],
  "写实": ["真实", "记录", "朴素", "自然", "生活", "真诚"],
  "抽象": ["概念", "形式", "实验", "符号", "隐喻", "先锋"],

  // 质感风格类
  "粗糙": ["颗粒", "胶片", "真实", "质朴", "手工", "原始"],
  "光滑": ["精致", "完美", "商业", "修饰", "数字", "现代"],
  "模糊": ["朦胧", "梦幻", "运动", "失焦", "印象", "诗意"],
  "锐利": ["清晰", "鲜明", "高清", "刺激", "强烈", "精准"],
  "胶片": ["复古", "颗粒", "质感", "温暖", "怀旧", "电影感"],
  "数字": ["清晰", "锐利", "现代", "科技", "冷峻", "精准"],
  "电影感": ["胶片", "质感", "景深", "调色", "氛围", "专业"],
  "电视剧": ["平光", "明亮", "清晰", "日常", "通俗", "连续"],

  // 主题氛围类
  "爱情": ["浪漫", "亲密", "温暖", "粉色", "甜蜜", "情感"],
  "恐怖": ["黑暗", "恐惧", "紧张", "惊吓", "诡异", "不安"],
  "悬疑": ["紧张", "神秘", "疑问", "未知", "焦虑", "好奇"],
  "喜剧": ["轻松", "幽默", "明亮", "欢快", "搞笑", "愉快"],
  "悲剧": ["悲伤", "沉重", "离别", "死亡", "命运", "泪水"],
  "战争": ["残酷", "暴力", "混乱", "血腥", "宏大", "史诗"],
  "家庭": ["温馨", "日常", "亲情", "温暖", "琐碎", "真实"],
  "成长": ["青春", "变化", "学习", "痛苦", "喜悦", "回忆"],
  "梦境": ["虚幻", "超现实", "奇幻", "象征", "朦胧", "潜意识"],
  "回忆": ["过去", "泛黄", "模糊", "温暖", "伤感", "怀旧"],
}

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

    // 关键词匹配算法
    const fetchMatches = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // 用户输入处理：同时支持完整匹配和分词匹配
      const queryLower = query.toLowerCase()
      const userKeywords = queryLower.split(/[\s,，。]+/).filter(k => k.length > 0)

      // 应用同义词映射，扩展搜索词
      const expandedKeywords: string[] = [...userKeywords]
      userKeywords.forEach(kw => {
        if (synonymMap[kw]) {
          expandedKeywords.push(...synonymMap[kw])
        }
      })
      // 检查完整短语是否在同义词映射中
      if (synonymMap[queryLower]) {
        expandedKeywords.push(...synonymMap[queryLower])
      }

      // 如果分词后只有一个长词，额外拆成2-3字词组来匹配
      const additionalKeywords: string[] = []
      if (userKeywords.length === 1 && userKeywords[0].length >= 4) {
        const word = userKeywords[0]
        // 滑动窗口提取2-3字词组
        for (let i = 0; i < word.length - 1; i++) {
          additionalKeywords.push(word.substring(i, i + 2))
          if (i < word.length - 2) {
            additionalKeywords.push(word.substring(i, i + 3))
          }
        }
      }
      const allKeywords = Array.from(new Set([...expandedKeywords, ...additionalKeywords, queryLower]))

      // 计算每个风格的匹配分数
      const scoredStyles = stylesData.styles.map((style) => {
        const matchedFields: string[] = []
        let totalMatchCount = 0

        // 匹配 keywords 字段
        style.keywords.forEach((kw) => {
          const kwLower = kw.toLowerCase()
          allKeywords.forEach((userKw) => {
            if (kwLower.includes(userKw) || userKw.includes(kwLower)) {
              if (!matchedFields.includes(kw)) {
                matchedFields.push(kw)
              }
              totalMatchCount++
            }
          })
        })

        // 匹配 name 字段
        const nameLower = style.name.toLowerCase()
        expandedKeywords.forEach((userKw) => {
          if (nameLower.includes(userKw) || userKw.includes(nameLower)) {
            if (!matchedFields.includes("风格名称")) {
              matchedFields.push("风格名称")
            }
            totalMatchCount += 2 // 名称匹配权重更高
          }
        })

        // 匹配 visual_elements 字段
        const visualTexts = [
          style.visual_elements?.lighting || "",
          style.visual_elements?.color || "",
          style.visual_elements?.camera || "",
        ]
        visualTexts.forEach((text) => {
          const textLower = text.toLowerCase()
          allKeywords.forEach((userKw) => {
            if (textLower.includes(userKw)) {
              if (!matchedFields.includes("视觉元素")) {
                matchedFields.push("视觉元素")
              }
              totalMatchCount++
            }
          })
        })

        // 匹配 narrative_rhythm 字段
        const rhythmLower = (style.narrative_rhythm || "").toLowerCase()
        expandedKeywords.forEach((userKw) => {
          if (rhythmLower.includes(userKw)) {
            if (!matchedFields.includes("叙事节奏")) {
              matchedFields.push("叙事节奏")
            }
            totalMatchCount++
          }
        })

        // 匹配 representative_works 代表作品
        style.representative_works?.forEach((work) => {
          const workLower = work.toLowerCase()
          allKeywords.forEach((userKw) => {
            if (workLower.includes(userKw) || userKw.includes(workLower)) {
              if (!matchedFields.includes(`作品《${work}》`)) {
                matchedFields.push(`作品《${work}》`)
              }
              totalMatchCount++
            }
          })
        })

        // 计算匹配度：基于匹配次数和风格的总信息丰富度
        const maxPossibleMatches = style.keywords.length + 5 // 基础分+额外字段
        const matchScore = Math.min(
          100,
          Math.round((totalMatchCount / maxPossibleMatches) * 100)
        )

        const matchReason =
          matchedFields.length > 0
            ? `匹配到 ${matchedFields.slice(0, 3).join("。")}${matchedFields.length > 3 ? "等" : ""}`
            : `风格特色：${style.keywords.slice(0, 3).join("。")}`

        return {
          ...style,
          matchScore,
          matchReason,
        }
      })

      // 按匹配度排序，取前3
      const sortedResults = scoredStyles
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3)

      setResults(sortedResults)
      setLoading(false)
    }

    fetchMatches()
  }, [query, router])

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
