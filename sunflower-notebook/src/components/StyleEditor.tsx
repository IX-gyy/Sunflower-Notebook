import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Save, X } from 'lucide-react'
import type { StyleConfig } from '../utils/styleLibraryManager'

interface StyleEditorProps {
  style?: StyleConfig
  onSave: (name: string, css: string) => void
  onCancel: () => void
}

export function StyleEditor({ style, onSave, onCancel }: StyleEditorProps) {
  const [name, setName] = useState(style?.name || '')
  const [css, setCss] = useState(style?.css || '')

  useEffect(() => {
    if (style) {
      setName(style.name)
      setCss(style.css)
    }
  }, [style])

  const handleSave = () => {
    if (!name.trim()) {
      alert('请输入样式名称')
      return
    }
    onSave(name.trim(), css)
  }

  return (
    <>
      {/* 背景遮罩 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
        className="fixed inset-0 bg-black/50 z-40"
      />

      {/* 编辑器弹窗 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 m-auto z-50 w-full max-w-2xl h-[80vh] bg-white rounded-lg shadow-xl flex flex-col"
        style={{ top: '10%', left: '50%', transform: 'translateX(-50%)' }}
      >
        <div className="flex flex-col h-full">
          {/* 标题栏 */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">
              {style?.isDefault ? '复制样式' : style ? '编辑样式' : '创建新样式'}
            </h3>
            <button
              onClick={onCancel}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
              title="关闭"
              aria-label="关闭编辑器"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* 名称输入 */}
          <div className="p-4 border-b border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              样式名称
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入样式名称，例如：我的定制样式"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              maxLength={50}
            />
          </div>

          {/* CSS 编辑器区域 */}
          <div className="flex-1 p-4 overflow-hidden">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CSS 内容
            </label>
            <textarea
              value={css}
              onChange={(e) => setCss(e.target.value)}
              placeholder="在此输入 CSS 规则，例如：&#10;&#10;.markdown-body {&#10;  font-family: 'Arial', sans-serif;&#10;  color: #333;&#10;}&#10;&#10;.markdown-body h1 {&#10;  color: #4CAF50;&#10;}"
              className="w-full h-full p-4 font-mono text-sm resize-none focus:outline-none border border-gray-300 rounded-lg"
              style={{
                fontFamily: "'Consolas', 'Monaco', monospace",
              }}
              spellCheck={false}
            />
          </div>

          {/* 底部按钮 */}
          <div className="flex items-center justify-end gap-3 p-4 border-t border-gray-200">
            <button
              onClick={onCancel}
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              取消
            </button>
            <motion.button
              onClick={handleSave}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              保存
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  )
}
