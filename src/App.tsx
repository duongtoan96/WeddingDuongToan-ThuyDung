import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight, Heart, MapPin, X } from 'lucide-react'
import WeddingMusic from './WeddingMusic'
import useAutoScroll from './useAutoScroll'
import { formatWeddingDate, wedding } from './wedding'
import InvitationCover from './InvitationCover'
import LanguageSelector from './LanguageSelector'

const photos = [
  { file: '1 (26) copy.jpg', width: 1477, height: 2068, vi: 'Cặp đôi bên chiếc ghế trong phòng chụp', en: 'The couple by a chair in the studio', fr: 'Le couple près d’une chaise en studio' },
  { file: 'JIN_8374.jpg', width: 8256, height: 5504, vi: 'Cặp đôi nắm tay nhau bên rèm trắng', en: 'The couple holding hands by white curtains', fr: 'Le couple se tenant la main devant des rideaux blancs' },
  { file: 'JIN_8514.jpg', width: 5453, height: 8179, vi: 'Cặp đôi mỉm cười bên nhau', en: 'The couple smiling together', fr: 'Le couple souriant ensemble' },
  { file: 'JIN_8777.jpg', width: 3265, height: 4898, vi: 'Cô dâu cầm bó hoa giữa những bông hoa đỏ', en: 'The bride holding a bouquet among red flowers', fr: 'La mariée portant un bouquet parmi des fleurs rouges' },
  { file: 'JIN_8826.jpg', width: 3265, height: 4898, vi: 'Cặp đôi đứng bên nhau giữa những bông hoa đỏ', en: 'The couple standing together among red flowers', fr: 'Le couple debout parmi des fleurs rouges' },
  { file: 'JIN_8879.jpg', width: 3265, height: 4898, vi: 'Cặp đôi nắm tay, cô dâu giơ bó hoa đỏ', en: 'The couple holding hands as the bride raises a red bouquet', fr: 'Le couple se tient la main, la mariée lève son bouquet rouge' },
  { file: 'JIN_9073.jpg', width: 3265, height: 4898, vi: 'Cặp đôi ôm nhau bên những bông hoa đỏ', en: 'The couple embracing beside red flowers', fr: 'Le couple s’enlaçant près de fleurs rouges' },
]

const photoUrl = (file: string) => `${import.meta.env.BASE_URL}images/album/${encodeURIComponent(file)}`

function FamilyActions({ family, buttons = false }: { family: keyof typeof wedding.families, buttons?: boolean }) {
  const { t } = useTranslation()
  const details = wedding.families[family]

  return (
    <div className={`family-actions${buttons ? ' family-actions-buttons' : ''}`}>
      <a className={buttons ? 'secondary-button' : undefined} href={details.mapUrl} target="_blank" rel="noopener noreferrer">{t('directions')}</a>
      <a className={buttons ? 'secondary-button' : undefined} href={`tel:${details.phone}`} aria-label={t('callFamily', { family: t(`families.${family}`) })}>{t('call')}</a>
    </div>
  )
}

function App() {
  const [opened, setOpened] = useState(false)

  return (
    <>
      <div className={`cover-petals${opened ? ' site-petals' : ''}`} aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => <span className="cover-petal" key={index} />)}
      </div>
      {opened ? <WeddingSite /> : <InvitationCover onOpen={() => setOpened(true)} />}
    </>
  )
}

function WeddingSite() {
  useAutoScroll()
  const { t, i18n } = useTranslation()
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  useEffect(() => {
    if (!galleryRef.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    galleryRef.current.querySelectorAll('.gallery-item').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1))
      target?.scrollIntoView()
    } else {
      document.getElementById('wedding-title')?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    if (selectedPhoto === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
      if (event.key === 'ArrowLeft') setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length)
      if (event.key === 'ArrowRight') setSelectedPhoto((selectedPhoto + 1) % photos.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedPhoto])

  const photoLabel = (photo: typeof photos[number]) => photo[i18n.language as 'vi' | 'en' | 'fr']

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label={t('home')}>
          <img src={`${import.meta.env.BASE_URL}images/icons/logo-TD.png`} alt="" />
        </a>
        <nav aria-label={t('mainNavigation')}>
          <a href="#schedule">{t('nav.schedule')}</a>
          <a href="#story">{t('nav.story')}</a>
          <a href="#album">{t('nav.album')}</a>
        </nav>
        <LanguageSelector />
      </header>

      <main>
        <section className="hero" id="top">
          <img className="hero-photo" src={photoUrl(photos[1].file)} alt={photoLabel(photos[1])} />
          <div className="hero-card">
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <p className="date">{formatWeddingDate(wedding.weddingDate, i18n.language)}</p>
            <h1 id="wedding-title" tabIndex={-1}>
              <img className="hero-logo" src={`${import.meta.env.BASE_URL}images/icons/logo-TD-full.png`} alt={`${wedding.groom} & ${wedding.bride}`} />
            </h1>
            <p className="hero-message">{t('hero.message')}</p>
            <a className="primary-button" href="#schedule">{t('hero.cta')}</a>
          </div>
        </section>

        <section className="section schedule" id="schedule">
          <div className="section-heading">
            <p className="eyebrow">{t('sectionOverline.schedule')}</p>
            <h2>{t('scheduleTitle')}</h2>
            <p>{t('scheduleLead')}</p>
          </div>
          <div className="timeline">
            {wedding.events.map((event, index) => (
              <article className="timeline-item" key={event.id}>
                <div className="timeline-time"><strong>{event.time}</strong></div>
                <div className="timeline-marker"><span>{index + 1}</span></div>
                <div className="timeline-content">
                  <p className="event-type">{String(index + 1).padStart(2, '0')} / {formatWeddingDate(event.date, i18n.language)}</p>
                  <h3>{t(`events.${event.id}`)}</h3>
                  <p className="venue-name">{t(`families.${event.family}`)}</p>
                  <p className="address"><MapPin size={16} /> {t('address', wedding.families[event.family].address)}</p>
                  <FamilyActions family={event.family} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section story" id="story">
          <img className="story-photo" src={photoUrl(photos[2].file)} alt={photoLabel(photos[2])} />
          <div className="story-copy">
            <p className="eyebrow">{t('sectionOverline.story')}</p>
            <h2>{t('storyTitle')}</h2>
            <p>{t('story')}</p>
          </div>
        </section>

        <section className="section album" id="album">
          <div className="section-heading">
            <p className="eyebrow">{t('sectionOverline.album')}</p>
            <h2>{t('albumTitle')}</h2>
            <p>{t('albumLead')}</p>
          </div>
          <div className="gallery" ref={galleryRef}>
            {photos.map((photo, index) => (
              <button type="button" className={`gallery-item${photo.width > photo.height ? ' is-landscape' : ''}`} key={photo.file} onClick={() => setSelectedPhoto(index)} aria-label={photoLabel(photo)}>
                <img src={photoUrl(photo.file)} alt={photoLabel(photo)} width={photo.width} height={photo.height} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section className="section venue" id="venue">
          <div className="venue-copy">
            <p className="eyebrow">{t('sectionOverline.venue')}</p>
            <h2>{t('venueTitle')}</h2>
            <p>{t('venueLead')}</p>
            {(['bride', 'groom'] as const).map((family) => (
              <div className="family-details" key={family}>
                <h3>{t(`families.${family}`)}</h3>
                <p>{t('parents', wedding.families[family].parents)}</p>
                <p>{t('address', wedding.families[family].address)}</p>
                <FamilyActions family={family} buttons />
              </div>
            ))}
          </div>
          <div className="gift-card">
            <h2>{t('gift.title')}</h2>
            <p>{t('gift.message')}</p>
            <img src={wedding.gift.qrImage} alt={t('gift.qrAlt')} loading="lazy" />
            <p>{wedding.gift.bank} · {wedding.gift.account}</p>
            <p>{wedding.gift.accountHolder}</p>
          </div>
        </section>
      </main>

      <footer>
        <p>{wedding.groom} <Heart size={13} fill="currentColor" /> {wedding.bride}</p>
        <span>{t('footer')}</span>
      </footer>

      <WeddingMusic />

      {selectedPhoto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photoLabel(photos[selectedPhoto])} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedPhoto(null) }}>
          <button type="button" className="lightbox-close" onClick={() => setSelectedPhoto(null)} aria-label={t('close')}><X /></button>
          <button type="button" className="lightbox-arrow left" onClick={() => setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length)} aria-label={t('previous')}><ChevronLeft /></button>
          <img src={photoUrl(photos[selectedPhoto].file)} alt={photoLabel(photos[selectedPhoto])} />
          <button type="button" className="lightbox-arrow right" onClick={() => setSelectedPhoto((selectedPhoto + 1) % photos.length)} aria-label={t('next')}><ChevronRight /></button>
        </div>
      )}
    </>
  )
}

export default App
