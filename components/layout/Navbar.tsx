"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { href: "/", label: "检索台" },
  { href: "/styles", label: "档案库" },
  { href: "/about", label: "关于" },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a]/90 backdrop-blur-sm border-b border-[#2d2d2d]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-[#404040] flex items-center justify-center group-hover:border-[#8a8a8a] transition-colors">
            <span className="font-mono text-xs text-[#a8a8a8]">LA</span>
          </div>
          <span className="font-display text-lg text-[#e8e4dc] tracking-wide">
            LENS<span className="text-[#8a8a8a]">AI</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-xs tracking-widest uppercase transition-colors ${
                  isActive
                    ? "text-[#e8e4dc]"
                    : "text-[#8a8a8a] hover:text-[#c4c4c4]"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
