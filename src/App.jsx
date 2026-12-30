import { useEffect, useState } from 'react'
import { ContactFooter } from './components/ContactFooter'
import { DownloadSection } from './components/DownloadSection'
import { FaqSection } from './components/FaqSection'
import { FeaturesSection } from './components/FeaturesSection'
import { HeroSection } from './components/HeroSection'
import { InstallGuideSection } from './components/InstallGuideSection'
import { Navbar } from './components/Navbar'
import { ScreenshotsSection } from './components/ScreenshotsSection'
import { useApkDownloader } from './hooks/useApkDownloader'

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
    }
    return false
  })

  const downloader = useApkDownloader()

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('rupp-pay-theme', isDark ? 'dark' : 'light')
    } catch {
      // Ignore private browsing storage restriction
    }
  }, [isDark])

  const toggleTheme = () => setIsDark((prev) => !prev)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#061811] dark:text-slate-100">
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onDownload={downloader.startDownload}
        isDownloading={downloader.isDownloading}
        progress={downloader.progress}
      />

      <main>
        <HeroSection downloader={downloader} />
        <FeaturesSection />
        <ScreenshotsSection onDownload={downloader.startDownload} />
        <InstallGuideSection />
        <DownloadSection downloader={downloader} />
        <FaqSection />
      </main>

      <ContactFooter
        onDownload={downloader.startDownload}
        recordDirectDownload={downloader.recordDirectDownload}
      />
    </div>
  )
}
