import { motion, AnimatePresence } from 'framer-motion'
import { FileText } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Note } from '../types/note'

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

interface NoteListProps {
  notes: Note[]
  currentNoteId: string | null
  searchQuery: string
  onSelectNote: (id: string) => void
  isCollapsed: boolean
}

export function NoteList({ notes, currentNoteId, searchQuery, onSelectNote, isCollapsed }: NoteListProps) {
  // 过滤笔记
  const filteredNotes = searchQuery.trim()
    ? notes.filter((note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : notes

  // 格式化日期
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  if (filteredNotes.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
          {searchQuery ? '没有找到匹配的笔记' : '暂无笔记'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-2">
      <AnimatePresence mode="popLayout">
        {!isCollapsed ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-1"
          >
            {filteredNotes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30,
                  duration: 0.3 
                }}
                onClick={() => onSelectNote(note.id)}
                className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors"
                style={{
                  backgroundColor: note.id === currentNoteId ? 'var(--accent-light)' : 'transparent',
                  color: note.id === currentNoteId ? 'var(--accent-dark)' : 'var(--text-secondary)',
                }}
                onMouseEnter={(e) => {
                  if (note.id !== currentNoteId) {
                    e.currentTarget.style.backgroundColor = 'var(--accent-light)'
                    e.currentTarget.style.color = 'var(--accent-dark)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (note.id !== currentNoteId) {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                <FileText className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {note.title}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-light)' }}>
                    最后编辑：{formatDate(note.updatedAt)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            {filteredNotes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30,
                  duration: 0.3 
                }}
                onClick={() => onSelectNote(note.id)}
                className="flex items-center justify-center p-2 rounded-lg cursor-pointer transition-colors"
                style={{
                  backgroundColor: note.id === currentNoteId ? 'var(--accent-light)' : 'transparent',
                  color: note.id === currentNoteId ? 'var(--accent-dark)' : 'var(--text-secondary)',
                }}
                onMouseEnter={(e) => {
                  if (note.id !== currentNoteId) {
                    e.currentTarget.style.backgroundColor = 'var(--accent-light)'
                    e.currentTarget.style.color = 'var(--accent-dark)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (note.id !== currentNoteId) {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                  }
                }}
                title={note.title}
              >
                <FileText className="w-4 h-4" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
