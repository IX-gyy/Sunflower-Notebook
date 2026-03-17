/**
 * 文件下载工具
 */

/**
 * 下载文本内容为文件
 * @param content 文件内容
 * @param filename 文件名
 * @param mimeType MIME 类型，默认为 Markdown
 */
export function downloadFile(
  content: string,
  filename: string,
  mimeType: string = 'text/markdown;charset=utf-8'
): void {
  // 创建 Blob
  const blob = new Blob([content], { type: mimeType })
  
  // 创建下载链接
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  
  // 设置链接属性
  link.href = url
  link.download = filename
  
  // 触发下载
  document.body.appendChild(link)
  link.click()
  
  // 清理
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * 将笔记导出为 Markdown 文件
 * @param note 笔记对象
 */
export function exportNoteAsMarkdown(note: { title: string; content: string }): void {
  // 清理标题中的非法文件名字符
  const safeTitle = note.title.replace(/[<>:"/\\|？*]/g, '').trim() || '无标题'
  const filename = `${safeTitle}.md`
  
  downloadFile(note.content, filename)
}

/**
 * 读取 Markdown 文件内容
 * @param file Markdown 文件
 * @returns Promise 包含文件名和内容
 */
export function readMarkdownFile(file: File): Promise<{ filename: string; content: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const content = e.target?.result as string
      // 移除 .md 或 .markdown 后缀获取标题
      let filename = file.name
      if (filename.toLowerCase().endsWith('.md')) {
        filename = filename.slice(0, -3)
      } else if (filename.toLowerCase().endsWith('.markdown')) {
        filename = filename.slice(0, -9)
      }
      resolve({ filename, content })
    }
    
    reader.onerror = () => {
      reject(new Error('读取文件失败'))
    }
    
    reader.readAsText(file, 'utf-8')
  })
}
