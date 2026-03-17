import { useState, useEffect, useCallback } from 'react'
import type { Note } from '../types/note'
import {
  loadNotesFromStorage,
  saveNotesToStorage,
  createDefaultNote,
  generateNoteId,
} from '../types/note'

interface UseNotesReturn {
  notes: Note[]
  currentNoteId: string | null
  currentNote: Note | null
  searchQuery: string
  setSearchQuery: (query: string) => void
  createNote: () => void
  deleteNote: (id: string) => void
  updateNoteContent: (id: string, content: string) => void
  selectNote: (id: string) => void
  saveNote: () => void
  importNote: (file: File) => Promise<void>
}

export function useNotes(): UseNotesReturn {
  const [notes, setNotes] = useState<Note[]>([])
  const [currentNoteId, setCurrentNoteId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [hasInitialized, setHasInitialized] = useState(false)

  // 初始化时从 localStorage 加载笔记
  useEffect(() => {
    const storedNotes = loadNotesFromStorage()
    if (storedNotes.length > 0) {
      setNotes(storedNotes)
      setCurrentNoteId(storedNotes[0].id)
    } else {
      const defaultNote = createDefaultNote()
      setNotes([defaultNote])
      setCurrentNoteId(defaultNote.id)
      saveNotesToStorage([defaultNote])
    }
    setHasInitialized(true)
  }, [])

  // 获取当前选中的笔记
  const currentNote = notes.find((note) => note.id === currentNoteId) || null

  // 创建笔记
  const createNote = useCallback(() => {
    setNotes((prevNotes) => {
      const noteNumber = prevNotes.length + 1
      const now = Date.now()
      const newNote: Note = {
        id: generateNoteId(),
        title: `笔记 ${noteNumber}`,
        content: '',
        createdAt: now,
        updatedAt: now,
      }
      const newNotes = [newNote, ...prevNotes]
      saveNotesToStorage(newNotes)
      setCurrentNoteId(newNote.id)
      return newNotes
    })
  }, [])

  // 删除笔记
  const deleteNote = useCallback((id: string) => {
    setNotes((prevNotes) => {
      const newNotes = prevNotes.filter((note) => note.id !== id)
      
      // 如果删除后列表为空，创建新笔记
      if (newNotes.length === 0) {
        const defaultNote = createDefaultNote()
        saveNotesToStorage([defaultNote])
        setCurrentNoteId(defaultNote.id)
        return [defaultNote]
      }
      
      // 如果删除的是当前选中的笔记，切换到第一个笔记
      if (id === currentNoteId && newNotes.length > 0) {
        setCurrentNoteId(newNotes[0].id)
      }
      
      saveNotesToStorage(newNotes)
      return newNotes
    })
  }, [currentNoteId])

  // 更新笔记内容
  const updateNoteContent = useCallback((id: string, content: string) => {
    setNotes((prevNotes) => {
      const newNotes = prevNotes.map((note) =>
        note.id === id
          ? { ...note, content, updatedAt: Date.now() }
          : note
      )
      saveNotesToStorage(newNotes)
      return newNotes
    })
  }, [])

  // 选择笔记
  const selectNote = useCallback((id: string) => {
    setCurrentNoteId(id)
  }, [])

  // 保存笔记（模拟）
  const saveNote = useCallback(() => {
    if (currentNote) {
      alert(`笔记 "${currentNote.title}" 已保存！\n\n内容：\n${currentNote.content || '(空)'}`)
    } else {
      alert('没有选中的笔记')
    }
  }, [currentNote])

  // 导入笔记
  const importNote = useCallback(async (file: File) => {
    try {
      const { readMarkdownFile } = await import('../utils/fileExport')
      const { filename, content } = await readMarkdownFile(file)
      
      setNotes((prevNotes) => {
        const now = Date.now()
        // 检查是否已存在同名笔记
        const existingNote = prevNotes.find(note => note.title === filename)
        
        let newNotes: Note[]
        let noteId: string
        
        if (existingNote) {
          // 如果已存在同名笔记，询问是否覆盖
          const shouldOverwrite = confirm(`已存在名为"${filename}"的笔记，是否覆盖？\n点击"确定"覆盖，点击"取消"创建新笔记。`)
          if (shouldOverwrite) {
            // 覆盖现有笔记
            newNotes = prevNotes.map(note => 
              note.id === existingNote.id
                ? { ...note, content, updatedAt: now }
                : note
            )
            noteId = existingNote.id
          } else {
            // 创建新笔记，添加序号
            let newTitle = `${filename} (1)`
            let counter = 1
            while (prevNotes.some(note => note.title === newTitle)) {
              counter++
              newTitle = `${filename} (${counter})`
            }
            const newNote: Note = {
              id: generateNoteId(),
              title: newTitle,
              content,
              createdAt: now,
              updatedAt: now,
            }
            newNotes = [newNote, ...prevNotes]
            noteId = newNote.id
          }
        } else {
          // 创建新笔记
          const newNote: Note = {
            id: generateNoteId(),
            title: filename,
            content,
            createdAt: now,
            updatedAt: now,
          }
          newNotes = [newNote, ...prevNotes]
          noteId = newNote.id
        }
        
        saveNotesToStorage(newNotes)
        setCurrentNoteId(noteId)
        return newNotes
      })
    } catch (error) {
      console.error('导入笔记失败:', error)
      alert('导入笔记失败，请确保文件是有效的 Markdown 文件')
    }
  }, [])

  return {
    notes,
    currentNoteId,
    currentNote,
    searchQuery,
    setSearchQuery,
    createNote,
    deleteNote,
    updateNoteContent,
    selectNote,
    saveNote,
    importNote,
  }
}
