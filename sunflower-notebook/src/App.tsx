import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, PanelLeft } from 'lucide-react'
import { Sidebar } from './components/Sidebar'
import { Editor } from './components/editor'
import { Preview } from './components/Preview'
import { useNotes } from './hooks/useNotes'
import { exportNoteAsMarkdown } from './utils/fileExport'
import { showAlert, AlertProvider, showConfirm } from './components/CustomAlert'
import type { ConfirmState } from './components/ConfirmDialog'
import { ConfirmProvider as ConfirmProviderComponent } from './components/ConfirmDialog'

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [showEditor, setShowEditor] = useState(true)
  const [showPreview, setShowPreview] = useState(true)
  const {
    notes,
    currentNoteId,
    currentNote,
    searchQuery,
    setSearchQuery,
    createNote,
    deleteNote,
    updateNoteContent,
    selectNote,
    importNote,
  } = useNotes()

  // 管理编辑器内容状态
  const [editorContent, setEditorContent] = useState('')

  // 当当前笔记改变时，更新编辑器内容
  useEffect(() => {
    if (currentNote) {
      setEditorContent(currentNote.content)
    } else {
      setEditorContent('')
    }
  }, [currentNote])

  // 隐藏编辑器时，确保预览区是可见的
  const handleHideEditor = () => {
    if (showPreview) {
      setShowEditor(false)
    } else {
      setShowPreview(true)
      setShowEditor(false)
    }
  }

  // 隐藏预览区时，确保编辑器是可见的
  const handleHidePreview = () => {
    if (showEditor) {
      setShowPreview(false)
    } else {
      setShowEditor(true)
      setShowPreview(false)
    }
  }

  // 更新 saveNote 函数以保存编辑器内容
  const handleSaveNote = () => {
    if (currentNoteId && currentNote) {
      updateNoteContent(currentNoteId, editorContent)
      showAlert(`笔记 "${currentNote.title}" 已保存！`, 'success')
    } else {
      showAlert('没有选中的笔记', 'error')
    }
  }

  // 导出笔记为 Markdown 文件
  const handleExportNote = () => {
    if (currentNote) {
      exportNoteAsMarkdown({
        title: currentNote.title,
        content: editorContent
      })
      showAlert(`笔记 "${currentNote.title}" 已导出为 Markdown 文件！`, 'success')
    } else {
      showAlert('没有选中的笔记，无法导出', 'error')
    }
  }

  // 当编辑器内容变化时，更新笔记内容
  const handleEditorChange = (content: string) => {
    setEditorContent(content)
    if (currentNoteId) {
      updateNoteContent(currentNoteId, content)
    }
  }

  return (
    <motion.div 
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      initial={false}
      animate={{
        backgroundColor: 'var(--bg-primary)',
      }}
      transition={{
        duration: 0.4,
        ease: "easeInOut"
      }}
    >
      <motion.div 
        className="flex h-screen"
        layout
        transition={{
          duration: 0.3,
          ease: "easeInOut"
        }}
      >
        {/* 左侧可展开/收起的工具栏 */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          notes={notes}
          currentNoteId={currentNoteId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCreateNote={createNote}
          onSaveNote={handleSaveNote}
          onExportNote={handleExportNote}
          onImportNote={importNote}
          onDeleteNote={async () => {
            if (currentNoteId && currentNote) {
              const confirmed = await showConfirm(
                '删除笔记',
                `确定要删除笔记 "${currentNote.title}" 吗？此操作不可恢复。`
              )
              if (confirmed) {
                deleteNote(currentNoteId)
                showAlert(`笔记 "${currentNote.title}" 已删除`, 'info')
              }
            }
          }}
          onSelectNote={selectNote}
        />

        {/* 编辑器区域 */}
        <motion.div 
          className="flex flex-col min-w-0 relative"
          style={{ 
            width: showEditor && showPreview ? '50%' : showEditor ? '100%' : '0',
            display: showEditor ? 'flex' : 'none'
          }}
          layout
          transition={{
            duration: 0.3,
            ease: "easeInOut"
          }}
        >
          <div className="p-3 border-b flex items-center justify-between" style={{ 
            borderColor: 'var(--border-light)',
            backgroundColor: 'var(--bg-sidebar)'
          }}>
            <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              编辑器 - {currentNote?.title || '无标题'}
            </h3>
            <div className="flex gap-2">
              {!showPreview && (
                <motion.button
                  onClick={() => setShowPreview(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg hover:bg-black/10 transition-colors"
                  title="显示预览区"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Eye className="w-4 h-4" />
                </motion.button>
              )}
              {showEditor && (
                <motion.button
                  onClick={handleHideEditor}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg hover:bg-black/10 transition-colors"
                  title="收起编辑器"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <PanelLeft className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            {currentNote ? (
              <Editor
                value={editorContent}
                onChange={handleEditorChange}
                onSave={handleSaveNote}
              />
            ) : (
              <div className="h-full flex items-center justify-center" style={{ 
                backgroundColor: 'var(--bg-editor)',
                color: 'var(--text-secondary)'
              }}>
                <p>请选择一个笔记进行编辑</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* 分界线 */}
        {showEditor && showPreview && (
          <div 
            className="w-1 cursor-col-resize hover:bg-green-500 transition-colors"
            style={{ backgroundColor: 'var(--border-light)' }}
            title="拖动调整（功能待实现）"
          />
        )}

        {/* 预览区域 */}
        <motion.div 
          className="flex flex-col min-w-0 relative"
          style={{ 
            width: showEditor && showPreview ? '50%' : showPreview ? '100%' : '0',
            display: showPreview ? 'flex' : 'none'
          }}
          layout
          transition={{
            duration: 0.3,
            ease: "easeInOut"
          }}
        >
          <div className="p-3 border-b flex items-center justify-between" style={{ 
            borderColor: 'var(--border-light)',
            backgroundColor: 'var(--bg-sidebar)'
          }}>
            <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>预览</h3>
            <div className="flex gap-2">
              {!showEditor && (
                <motion.button
                  onClick={() => setShowEditor(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg hover:bg-black/10 transition-colors"
                  title="显示编辑器"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <PanelLeft className="w-4 h-4" />
                </motion.button>
              )}
              {showPreview && (
                <motion.button
                  onClick={handleHidePreview}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg hover:bg-black/10 transition-colors"
                  title="隐藏预览区"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <EyeOff className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <Preview content={editorContent} />
          </div>
        </motion.div>
      </motion.div>
      <AlertProvider />
      <ConfirmProviderComponent />
    </motion.div>
  )
}

export default App
