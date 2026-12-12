import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Pointer } from 'lucide-react'
import LanguageSelector from './LanguageSelector'
import { wedding } from './wedding'
import './invitation.css'

const invitationImages = {
  vi: 'invitation-box-VN.png',
  en: 'invitation-box-EN.png',
  fr: 'invitation-box-FR.png',
} as const

const OPENING_DURATION = 1800

export default function InvitationCover({ onOpen }: { onOpen: () => void }) {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage
  const invitationImage = language === 'en' || language === 'fr' ? invitationImages[language] : invitationImages.vi
  const [opening, setOpening] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const envelopeRef = useRef<HTMLSpanElement>(null)
  const cardRef = useRef<HTMLImageElement>(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const openInvitation = () => {
    if (opening) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reducedMotion) {
      const card = cardRef.current
      const envelope = envelopeRef.current
      if (card && envelope) {
        const cardRect = card.getBoundingClientRect()
        const envelopeRect = envelope.getBoundingClientRect()
        const cardCenterX = cardRect.left + cardRect.width / 2
        const cardCenterY = cardRect.top + cardRect.height / 2
        const envelopeCenterX = envelopeRect.left + envelopeRect.width / 2
        const envelopeCenterY = envelopeRect.top + envelopeRect.height / 2
        const finalScale = Math.min(1.25, window.innerWidth * 0.92 / cardRect.width, window.innerHeight * 0.5 / cardRect.height)
        const envelopeScale = Math.min(0.65, cardRect.width * finalScale * 0.9 / envelope.offsetWidth, cardRect.height * finalScale * 0.9 / envelope.offsetHeight)
        const targetX = window.innerWidth / 2
        const targetY = window.innerHeight / 2
        const timing = { duration: OPENING_DURATION, easing: 'ease-in-out', fill: 'forwards' } as const

        card.animate([
          { transform: 'translate(0, 0) scale(1)', opacity: 1, offset: 0 },
          { transform: `translate(${targetX - cardCenterX}px, ${targetY - cardCenterY}px) scale(${finalScale})`, opacity: 1, offset: 0.8 },
          { transform: `translate(${targetX - cardCenterX}px, ${targetY - cardCenterY}px) scale(${finalScale})`, opacity: 1, offset: 1 },
        ], timing)
        envelope.animate([
          { transform: getComputedStyle(envelope).transform, opacity: 1, offset: 0 },
          { opacity: 1, offset: 0.6 },
          { transform: `translate(${targetX - envelopeCenterX}px, ${targetY - envelopeCenterY}px) scale(${envelopeScale})`, opacity: 0, offset: 0.8 },
          { transform: `translate(${targetX - envelopeCenterX}px, ${targetY - envelopeCenterY}px) scale(${envelopeScale})`, opacity: 0, offset: 1 },
        ], timing)
      } else {
        console.error('Unable to animate the invitation: card or envelope is missing.')
      }
    }
    setOpening(true)
    timer.current = window.setTimeout(onOpen, reducedMotion ? 0 : OPENING_DURATION)
  }

  return (
    <main className={`invitation-cover${opening ? ' is-opening' : ''}`}>
      <div className="cover-language"><LanguageSelector /></div>
      <div className="cover-content">
        <p className="cover-overline">{t('invitation.overline')}</p>
        <p className="cover-prompt">{t('invitation.prompt')}</p>
        <button type="button" className="envelope-button" onClick={openInvitation} aria-label={t('invitation.open')} aria-disabled={opening}>
          <span className="envelope-image-wrap" ref={envelopeRef}>
            <img className="envelope-image" src={`${import.meta.env.BASE_URL}images/icons/envelope-1.png`} alt="" width="1152" height="864" />
          </span>
          <span className="cover-open-hint" aria-hidden="true">
            <Pointer className="cover-pointing-hand" size={24} strokeWidth={2} />
            <span className="cover-open-text" key={t('invitation.open')}>
              {Array.from(t('invitation.open')).map((letter, index) => (
                <span key={index} style={{ animationDelay: `${index * 0.08}s` }}>{letter}</span>
              ))}
            </span>
          </span>
        </button>
        <div className="cover-details">
          <img ref={cardRef} src={`${import.meta.env.BASE_URL}images/icons/${invitationImage}`} alt="" width="1408" height="704" />
          <div className="visually-hidden">
            <p>{t('invitation.title')}</p>
            <h1>{wedding.groom} &amp; {wedding.bride}</h1>
            <p>{wedding.weddingDate.split('-').reverse().join(' · ')}</p>
            <p>{t('invitation.note')}</p>
          </div>
        </div>
      </div>
    </main>
  )
}
