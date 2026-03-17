import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Note } from '../types/note'
import { SearchBar } from './SearchBar'
import { NoteList } from './NoteList'
import { NoteActions } from './NoteActions'
import { StyleList } from './StyleList'

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
  notes: Note[]
  currentNoteId: string | null
  searchQuery: string
  setSearchQuery: (query: string) => void
  onCreateNote: () => void
  onSaveNote: () => void
  onExportNote: () => void
  onImportNote: (file: File) => void
  onDeleteNote: () => void
  onSelectNote: (id: string) => void
}

export function Sidebar({
  isCollapsed,
  onToggle,
  notes,
  currentNoteId,
  searchQuery,
  setSearchQuery,
  onCreateNote,
  onSaveNote,
  onExportNote,
  onImportNote,
  onDeleteNote,
  onSelectNote,
}: SidebarProps) {
  const sidebarVariants = {
    expanded: { 
      width: 240,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1], // 自定义缓动曲线，更平滑
        type: "spring", // 弹性效果
        stiffness: 200,
        damping: 25,
      }
    },
    collapsed: { 
      width: 48,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
        type: "spring",
        stiffness: 200,
        damping: 25,
      }
    },
  }

  return (
    <motion.aside
      className={cn(
        'flex flex-col relative'
      )}
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-light)',
      }}
      variants={sidebarVariants}
      animate={isCollapsed ? 'collapsed' : 'expanded'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      initial={false}
    >
      {/* 顶部：Logo 和收起/展开按钮 */}
      <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-light)' }}>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                🌻 向日葵笔记
              </h2>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg transition-colors"
          style={{
            backgroundColor: 'transparent',
            color: 'var(--text-secondary)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--accent-light)'
            e.currentTarget.style.color = 'var(--accent-dark)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = 'var(--text-secondary)'
          }}
          aria-label={isCollapsed ? '展开侧边栏' : '收起侧边栏'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* 功能按钮区域 */}
      <NoteActions
        onCreate={onCreateNote}
        onSave={onSaveNote}
        onExport={onExportNote}
        onImport={onImportNote}
        onDelete={onDeleteNote}
        isCollapsed={isCollapsed}
      />

      {/* 样式列表按钮 */}
      <StyleList isCollapsed={isCollapsed} />

      {/* 搜索框 */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        isCollapsed={isCollapsed}
        placeholder="搜索笔记..."
      />

      {/* 笔记列表标题 */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="px-4 py-2"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              笔记列表
            </h3>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 笔记列表 */}
      <NoteList
        notes={notes}
        currentNoteId={currentNoteId}
        searchQuery={searchQuery}
        onSelectNote={onSelectNote}
        isCollapsed={isCollapsed}
      />
    </motion.aside>
  )
}
