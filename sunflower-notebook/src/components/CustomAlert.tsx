import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import { useEffect, useState } from 'react'

type AlertType = 'success' | 'error' | 'info'

interface CustomAlertProps {
  message: string
  type?: AlertType
  duration?: number
  onClose: () => void
}

const alertConfig = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-50',
    borderColor: 'border-green-500',
    textColor: 'text-green-800',
    iconColor: 'text-green-500',
  },
  error: {
    icon: AlertCircle,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-500',
    textColor: 'text-red-800',
    iconColor: 'text-red-500',
  },
  info: {
    icon: Info,
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-500',
    textColor: 'text-blue-800',
    iconColor: 'text-blue-500',
  },
}

export function CustomAlert({ message, type = 'info', duration = 3000, onClose }: CustomAlertProps) {
  const config = alertConfig[type]
  const Icon = config.icon

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg border-l-4 ${config.borderColor} ${config.bgColor}`}
      >
        <Icon className={`w-6 h-6 ${config.iconColor}`} />
        <p className={`text-sm font-medium ${config.textColor} max-w-md`}>{message}</p>
        <button
          onClick={onClose}
          className={`ml-2 p-1 rounded-full hover:bg-black/10 transition-colors ${config.textColor}`}
          title="关闭"
          aria-label="关闭提示"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

// 全局 alert 函数
interface AlertState {
  message: string
  type: AlertType
  id: number
}

let alertId = 0
const alertListeners = new Set<(alert: AlertState | null) => void>()

export function showAlert(message: string, type: AlertType = 'info', duration?: number) {
  const id = alertId++
  alertListeners.forEach(listener => {
    listener({ message, type, id })
  })

  // 自动关闭
  setTimeout(() => {
    alertListeners.forEach(listener => {
      listener(null)
    })
  }, duration || 3000)
}

// Alert Provider 组件
export function AlertProvider() {
  const [currentAlert, setCurrentAlert] = useState<AlertState | null>(null)

  useEffect(() => {
    const listener = (alert: AlertState | null) => {
      setCurrentAlert(alert)
    }
    alertListeners.add(listener)
    return () => {
      alertListeners.delete(listener)
    }
  }, [])

  if (!currentAlert) return null

  return (
    <CustomAlert
      message={currentAlert.message}
      type={currentAlert.type}
      onClose={() => setCurrentAlert(null)}
    />
  )
}

// 重写全局 alert 函数
const originalAlert = window.alert
window.alert = (message: string) => {
  showAlert(message, 'info')
}

// 导出 showConfirm 函数（重新导出）
export { showConfirm } from './ConfirmDialog'
