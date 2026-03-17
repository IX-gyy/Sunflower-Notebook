export interface Note {
  id: string
  title: string
  content: string
  createdAt: number
  updatedAt: number
}

export const STORAGE_KEY = 'sunflower-notes'

export function generateNoteId(): string {
  return `note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function loadNotesFromStorage(): Note[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load notes from storage:', error)
  }
  return []
}

export function saveNotesToStorage(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch (error) {
    console.error('Failed to save notes to storage:', error)
  }
}

export function createDefaultNote(): Note {
  const now = Date.now()
  return {
    id: generateNoteId(),
    title: '无标题',
    content: '',
    createdAt: now,
    updatedAt: now,
  }
}

export function sortNotesByUpdatedAt(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => b.updatedAt - a.updatedAt)
}

export function filterNotesByTitle(notes: Note[], query: string): Note[] {
  if (!query.trim()) {
    return notes
  }
  const lowerQuery = query.toLowerCase()
  return notes.filter((note) =>
    note.title.toLowerCase().includes(lowerQuery)
  )
}
