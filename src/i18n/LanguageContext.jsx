import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import en from './en'
import fr from './fr'
import { LANGUAGES } from './languages'

const DICTIONARIES = { en, fr }
const STORAGE_KEY = 'lang'

function detectInitialLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(stored)) return stored
  } catch {
    // localStorage can throw in private mode; fall through to the browser language
  }
  const browser = (navigator.language || 'en').toLowerCase()
  return browser.startsWith('fr') ? 'fr' : 'en'
}

function lookup(dict, key) {
  return key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict)
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage failures
    }
  }, [lang])

  const setLang = useCallback((next) => {
    if (LANGUAGES.includes(next)) setLangState(next)
  }, [])

  // t('hero.sub') → string in the active language, falling back to English,
  // then to the key itself so a missing entry is visible rather than blank.
  // `{name}` placeholders are filled from `vars`.
  const t = useCallback(
    (key, vars) => {
      let value = lookup(DICTIONARIES[lang], key)
      if (value === undefined) value = lookup(en, key)
      if (value === undefined) return key
      if (typeof value === 'string' && vars) {
        return value.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? vars[name] : `{${name}}`))
      }
      return value
    },
    [lang]
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

LanguageProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
