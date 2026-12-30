# RUPP Pay – Official Android App Download & Installation Website

Modern, mobile-first landing page for discovering, downloading, and installing the **RUPP Pay** (`v1.0`) Android application for **Royal University of Phnom Penh** (`សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ`).

## Application Metadata (Extracted from Production APK)

- **App Name:** `RUPP Pay`
- **Package ID:** `kh.edu.rupp.rupp_payment_systerm_moblie_interface`
- **Version:** `1.0` (`versionCode: 1`)
- **Compatibility:** `Android 7.0+` (`minSdkVersion: 24`, `targetSdkVersion: 37`)
- **APK File Path:** `public/downloads/app-release.apk`
- **Download Filename:** `RUPP-Pay.apk`
- **APK File Size:** `20.34 MB` (`21,326,358` bytes)
- **SHA-256 Checksum:** `65fbb72044d79f5e7af9455a028709e2c9a88a3f5dfb800d852955339418b77d`

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with Light & Dark mode support
- **Lucide React** icons
- **QRCode** (`qrcode`) client-side dynamic QR generation for instant mobile scan-to-download

## Local Development & Production Preview

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Deployment (Vercel & Cloudflare Pages)

The production APK (`20.34 MB`) fits well under Cloudflare Pages' `25 MiB` static asset limit as well as Vercel's static asset limit, and includes proper `application/vnd.android.package-archive` MIME headers:

- **Vercel:** Configured in `vercel.json` (`buildCommand: "npm run build"`, `outputDirectory: "dist"`, custom APK `Content-Type` and `Content-Disposition` headers, plus `/RUPPPay.apk` rewrite).
- **Cloudflare Pages:** Configured via `public/_headers` and `public/_redirects` (copied automatically into `dist/` during `npm run build`). Set **Build command** to `npm run build` and **Build output directory** to `dist`.
