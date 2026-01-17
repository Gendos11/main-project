import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleTheme } from '../../features/theme/model/themeSlice'

export default function ToggleTheme() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.theme.current)
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? 'theme-toggle--dark' : ''}`}
      onClick={() => dispatch(toggleTheme())}
      aria-label="Toggle theme"
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb" />
      </span>
      <span className="theme-toggle__label">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  )
}
