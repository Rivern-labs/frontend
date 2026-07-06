import { useTheme } from '../context/ThemeContext'
import { IconMoon, IconSun } from './icons'

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={
        compact
          ? 'flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06] dark:hover:text-ink-d'
          : 'flex w-full items-center gap-3 rounded-lg px-3 py-[7px] text-[13.5px] text-muted transition-colors hover:bg-black/[0.04] hover:text-ink dark:text-muted-d dark:hover:bg-white/[0.06] dark:hover:text-ink-d'
      }
    >
      <span className="relative flex h-[17px] w-[17px] items-center justify-center">
        {isDark ? <IconSun width={17} height={17} /> : <IconMoon width={17} height={17} />}
      </span>
      {!compact && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  )
}
