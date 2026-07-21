import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches ||
  // iOS Safari
  (navigator as unknown as { standalone?: boolean }).standalone === true

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent)

export function InstallButton() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [showIosHelp, setShowIosHelp] = useState(false)

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  if (isStandalone()) return null

  if (deferred) {
    return (
      <button
        className="install-btn"
        onClick={async () => {
          await deferred.prompt()
          const { outcome } = await deferred.userChoice
          if (outcome === 'accepted') setDeferred(null)
        }}
      >
        📲 Pasang di HP
      </button>
    )
  }

  if (isIos()) {
    return (
      <>
        <button className="install-btn" onClick={() => setShowIosHelp(true)}>
          📲 Pasang di HP
        </button>
        {showIosHelp && (
          <div className="ios-help" onClick={() => setShowIosHelp(false)}>
            <p>
              Buka menu <strong>Bagikan</strong> (kotak dengan panah ke atas), lalu pilih{' '}
              <strong>“Tambah ke Layar Utama”</strong>.
            </p>
          </div>
        )}
      </>
    )
  }

  return null
}
