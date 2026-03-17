/**
 * 样式配置类型
 */
export interface StyleConfig {
  id: string
  name: string
  css: string
  isDefault?: boolean
  createdAt: number
  updatedAt: number
}

/**
 * 样式管理器 - 管理多个样式配置
 */
export class StyleLibraryManager {
  private static readonly STORAGE_KEY = 'styleLibrary'
  private static readonly CURRENT_STYLE_KEY = 'currentStyleId'
  private static readonly PREVIEW_STYLE_ID = 'preview-custom-style'

  // 默认样式
  private static readonly DEFAULT_STYLES: StyleConfig[] = [
    {
      id: 'default-light',
      name: '默认浅色',
      css: `/* 默认亮色主题样式 - 黄色底、绿色点缀 */
.markdown-body {
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  color: #2c3e50;
  background-color: #FDF5E6; /* 浅黄色底 */
  font-size: 16px;
  line-height: 24px;
  padding: 20px;
}

.markdown-body h1,
.markdown-body h2,
.markdown-body h3,
.markdown-body h4,
.markdown-body h5,
.markdown-body h6 {
  color: #4CAF50; /* 绿色点缀 */
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  font-weight: 600;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 0.3em;
}

.markdown-body h1 { font-size: 2em; }
.markdown-body h2 { font-size: 1.5em; }
.markdown-body h3 { font-size: 1.25em; }
.markdown-body h4 { font-size: 1.1em; }

.markdown-body p {
  margin: 1em 0;
}

.markdown-body code {
  background-color: #f5f5f5;
  color: #333;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9em;
  border: 1px solid #eaeaea;
}

.markdown-body pre {
  background-color: #f5f5f5;
  color: #333;
  padding: 16px;
  border-radius: 8px;
  overflow: auto;
  border: 1px solid #e0e0e0;
  margin: 1.2em 0;
}

.markdown-body pre code {
  background-color: transparent;
  color: inherit;
  padding: 0;
  border: none;
}

.markdown-body blockquote {
  border-left: 4px solid #4CAF50; /* 绿色边框 */
  padding: 12px 20px;
  margin: 1.5em 0;
  background-color: #f9f9f9;
  color: #555;
  border-radius: 0 8px 8px 0;
  font-style: italic;
}

.markdown-body a {
  color: #4CAF50;
  text-decoration: none;
  border-bottom: 1px solid #4CAF50;
  transition: color 0.2s, border-color 0.2s;
}

.markdown-body a:hover {
  color: #2e7d32; /* 深绿色 */
  border-bottom-color: #2e7d32;
}

.markdown-body strong {
  color: #2c3e50;
  font-weight: 700;
}

.markdown-body em {
  color: #2c3e50;
  font-style: italic;
}

.markdown-body ul,
.markdown-body ol {
  padding-left: 2em;
  margin: 1em 0;
}

.markdown-body li {
  margin: 0.5em 0;
}

.markdown-body hr {
  border: none;
  border-top: 2px solid #4CAF50; /* 绿色点缀 */
  margin: 2em 0;
}

.markdown-body table {
  border-collapse: collapse;
  width: 100%;
  margin: 1.5em 0;
  font-size: 0.95em;
}

.markdown-body table th,
.markdown-body table td {
  border: 1px solid #ddd;
  padding: 10px 15px;
  text-align: left;
}

.markdown-body table th {
  background-color: #4CAF50; /* 绿色点缀 */
  color: white;
  font-weight: 600;
}

.markdown-body table tr:nth-child(even) {
  background-color: #f9f9f9;
}

.markdown-body table tr:hover {
  background-color: #f1f1f1;
}

.markdown-body img {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
      `.trim(),
      isDefault: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: 'default-dark',
      name: '默认深色',
      css: `/* 夜晚样式 - 深色背景，绿色点缀 */
.markdown-body {
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  color: #e0e0e0;
  background-color: #1a1a1a; /* 深灰背景 */
  font-size: 16px;
  line-height: 24px;
  padding: 20px;
}

.markdown-body h1,
.markdown-body h2,
.markdown-body h3,
.markdown-body h4,
.markdown-body h5,
.markdown-body h6 {
  color: #4CAF50; /* 绿色点缀 */
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  font-weight: 600;
  border-bottom: 1px solid #333;
  padding-bottom: 0.3em;
}

.markdown-body h1 { font-size: 2em; }
.markdown-body h2 { font-size: 1.5em; }
.markdown-body h3 { font-size: 1.25em; }
.markdown-body h4 { font-size: 1.1em; }

.markdown-body p {
  margin: 1em 0;
}

.markdown-body code {
  background-color: #2d2d2d;
  color: #f8f8f2;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9em;
  border: 1px solid #3a3a3a;
}

.markdown-body pre {
  background-color: #252526;
  color: #f8f8f2;
  padding: 16px;
  border-radius: 8px;
  overflow: auto;
  border: 1px solid #3a3a3a;
  margin: 1.2em 0;
}

.markdown-body pre code {
  background-color: transparent;
  color: inherit;
  padding: 0;
  border: none;
}

.markdown-body blockquote {
  border-left: 4px solid #4CAF50; /* 绿色边框 */
  padding: 12px 20px;
  margin: 1.5em 0;
  background-color: #252525;
  color: #b0b0b0;
  border-radius: 0 8px 8px 0;
  font-style: italic;
}

.markdown-body a {
  color: #4CAF50;
  text-decoration: none;
  border-bottom: 1px solid #4CAF50;
  transition: color 0.2s, border-color 0.2s;
}

.markdown-body a:hover {
  color: #81c784; /* 更亮的绿色 */
  border-bottom-color: #81c784;
}

.markdown-body strong {
  color: #ffffff;
  font-weight: 700;
}

.markdown-body em {
  color: #f0f0f0;
  font-style: italic;
}

.markdown-body ul,
.markdown-body ol {
  padding-left: 2em;
  margin: 1em 0;
}

.markdown-body li {
  margin: 0.5em 0;
}

.markdown-body hr {
  border: none;
  border-top: 2px solid #4CAF50; /* 绿色点缀 */
  margin: 2em 0;
}

.markdown-body table {
  border-collapse: collapse;
  width: 100%;
  margin: 1.5em 0;
  font-size: 0.95em;
}

.markdown-body table th,
.markdown-body table td {
  border: 1px solid #333;
  padding: 10px 15px;
  text-align: left;
}

.markdown-body table th {
  background-color: #2e7d32; /* 深绿色 */
  color: white;
  font-weight: 600;
}

.markdown-body table tr:nth-child(even) {
  background-color: #252525;
}

.markdown-body table tr:hover {
  background-color: #2a2a2a;
}

.markdown-body img {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
      `.trim(),
      isDefault: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: 'default-simple',
      name: '极简风格',
      css: `
/* 极简风格样式 */
.markdown-body {
  font-family: 'Georgia', serif;
  line-height: 1.8;
  color: #2c2c2c;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.markdown-body h1, .markdown-body h2, .markdown-body h3 {
  color: #1a1a1a;
  font-weight: normal;
  margin-top: 1.5em;
  margin-bottom: 0.5em;
}
.markdown-body code {
  background-color: #f9f9f9;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: 'Consolas', monospace;
  font-size: 0.9em;
}
.markdown-body pre {
  background-color: #fafafa;
  padding: 16px;
  border-radius: 4px;
  overflow: auto;
  border: 1px solid #eee;
}
.markdown-body blockquote {
  border-left: 3px solid #ddd;
  padding-left: 16px;
  color: #888;
  margin: 1em 0;
  font-style: italic;
}
.markdown-body a {
  color: #0066cc;
  text-decoration: none;
  border-bottom: 1px solid #0066cc;
}
.markdown-body a:hover {
  border-bottom-color: transparent;
}
      `.trim(),
      isDefault: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ]

  /**
   * 获取样式 ID（仅影响预览区的样式标签 ID）
   */
  static getPreviewStyleId(): string {
    return this.PREVIEW_STYLE_ID
  }

  /**
   * 从 localStorage 加载样式库
   */
  static loadLibrary(): StyleConfig[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        const userStyles = JSON.parse(stored) as StyleConfig[]
        // 合并默认样式和用户样式
        return [...this.DEFAULT_STYLES, ...userStyles]
      }
    } catch (error) {
      console.error('加载样式库失败:', error)
    }
    return [...this.DEFAULT_STYLES]
  }

  /**
   * 保存样式库到 localStorage（只保存用户样式）
   */
  static saveLibrary(styles: StyleConfig[]): void {
    try {
      const userStyles = styles.filter(s => !s.isDefault)
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userStyles))
    } catch (error) {
      console.error('保存样式库失败:', error)
    }
  }

  /**
   * 添加新样式
   */
  static addStyle(name: string, css: string): StyleConfig {
    const styles = this.loadLibrary()
    const newStyle: StyleConfig = {
      id: `custom-${Date.now()}`,
      name,
      css,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    styles.push(newStyle)
    this.saveLibrary(styles)
    return newStyle
  }

  /**
   * 更新样式
   */
  static updateStyle(id: string, name: string, css: string): StyleConfig | null {
    const styles = this.loadLibrary()
    const index = styles.findIndex(s => s.id === id)
    
    if (index === -1 || styles[index].isDefault) {
      return null
    }

    styles[index] = {
      ...styles[index],
      name,
      css,
      updatedAt: Date.now(),
    }
    
    this.saveLibrary(styles)
    return styles[index]
  }

  /**
   * 删除样式
   */
  static deleteStyle(id: string): boolean {
    const styles = this.loadLibrary()
    const style = styles.find(s => s.id === id)
    
    if (!style || style.isDefault) {
      return false
    }

    const filteredStyles = styles.filter(s => s.id !== id)
    this.saveLibrary(filteredStyles)
    return true
  }

  /**
   * 获取所有样式
   */
  static getAllStyles(): StyleConfig[] {
    return this.loadLibrary()
  }

  /**
   * 根据 ID 获取样式
   */
  static getStyleById(id: string): StyleConfig | undefined {
    const styles = this.getAllStyles()
    return styles.find(s => s.id === id)
  }

  /**
   * 应用样式到预览区
   */
  static applyStyle(styleId: string): boolean {
    const style = this.getStyleById(styleId)
    if (!style) {
      return false
    }

    // 移除已存在的预览区样式
    this.removePreviewStyle()

    // 创建新的 style 标签并注入到预览区容器中
    const styleElement = document.createElement('style')
    styleElement.id = this.PREVIEW_STYLE_ID
    styleElement.textContent = style.css
    
    // 将样式注入到预览区容器而不是 document.head
    const previewContainer = document.querySelector('[data-preview-container]')
    if (previewContainer) {
      previewContainer.appendChild(styleElement)
    } else {
      // 如果找不到预览容器，则注入到 head
      document.head.appendChild(styleElement)
    }

    // 保存当前样式 ID
    localStorage.setItem(this.CURRENT_STYLE_KEY, styleId)
    
    return true
  }

  /**
   * 移除预览区样式
   */
  static removePreviewStyle(): void {
    const existingStyle = document.getElementById(this.PREVIEW_STYLE_ID)
    if (existingStyle) {
      existingStyle.remove()
    }
  }

  /**
   * 获取当前应用的样式 ID
   */
  static getCurrentStyleId(): string {
    const stored = localStorage.getItem(this.CURRENT_STYLE_KEY)
    if (stored) {
      // 验证样式是否存在
      const style = this.getStyleById(stored)
      if (style) {
        return stored
      }
    }
    // 默认使用第一个默认样式
    return this.DEFAULT_STYLES[0].id
  }
}
