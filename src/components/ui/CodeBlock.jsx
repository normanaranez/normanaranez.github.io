import { Highlight, themes } from 'prism-react-renderer'
import { useTheme } from '../../hooks/useTheme'

/** Syntax-highlighted code. Lazy-loaded by FeaturedProject so Prism stays out of the main bundle. */
export default function CodeBlock({ code, language = 'jsx' }) {
  const { theme } = useTheme()
  return (
    <Highlight code={code.trim()} language={language} theme={theme === 'dark' ? themes.nightOwl : themes.github}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={`${className} overflow-x-auto p-4 font-mono text-[0.8125rem] leading-6 sm:p-5`}
          style={{ ...style, background: 'transparent' }}
          tabIndex={0}
          aria-label="Usage example"
        >
          {tokens.map((line, i) => (
            <div key={i} {...getLineProps({ line })}>
              <span aria-hidden className="mr-4 inline-block w-5 select-none text-right text-ink-soft/70">
                {i + 1}
              </span>
              {line.map((token, key) => (
                <span key={key} {...getTokenProps({ token })} />
              ))}
            </div>
          ))}
        </pre>
      )}
    </Highlight>
  )
}
