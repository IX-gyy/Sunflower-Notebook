import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { StyleManager } from '../utils/styleManager'

interface StyleImporterProps {
  isCollapsed?: boolean
}

export function StyleImporter({ isCollapsed = false }: StyleImporterProps) {
  const { setImportedStyle } = useTheme()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isImporting, setIsImporting] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setIsImporting(true)
      setFileName(file.name)

      const css = await StyleManager.readStyleFile(file)
      setImportedStyle(css)
    } catch (error) {
      console.error('导入样式失败:', error)
      alert('导入样式失败，请确保文件是有效的 CSS 文件')
    } finally {
      setIsImporting(false)
      // 重置 input 以便可以重复选择同一文件
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemoveStyle = () => {
    setImportedStyle(null)
    setFileName(null)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="relative w-full">
      <motion.button
        onClick={handleClick}
        disabled={isImporting}
        className="flex items-center justify-center p-2 rounded-lg transition-colors w-full disabled:opacity-50"
        style={{
          backgroundColor: fileName ? 'var(--accent-light)' : 'transparent',
          color: fileName ? 'var(--accent-dark)' : 'var(--text-secondary)',
        }}
        title="导入 CSS 样式文件"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={(e) => {
          if (!fileName) {
            e.currentTarget.style.backgroundColor = 'var(--accent-light)'
            e.currentTarget.style.color = 'var(--accent-dark)'
          }
        }}
        onMouseLeave={(e) => {
          if (!fileName) {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = 'var(--text-secondary)'
          }
        }}
      >
        {fileName ? (
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            {!isCollapsed && (
              <span className="text-sm truncate max-w-[120px]">{fileName}</span>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            {!isCollapsed && <span className="text-sm">导入样式</span>}
          </div>
        )}
      </motion.button>

      {fileName && (
        <motion.button
          onClick={handleRemoveStyle}
          className="absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-red-100"
          title="移除导入的样式"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <X className="w-4 h-4 text-red-500" />
        </motion.button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".css"
        onChange={handleFileSelect}
        className="hidden"
        title="导入 CSS 样式文件"
        aria-label="导入 CSS 样式文件"
      />

      <AnimatePresence>
        {isImporting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-lg"
          >
            <div className="text-sm" style={{ color: 'var(--text-primary)' }}>
              导入中...
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
