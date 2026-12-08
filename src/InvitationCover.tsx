import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Heart } from 'lucide-react'
import LanguageSelector from './LanguageSelector'
import { wedding } from './wedding'
import './invitation.css'

function BotanicalSprig({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 170 260" fill="none" aria-hidden="true">
      <path d="M37 252C55 180 89 112 143 28M52 204C32 177 24 150 25 116M69 163C100 158 120 143 137 119M92 120C70 96 65 72 66 40" stroke="#7d8975" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 203C25 201 12 184 14 169C33 170 47 182 50 203ZM59 184C57 160 70 145 87 144C89 162 78 177 59 184ZM70 161C46 154 36 138 40 122C57 126 69 141 70 161ZM82 140C83 118 98 105 115 108C113 125 101 137 82 140ZM96 118C77 104 74 87 82 73C98 82 102 99 96 118ZM111 94C112 76 126 65 140 68C139 83 126 93 111 94Z" fill="#9ba98f" />
      <circle cx="25" cy="112" r="13" fill="#dfb9b1" /><circle cx="18" cy="104" r="9" fill="#ead1ca" /><circle cx="33" cy="105" r="9" fill="#ead1ca" /><circle cx="25" cy="110" r="4" fill="#b68e78" />
      <circle cx="142" cy="27" r="12" fill="#dfb9b1" /><circle cx="133" cy="21" r="8" fill="#ead1ca" /><circle cx="149" cy="20" r="8" fill="#ead1ca" /><circle cx="141" cy="25" r="4" fill="#b68e78" />
      <circle cx="66" cy="37" r="8" fill="#e8d7c7" /><circle cx="137" cy="116" r="8" fill="#e8d7c7" />
    </svg>
  )
}

export default function InvitationCover({ onOpen }: { onOpen: () => void }) {
  const { t } = useTranslation()
  const [opening, setOpening] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const openInvitation = () => {
    if (opening) return
    setOpening(true)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(onOpen, reducedMotion ? 0 : 1100)
  }

  return (
    <main className={`invitation-cover${opening ? ' is-opening' : ''}`}>
      <div className="cover-language"><LanguageSelector /></div>
      <div className="cover-content">
        <p className="cover-overline">{t('invitation.overline')}</p>
        <div className="cover-ornament" aria-hidden="true"><span />✦<span /></div>
        <p className="cover-prompt">{t('invitation.prompt')}</p>
        <button type="button" className="envelope-button" onClick={openInvitation} aria-label={t('invitation.open')} aria-disabled={opening}>
          <BotanicalSprig className="cover-sprig cover-sprig-left" />
          <BotanicalSprig className="cover-sprig cover-sprig-right" />
          <span className="envelope">
            <span className="envelope-letter"><span>T <Heart size={12} fill="currentColor" /> D</span></span>
            <span className="envelope-flap" />
            <span className="envelope-front" />
            <span className="envelope-seal"><Heart size={19} fill="currentColor" /></span>
          </span>
          <span className="cover-open-label">{t('invitation.open')}</span>
        </button>
        <div className="cover-details">
          <p className="cover-title">{t('invitation.title')}</p>
          <h1>{wedding.groom} <span>&amp;</span> {wedding.bride}</h1>
          <p className="cover-date">{wedding.weddingDate.split('-').reverse().join(' · ')}</p>
          <p className="cover-note">{t('invitation.note')}</p>
        </div>
      </div>
    </main>
  )
}
