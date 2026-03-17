import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ConfirmDialogProps {
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ title, message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {/* 背景遮罩 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
        onClick={onCancel}
      >
        {/* 对话框 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 标题栏 */}
          <div className="flex items-center justify-between p-4 border-b border-red-100 bg-red-50">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <h3 className="text-lg font-semibold text-red-800">{title}</h3>
            </div>
            <button
              onClick={onCancel}
              className="p-1 rounded-full hover:bg-red-100 transition-colors text-red-500"
              title="关闭"
              aria-label="关闭对话框"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 内容 */}
          <div className="p-6">
            <p className="text-gray-700">{message}</p>
          </div>

          {/* 按钮 */}
          <div className="flex justify-end gap-3 p-4 bg-gray-50">
            <motion.button
              onClick={onCancel}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              取消
            </motion.button>
            <motion.button
              onClick={onConfirm}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
            >
              删除
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// 全局 confirm 函数
export interface ConfirmState {
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
}

const confirmListeners = new Set<(confirm: ConfirmState | null) => void>()

export function showConfirm(title: string, message: string): Promise<boolean> {
  return new Promise((resolve) => {
    const handleConfirm = () => {
      confirmListeners.forEach(listener => listener(null))
      resolve(true)
    }

    const handleCancel = () => {
      confirmListeners.forEach(listener => listener(null))
      resolve(false)
    }

    confirmListeners.forEach(listener => {
      listener({ title, message, onConfirm: handleConfirm, onCancel: handleCancel })
    })
  })
}

// Confirm Provider 组件
export function ConfirmProvider() {
  const [currentConfirm, setCurrentConfirm] = useState<ConfirmState | null>(null)

  useEffect(() => {
    const listener = (confirm: ConfirmState | null) => {
      setCurrentConfirm(confirm)
    }
    confirmListeners.add(listener)
    return () => {
      confirmListeners.delete(listener)
    }
  }, [])

  if (!currentConfirm) return null

  return (
    <ConfirmDialog
      title={currentConfirm.title}
      message={currentConfirm.message}
      onConfirm={currentConfirm.onConfirm}
      onCancel={currentConfirm.onCancel}
    />
  )
}
