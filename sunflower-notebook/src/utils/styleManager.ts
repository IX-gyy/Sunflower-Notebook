/**
 * 样式管理器 - 管理自定义样式的注入和移除
 */
export class StyleManager {
  private static readonly IMPORTED_STYLE_ID = 'imported-custom-style'
  private static readonly CUSTOM_STYLE_ID = 'user-custom-style'
  private static readonly STORAGE_KEY = 'userCustomStyle'

  /**
   * 注入自定义样式
   * @param css - CSS 字符串
   * @param styleId - 样式标签 ID
   */
  static injectStyle(css: string, styleId: string = this.CUSTOM_STYLE_ID): void {
    // 移除已存在的样式
    this.removeStyle(styleId)

    // 创建新的 style 标签
    const style = document.createElement('style')
    style.id = styleId
    style.textContent = css
    document.head.appendChild(style)
  }

  /**
   * 移除自定义样式
   * @param styleId - 样式标签 ID
   */
  static removeStyle(styleId: string = this.CUSTOM_STYLE_ID): void {
    const existingStyle = document.getElementById(styleId)
    if (existingStyle) {
      existingStyle.remove()
    }
  }

  /**
   * 保存自定义样式到 localStorage
   * @param css - CSS 字符串
   */
  static saveCustomStyle(css: string): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, css)
    } catch (error) {
      console.error('保存自定义样式失败:', error)
    }
  }

  /**
   * 从 localStorage 加载自定义样式
   * @returns CSS 字符串
   */
  static loadCustomStyle(): string {
    try {
      return localStorage.getItem(this.STORAGE_KEY) || ''
    } catch (error) {
      console.error('加载自定义样式失败:', error)
      return ''
    }
  }

  /**
   * 清除保存的自定义样式
   */
  static clearCustomStyle(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY)
    } catch (error) {
      console.error('清除自定义样式失败:', error)
    }
  }

  /**
   * 应用保存的自定义样式
   */
  static applySavedCustomStyle(): void {
    const css = this.loadCustomStyle()
    if (css) {
      this.injectStyle(css)
    }
  }

  /**
   * 从文件读取 CSS 内容
   * @param file - CSS 文件
   * @returns Promise<string> CSS 字符串
   */
  static async readStyleFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        resolve(content)
      }
      reader.onerror = (e) => {
        reject(e)
      }
      reader.readAsText(file)
    })
  }

  /**
   * 注入导入的样式
   * @param css - CSS 字符串
   */
  static injectImportedStyle(css: string): void {
    this.injectStyle(css, this.IMPORTED_STYLE_ID)
  }

  /**
   * 移除导入的样式
   */
  static removeImportedStyle(): void {
    this.removeStyle(this.IMPORTED_STYLE_ID)
  }
}
