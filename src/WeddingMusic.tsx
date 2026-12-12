import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Music2, Pause } from 'lucide-react'

const MUSIC_FILE = `${import.meta.env.BASE_URL}music/${encodeURIComponent('Đô Trưởng (New).mp3')}`
const MUSIC_VOLUME = 0.8

type MusicStatus = 'ready' | 'playing' | 'paused' | 'blocked' | 'error'

export default function WeddingMusic() {
  const { t } = useTranslation()
  const audioRef = useRef<HTMLAudioElement>(null)
  const interactionRef = useRef(false)
  const playRequestRef = useRef(0)
  const [status, setStatus] = useState<MusicStatus>('ready')

  const playMusic = (audio: HTMLAudioElement) => {
    const request = ++playRequestRef.current
    if (audio.error) audio.load()
    void audio.play().catch((error: unknown) => {
      if (request !== playRequestRef.current) return
      if (error instanceof DOMException && error.name === 'AbortError') return
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        setStatus('blocked')
      } else {
        console.error('Unable to play wedding music:', error)
        setStatus('error')
      }
    })
  }

  useEffect(() => {
    const startAfterInteraction = (event: Event) => {
      if (!event.isTrusted || interactionRef.current) return
      if (event.target instanceof Element && event.target.closest('[data-music-control]')) return
      const audio = audioRef.current
      if (!audio) return
      interactionRef.current = true
      if (audio.paused) playMusic(audio)
    }

    window.addEventListener('pointerdown', startAfterInteraction)
    window.addEventListener('keydown', startAfterInteraction)
    if (audioRef.current) {
      audioRef.current.volume = MUSIC_VOLUME
      playMusic(audioRef.current)
    }
    return () => {
      playRequestRef.current++
      window.removeEventListener('pointerdown', startAfterInteraction)
      window.removeEventListener('keydown', startAfterInteraction)
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    interactionRef.current = true
    if (audio.paused) playMusic(audio)
    else {
      playRequestRef.current++
      audio.pause()
    }
  }

  return (
    <aside className="wedding-music" aria-label={t('music.title')}>
      <audio
        ref={audioRef}
        src={MUSIC_FILE}
        loop
        preload="none"
        onPlaying={() => setStatus('playing')}
        onPause={() => setStatus((current) => current === 'error' ? current : 'paused')}
        onError={() => {
          console.error('Unable to load wedding music:', MUSIC_FILE)
          setStatus('error')
        }}
      />
      <button
        type="button"
        className="music-control"
        data-music-control
        onClick={toggleMusic}
        aria-label={t(status === 'playing' ? 'music.pause' : 'music.play')}
        title={t(status === 'playing' ? 'music.pause' : 'music.play')}
      >
        <span className={status === 'playing' ? 'music-disc is-playing' : 'music-disc'}>
          {status === 'playing' ? <Pause size={20} aria-hidden="true" /> : <Music2 size={20} aria-hidden="true" />}
        </span>
      </button>
      <p className={status === 'blocked' || status === 'error' ? 'music-status' : 'music-status visually-hidden'} role="status">
        {t(`music.${status}`)}
      </p>
    </aside>
  )
}
