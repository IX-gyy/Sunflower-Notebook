import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { solarizedlight } from 'react-syntax-highlighter/dist/esm/styles/prism'

interface PreviewProps {
  content: string
}

export function Preview({ content }: PreviewProps) {
  return (
    <div 
      className="h-full overflow-y-auto"
      data-preview-container
      style={{ 
        backgroundColor: 'var(--bg-preview)',
        color: 'var(--text-primary)',
      }}
    >
      <div className="prose max-w-none p-4 markdown-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            // 代码块渲染 - 使用 solarizedlight 主题，更适合黄色背景
            code({ node, inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline && match ? (
                <SyntaxHighlighter
                  style={solarizedlight}
                  language={match[1]}
                  PreTag="div"
                  className="rounded-lg my-4"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code 
                  className="px-1.5 py-0.5 rounded text-sm" 
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--accent-dark)',
                  }}
                  {...props}
                >
                  {children}
                </code>
              )
            },
            // 链接渲染
            a({ node, ...props }: any) {
              return (
                <a
                  className="underline"
                  style={{ color: 'var(--accent-primary)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent-hover)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--accent-primary)'
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...props}
                />
              )
            },
            // 表格渲染
            table({ node, ...props }: any) {
              return (
                <div className="overflow-x-auto my-4">
                  <table
                    className="min-w-full"
                    style={{
                      border: '1px solid var(--border-light)',
                    }}
                    {...props}
                  />
                </div>
              )
            },
            th({ node, ...props }: any) {
              return (
                <th
                  className="px-4 py-2 text-left font-semibold"
                  style={{
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                  {...props}
                />
              )
            },
            td({ node, ...props }: any) {
              return (
                <td
                  className="px-4 py-2"
                  style={{
                    border: '1px solid var(--border-light)',
                    color: 'var(--text-primary)',
                  }}
                  {...props}
                />
              )
            },
            // 引用块渲染
            blockquote({ node, ...props }: any) {
              return (
                <blockquote
                  className="pl-4 my-4 italic"
                  style={{
                    borderLeft: '4px solid var(--accent-primary)',
                    color: 'var(--text-secondary)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                  {...props}
                />
              )
            },
            // 列表渲染
            ul({ node, ...props }: any) {
              return (
                <ul
                  className="list-disc list-outside ml-6 my-4 space-y-1"
                  {...props}
                />
              )
            },
            ol({ node, ...props }: any) {
              return (
                <ol
                  className="list-decimal list-outside ml-6 my-4 space-y-1"
                  {...props}
                />
              )
            },
            li({ node, ...props }: any) {
              return (
                <li
                  className="pl-1"
                  style={{ color: 'var(--text-primary)' }}
                  {...props}
                />
              )
            },
            // 标题渲染
            h1({ node, ...props }: any) {
              return (
                <h1
                  className="text-3xl font-bold mt-6 mb-4 pb-2 border-b"
                  style={{
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-light)',
                  }}
                  {...props}
                />
              )
            },
            h2({ node, ...props }: any) {
              return (
                <h2
                  className="text-2xl font-semibold mt-5 mb-3"
                  style={{ color: 'var(--text-primary)' }}
                  {...props}
                />
              )
            },
            h3({ node, ...props }: any) {
              return (
                <h3
                  className="text-xl font-semibold mt-4 mb-2"
                  style={{ color: 'var(--text-primary)' }}
                  {...props}
                />
              )
            },
            h4({ node, ...props }: any) {
              return (
                <h4
                  className="text-lg font-semibold mt-3 mb-1"
                  style={{ color: 'var(--text-primary)' }}
                  {...props}
                />
              )
            },
            // 段落渲染
            p({ node, ...props }: any) {
              return (
                <p
                  className="my-3"
                  style={{ color: 'var(--text-primary)' }}
                  {...props}
                />
              )
            },
            // 图片渲染
            img({ node, ...props }: any) {
              return (
                <img
                  className="max-w-full h-auto rounded-lg my-4"
                  style={{ boxShadow: 'var(--shadow-md)' }}
                  {...props}
                />
              )
            },
            // 水平线渲染
            hr({ node, ...props }: any) {
              return (
                <hr
                  className="my-6"
                  style={{ borderColor: 'var(--border-light)' }}
                  {...props}
                />
              )
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  )
}
