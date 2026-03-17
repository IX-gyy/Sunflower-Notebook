import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { StyleLibraryManager } from '../utils/styleLibraryManager'

export type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  importedStyle: string | null
  setImportedStyle: (css: string | null) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
}

export function ThemeProvider({ children, defaultTheme = 'light' }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null
    return savedTheme || defaultTheme
  })

  const [importedStyle, setImportedStyleState] = useState<string | null>(null)

  // 初始化时加载当前样式
  useEffect(() => {
    const currentStyleId = StyleLibraryManager.getCurrentStyleId()
    StyleLibraryManager.applyStyle(currentStyleId)
    const currentStyle = StyleLibraryManager.getStyleById(currentStyleId)
    if (currentStyle) {
      setImportedStyleState(currentStyle.css)
    }
  }, [])

  // 当主题改变时，更新到 localStorage 和 DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const setImportedStyle = (css: string | null) => {
    setImportedStyleState(css)
    if (css) {
      // 将样式注入到预览区
      const styleId = StyleLibraryManager.getPreviewStyleId()
      const existingStyle = document.getElementById(styleId)
      if (existingStyle) {
        existingStyle.textContent = css
      } else {
        const styleElement = document.createElement('style')
        styleElement.id = styleId
        styleElement.textContent = css
        const previewContainer = document.querySelector('[data-preview-container]')
        if (previewContainer) {
          previewContainer.appendChild(styleElement)
        } else {
          document.head.appendChild(styleElement)
        }
      }
    } else {
      const existingStyle = document.getElementById(StyleLibraryManager.getPreviewStyleId())
      if (existingStyle) {
        existingStyle.remove()
      }
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        importedStyle,
        setImportedStyle,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
