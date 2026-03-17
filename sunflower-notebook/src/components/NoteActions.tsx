import { motion } from 'framer-motion'
import { FilePlus, Save, Trash2, Download, Upload } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ThemeToggle } from './ThemeToggle'
import { NoteImporter } from './NoteImporter'

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

interface NoteActionsProps {
  onCreate: () => void
  onSave: () => void
  onDelete: () => void
  onExport: () => void
  onImport: (file: File) => void
  isCollapsed: boolean
}

export function NoteActions({ onCreate, onSave, onDelete, onExport, onImport, isCollapsed }: NoteActionsProps) {
  const actions = [
    {
      icon: FilePlus,
      label: '创建笔记',
      onClick: onCreate,
      hoverBg: 'var(--accent-light)',
      hoverColor: 'var(--accent-dark)',
    },
    {
      icon: Save,
      label: '保存笔记',
      onClick: onSave,
      hoverBg: 'var(--accent-light)',
      hoverColor: 'var(--accent-dark)',
    },
    {
      icon: Download,
      label: '导出 MD',
      onClick: onExport,
      hoverBg: 'var(--accent-light)',
      hoverColor: 'var(--accent-dark)',
    },
    {
      icon: Trash2,
      label: '删除笔记',
      onClick: onDelete,
      hoverBg: 'var(--accent-light)',
      hoverColor: 'var(--accent-dark)',
    },
  ]

  return (
    <div className="p-3 border-b" style={{ borderColor: 'var(--border-light)' }}>
      {/* 主要功能按钮 */}
      <div className={cn('flex gap-2 mb-3', isCollapsed ? 'flex-col' : 'grid grid-cols-3')}>
        {actions.map((action, index) => (
          <motion.button
            key={index}
            className="flex items-center justify-center p-2 rounded-lg transition-colors"
            style={{
              backgroundColor: 'transparent',
              color: 'var(--text-secondary)',
            }}
            title={action.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = action.hoverBg
              e.currentTarget.style.color = action.hoverColor
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = 'var(--text-secondary)'
            }}
            onClick={action.onClick}
          >
            <action.icon className={cn('w-5 h-5', !isCollapsed && 'mx-auto')} />
          </motion.button>
        ))}
      </div>

      {/* 主题和样式管理区域 */}
      <div className="space-y-2">
        {/* 导入笔记 */}
        <NoteImporter onImport={onImport} isCollapsed={isCollapsed} />

        {/* 主题切换 */}
        <ThemeToggle isCollapsed={isCollapsed} />
      </div>
    </div>
  )
}
