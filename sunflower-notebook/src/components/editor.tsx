import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CodeMirror from '@uiw/react-codemirror'
import { markdown } from '@codemirror/lang-markdown'
import { EditorView } from '@codemirror/view'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { tags } from '@lezer/highlight'

// 自定义浅色语法高亮
const customHighlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: '#708' },
  { tag: tags.comment, color: '#940', fontStyle: 'italic' },
  { tag: tags.string, color: '#a11' },
  { tag: tags.number, color: '#164' },
  { tag: tags.bool, color: '#164' },
  { tag: tags.null, color: '#616' },
  { tag: tags.operator, color: '#451' },
  { tag: tags.propertyName, color: '#00c' },
])

interface EditorProps {
  value: string
  onChange: (value: string) => void
  onSave: () => void
}

export function Editor({ value, onChange, onSave }: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [prevValue, setPrevValue] = useState(value)
  const [isChanging, setIsChanging] = useState(false)

  // 检测内容变化，触发动画
  useEffect(() => {
    if (value !== prevValue) {
      setIsChanging(true)
      const timer = setTimeout(() => {
        setIsChanging(false)
      }, 300) // 动画持续时间
      setPrevValue(value)
      return () => clearTimeout(timer)
    }
  }, [value, prevValue])

  // 自定义主题扩展，设置字体和颜色
  const customTheme = EditorView.theme({
    '&': {
      fontSize: '16px',
      lineHeight: '24px',
      fontFamily: '"Microsoft YaHei", "微软雅黑", system-ui, sans-serif',
      color: '#000000 !important',
      backgroundColor: '#FFFFFF !important',
      height: '100%',
    },
    '.cm-content': {
      padding: '16px 0',
      fontFamily: '"Microsoft YaHei", "微软雅黑", system-ui, sans-serif',
      color: '#000000 !important',
    },
    '.cm-line': {
      padding: '0 16px',
    },
    '.cm-scroller': {
      overflow: 'auto',
      fontFamily: '"Microsoft YaHei", "微软雅黑", system-ui, sans-serif',
      backgroundColor: '#FFFFFF !important',
    },
    '.cm-gutters': {
      backgroundColor: '#FFFDE7 !important',
      color: '#757575 !important',
      border: 'none',
    },
    '.cm-activeLine': {
      backgroundColor: 'var(--accent-light)',
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'var(--accent-light)',
      color: 'var(--accent-dark)',
    },
    '.cm-editor': {
      backgroundColor: '#FFFFFF !important',
    },
    '.cm-cursor': {
      borderLeftColor: '#000000 !important',
    },
    '.cm-selectionBackground': {
      backgroundColor: 'rgba(139, 195, 74, 0.3) !important',
    },
  })

  const handleChange = useCallback(
    (val: string) => {
      onChange(val)
    },
    [onChange]
  )

  // 监听 Ctrl/Cmd + S 快捷键保存
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        onSave()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onSave])

  return (
    <motion.div
      ref={editorRef}
      className="h-full w-full"
      style={{
        fontFamily: '"Microsoft YaHei", "微软雅黑", system-ui, sans-serif',
        backgroundColor: '#FFFFFF !important',
      }}
      animate={{
        opacity: isChanging ? 0.7 : 1,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut"
      }}
    >
      <CodeMirror
        value={value}
        height="100%"
        extensions={[markdown(), customTheme, syntaxHighlighting(customHighlightStyle)]}
        onChange={handleChange}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          indentOnInput: true,
        }}
        className="w-full h-full [&_.cm-editor]:h-full [&_.cm-editor_.cm-scroller]:overflow-auto [&_.cm-editor]:bg-white"
      />
    </motion.div>
  )
}
