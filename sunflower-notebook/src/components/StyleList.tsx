import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Edit2, Trash2, Check, X, Plus } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { StyleLibraryManager, type StyleConfig } from '../utils/styleLibraryManager'
import { StyleEditor } from './StyleEditor'

interface StyleListProps {
  isCollapsed?: boolean
}

export function StyleList({ isCollapsed = false }: StyleListProps) {
  const { setImportedStyle } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [styles, setStyles] = useState<StyleConfig[]>([])
  const [currentStyleId, setCurrentStyleId] = useState<string>('')
  const [isEditing, setIsEditing] = useState(false)
  const [editingStyle, setEditingStyle] = useState<StyleConfig | null>(null)

  // 加载样式列表
  const loadStyles = () => {
    const allStyles = StyleLibraryManager.getAllStyles()
    setStyles(allStyles)
    setCurrentStyleId(StyleLibraryManager.getCurrentStyleId())
  }

  useEffect(() => {
    if (isOpen) {
      loadStyles()
    }
  }, [isOpen])

  // 应用样式
  const handleApplyStyle = (styleId: string) => {
    StyleLibraryManager.applyStyle(styleId)
    setCurrentStyleId(styleId)
    
    // 同时更新到 importedStyle 以便在预览区生效
    const style = StyleLibraryManager.getStyleById(styleId)
    if (style) {
      setImportedStyle(style.css)
    }
  }

  // 打开编辑
  const handleEdit = (style: StyleConfig) => {
    if (style.isDefault) {
      // 默认样式可以复制编辑
      const newStyle: StyleConfig = {
        ...style,
        id: `custom-${Date.now()}`,
        name: `${style.name} (副本)`,
        isDefault: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
      setEditingStyle(newStyle)
    } else {
      setEditingStyle(style)
    }
    setIsEditing(true)
  }

  // 删除样式
  const handleDelete = (style: StyleConfig) => {
    if (style.isDefault) {
      alert('默认样式不可删除')
      return
    }

    if (!confirm(`确定要删除样式 "${style.name}" 吗？`)) {
      return
    }

    const deleted = StyleLibraryManager.deleteStyle(style.id)
    if (deleted) {
      // 如果删除的是当前样式，切换到默认样式
      if (style.id === currentStyleId) {
        const defaultStyle = StyleLibraryManager.getAllStyles().find(s => s.isDefault)
        if (defaultStyle) {
          handleApplyStyle(defaultStyle.id)
        }
      }
      loadStyles()
    }
  }

  // 保存编辑
  const handleSaveEdit = (name: string, css: string) => {
    if (!editingStyle) return

    // 检查是否是全新样式（ID 包含 custom- 前缀且不在样式库中）
    const isCreatingNew = editingStyle.id.startsWith('custom-') && !StyleLibraryManager.getStyleById(editingStyle.id)
    
    if (isCreatingNew || editingStyle.isDefault) {
      // 创建新样式
      StyleLibraryManager.addStyle(name, css)
    } else {
      // 更新现有样式
      StyleLibraryManager.updateStyle(editingStyle.id, name, css)
    }
    
    setIsEditing(false)
    setEditingStyle(null)
    loadStyles()
  }

  // 取消编辑
  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditingStyle(null)
  }

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-center p-2 rounded-lg transition-colors w-full"
        style={{
          backgroundColor: 'transparent',
          color: 'var(--text-secondary)',
        }}
        title="样式列表"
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
          <Palette className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm">样式列表</span>}
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && !isEditing && (
          <>
            {/* 背景遮罩 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            {/* 样式列表弹窗 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 m-auto z-50 w-full max-w-2xl h-[80vh] bg-white rounded-lg shadow-xl flex flex-col"
              style={{ top: '10%', left: '50%', transform: 'translateX(-50%)' }}
            >
              {/* 标题栏 */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">样式列表</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  title="关闭样式列表"
                  aria-label="关闭样式列表"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* 样式列表 */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-2">
                  {styles.map((style) => (
                    <motion.div
                      key={style.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        style.id === currentStyleId
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                      onClick={() => handleApplyStyle(style.id)}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-800">{style.name}</h3>
                          {style.isDefault && (
                            <span className="text-xs px-2 py-1 bg-gray-200 text-gray-600 rounded">
                              默认
                            </span>
                          )}
                          {style.id === currentStyleId && (
                            <Check className="w-4 h-4 text-green-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(style.updatedAt).toLocaleString('zh-CN')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEdit(style)
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 rounded-lg hover:bg-blue-100 transition-colors"
                          title={style.isDefault ? '复制并编辑' : '编辑'}
                          aria-label={style.isDefault ? '复制并编辑样式' : '编辑样式'}
                        >
                          <Edit2 className="w-4 h-4 text-blue-500" />
                        </motion.button>
                        {!style.isDefault && (
                          <motion.button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDelete(style)
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-lg hover:bg-red-100 transition-colors"
                            title="删除"
                            aria-label="删除样式"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 底部按钮 */}
              <div className="p-4 border-t border-gray-200">
                <motion.button
                  onClick={() => {
                    setEditingStyle({
                      id: `custom-${Date.now()}`,
                      name: '新样式',
                      css: '',
                      createdAt: Date.now(),
                      updatedAt: Date.now(),
                    })
                    setIsEditing(true)
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  创建新样式
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 编辑弹窗 */}
      {isEditing && editingStyle && (
        <StyleEditor
          style={editingStyle}
          onSave={handleSaveEdit}
          onCancel={handleCancelEdit}
        />
      )}
    </>
  )
}
