import { useCallback, useEffect, useRef, useState } from 'react'
import { APP_INFO } from '../data/appData'

const STORAGE_KEY = 'rupp-pay-download-count-v1'

function formatBytes(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function useApkDownloader() {
  const [downloadCount, setDownloadCount] = useState(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY))
      return Number.isFinite(saved) && saved >= APP_INFO.initialDownloads
        ? saved
        : APP_INFO.initialDownloads
    } catch {
      return APP_INFO.initialDownloads
    }
  })

  // status: 'idle' | 'downloading' | 'completed' | 'fallback'
  const [status, setStatus] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [loadedBytes, setLoadedBytes] = useState(0)
  const [totalBytes, setTotalBytes] = useState(APP_INFO.fileSizeBytes)
  const abortRef = useRef(null)

  useEffect(() => {
    return () => {
      if (abortRef.current) {
        abortRef.current.abort()
      }
    }
  }, [])

  const incrementCounter = useCallback(() => {
    setDownloadCount((prev) => {
      const next = prev + 1
      try {
        localStorage.setItem(STORAGE_KEY, String(next))
      } catch {
        // Ignore storage errors in private mode
      }
      return next
    })
  }, [])

  const triggerNativeDownloadLink = useCallback((href) => {
    const anchor = document.createElement('a')
    anchor.href = href
    anchor.download = APP_INFO.downloadFilename
    anchor.rel = 'noopener'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
  }, [])

  const startDownload = useCallback(async () => {
    if (status === 'downloading') return

    incrementCounter()
    setStatus('downloading')
    setProgress(2)
    setLoadedBytes(0)
    setTotalBytes(APP_INFO.fileSizeBytes)

    // Detect constrained in-app mobile WebViews where direct native browser download is most reliable
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
    const isInAppWebView = /FBAN|FBAV|Instagram|Telegram|Line\/|MicroMessenger/i.test(ua)

    if (isInAppWebView || typeof ReadableStream === 'undefined') {
      triggerNativeDownloadLink(APP_INFO.apkPath)
      setProgress(100)
      setLoadedBytes(APP_INFO.fileSizeBytes)
      setStatus('completed')
      return
    }

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const response = await fetch(APP_INFO.apkPath, {
        signal: controller.signal,
        cache: 'default',
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const headerLength = Number(response.headers.get('Content-Length'))
      const expectedTotal =
        Number.isFinite(headerLength) && headerLength > 0
          ? headerLength
          : APP_INFO.fileSizeBytes
      setTotalBytes(expectedTotal)

      if (!response.body) {
        const blob = await response.blob()
        const apkBlob = new Blob([blob], {
          type: 'application/vnd.android.package-archive',
        })
        const blobUrl = URL.createObjectURL(apkBlob)
        triggerNativeDownloadLink(blobUrl)
        setTimeout(() => URL.revokeObjectURL(blobUrl), 30000)
        setLoadedBytes(expectedTotal)
        setProgress(100)
        setStatus('completed')
        return
      }

      const reader = response.body.getReader()
      const chunks = []
      let received = 0

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        if (value) {
          chunks.push(value)
          received += value.byteLength
          setLoadedBytes(received)
          const pct = Math.min(99, Math.max(3, Math.round((received / expectedTotal) * 100)))
          setProgress(pct)
        }
      }

      const apkBlob = new Blob(chunks, {
        type: 'application/vnd.android.package-archive',
      })
      const blobUrl = URL.createObjectURL(apkBlob)
      triggerNativeDownloadLink(blobUrl)
      setTimeout(() => URL.revokeObjectURL(blobUrl), 30000)

      setLoadedBytes(received || expectedTotal)
      setProgress(100)
      setStatus('completed')
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setStatus('idle')
        setProgress(0)
        return
      }
      // Fallback directly to native browser APK download so download never fails
      triggerNativeDownloadLink(APP_INFO.apkPath)
      setProgress(100)
      setLoadedBytes(APP_INFO.fileSizeBytes)
      setStatus('fallback')
    } finally {
      abortRef.current = null
    }
  }, [incrementCounter, status, triggerNativeDownloadLink])

  const cancelDownload = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
  }, [])

  const dismissConfirmation = useCallback(() => {
    setStatus('idle')
    setProgress(0)
  }, [])

  return {
    downloadCount,
    status,
    isDownloading: status === 'downloading',
    isCompleted: status === 'completed' || status === 'fallback',
    progress,
    loadedFormatted: formatBytes(loadedBytes),
    totalFormatted: formatBytes(totalBytes),
    startDownload,
    cancelDownload,
    dismissConfirmation,
    recordDirectDownload: incrementCounter,
  }
}
