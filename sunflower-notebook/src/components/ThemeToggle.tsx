import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

interface ThemeToggleProps {
  isCollapsed?: boolean
}

export function ThemeToggle({ isCollapsed = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="flex items-center justify-center p-2 rounded-lg w-full"
      style={{
        backgroundColor: 'transparent',
        color: 'var(--text-secondary)',
      }}
      title={theme === 'light' ? '切换到暗色主题' : '切换到亮色主题'}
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
      layout
      animate={{
        backgroundColor: 'transparent',
        transition: { duration: 0.3 }
      }}
    >
      <motion.div
        initial={false}
        animate={{
          rotate: theme === 'light' ? 0 : 180,
          scale: theme === 'light' ? 1 : 1.2,
        }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 20,
          duration: 0.4 
        }}
      >
        {theme === 'light' ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </motion.div>
      {!isCollapsed && (
        <motion.span
          key={theme} // 切换主题时重新渲染
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="ml-2 text-sm"
          style={{ color: 'var(--text-primary)' }}
        >
          {theme === 'light' ? '亮色主题' : '暗色主题'}
        </motion.span>
      )}
    </motion.button>
  )
}
