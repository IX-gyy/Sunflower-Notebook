import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Upload } from 'lucide-react'

interface NoteImporterProps {
  onImport: (file: File) => void
  isCollapsed?: boolean
}

export function NoteImporter({ onImport, isCollapsed = false }: NoteImporterProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isImporting, setIsImporting] = useState(false)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setIsImporting(true)
      await onImport(file)
    } catch (error) {
      console.error('导入失败:', error)
    } finally {
      setIsImporting(false)
      // 重置 input 以便可以重复选择同一文件
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <>
      <motion.button
        onClick={handleClick}
        disabled={isImporting}
        className="flex items-center justify-center p-2 rounded-lg transition-colors w-full disabled:opacity-50"
        style={{
          backgroundColor: 'transparent',
          color: 'var(--text-secondary)',
        }}
        title="导入 Markdown 文件"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--accent-light)'
          e.currentTarget.style.color = 'var(--accent-dark)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent'
          e.currentTarget.style.color = 'var(--text-secondary)'
        }}
      >
        <div className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm">导入笔记</span>}
        </div>
      </motion.button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown"
        onChange={handleFileSelect}
        className="hidden"
        title="导入 Markdown 文件"
        aria-label="导入 Markdown 文件"
      />

      {isImporting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
        >
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <div className="text-center" style={{ color: 'var(--text-primary)' }}>
              导入中...
            </div>
          </div>
        </motion.div>
      )}
    </>
  )
}
