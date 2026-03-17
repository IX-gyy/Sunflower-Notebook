import { Search } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  isCollapsed: boolean
  placeholder?: string
}

export function SearchBar({ value, onChange, isCollapsed, placeholder }: SearchBarProps) {
  return (
    <div className="p-3 border-b" style={{ borderColor: 'var(--border-light)' }}>
      <div className="relative">
        <Search 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" 
          style={{ color: 'var(--text-light)' }}
        />
        <input
          type="text"
          placeholder={isCollapsed ? '搜索...' : (placeholder || '搜索笔记...')}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-lg text-sm transition-all focus:outline-none"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            color: 'var(--text-primary)',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent-primary)'
            e.currentTarget.style.boxShadow = '0 0 0 2px var(--accent-light)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-light)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        />
      </div>
    </div>
  )
}
