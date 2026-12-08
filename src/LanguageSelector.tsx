import { useTranslation } from 'react-i18next'

const locales = [
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
]

export default function LanguageSelector() {
  const { t, i18n } = useTranslation()

  const changeLanguage = (locale: string) => {
    void i18n.changeLanguage(locale)
    localStorage.setItem('wedding-locale', locale)
  }

  return (
    <div className="languages" role="group" aria-label={t('languageSelector')}>
      {locales.map((locale) => (
        <button
          key={locale.code}
          type="button"
          className={i18n.language === locale.code ? 'active' : ''}
          aria-label={locale.label}
          aria-pressed={i18n.language === locale.code}
          onClick={() => changeLanguage(locale.code)}
        >
          {locale.code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
