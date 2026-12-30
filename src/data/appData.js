export const APP_INFO = {
  name: 'RUPP Pay',
  shortName: 'RUPP-Pay',
  organization: 'Royal University of Phnom Penh',
  khmerSubtitle: 'សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ · Student Finance Portal',
  badge: 'Official Android Release · v1.0',
  tagline: 'Smart Tuition & Campus Payments for RUPP Students',
  description:
    'Pay semester tuition fees via Bakong KHQR, ABA PayWay, or ACLEDA Mobile, manage your RUPP Student Wallet, access Smart Campus Digital Cards, and download official Finance Office electronic receipts directly on your Android phone.',
  version: '1.0',
  versionCode: 1,
  packageName: 'kh.edu.rupp.rupp_payment_systerm_moblie_interface',
  apkPath: '/downloads/app-release.apk',
  downloadFilename: 'RUPP-Pay.apk',
  fileSize: '20.34 MB',
  fileSizeBytes: 21326358,
  minAndroid: 'Android 7.0 Nougat or higher',
  sdkInfo: 'Min SDK 24 · Target SDK 37',
  sha256: '65fbb72044d79f5e7af9455a028709e2c9a88a3f5dfb800d852955339418b77d',
  releaseDate: 'December 30, 2026',
  initialDownloads: 2846,
}

export const PAYMENT_RAILS = [
  { name: 'Bakong KHQR', tag: 'Universal Bank QR (USD / KHR)' },
  { name: 'ABA PayWay', tag: 'Instant ABA Mobile Checkout' },
  { name: 'ACLEDA Mobile', tag: 'Unity ToanChet Integration' },
  { name: 'Student Wallet', tag: 'One-Tap Campus Balance' },
]

export const FEATURES = [
  {
    id: 'tuition',
    icon: 'GraduationCap',
    badge: 'Tuition Portal',
    title: 'Real-Time Tuition & Fee Tracking',
    description:
      'Check semester tuition balances, percentage paid progress bars, credit registration totals, and upcoming due dates across academic years.',
  },
  {
    id: 'khqr',
    icon: 'QrCode',
    badge: 'Instant Checkout',
    title: 'Bakong KHQR & Multi-Bank Payments',
    description:
      'Settle tuition and school fees in seconds with Bakong KHQR, ABA PayWay, ACLEDA Mobile, or your RUPP Student Wallet in USD or KHR.',
  },
  {
    id: 'cards',
    icon: 'IdCard',
    badge: 'Digital Access',
    title: 'Smart Campus Digital Cards',
    description:
      'Carry your verified RUPP Digital Card for Student ID, Hun Sen Library borrowing, Computer Lab entry, and Moto Parking gate scans.',
  },
  {
    id: 'receipts',
    icon: 'FileCheck2',
    badge: 'Verified PDF',
    title: 'Official Electronic Receipts',
    description:
      'View complete payment history with status filters and download Finance Office–approved electronic PDF receipts for every transaction.',
  },
  {
    id: 'wallet',
    icon: 'Wallet',
    badge: 'Fast Top-Up',
    title: 'RUPP Student Wallet & Services',
    description:
      'Top up your campus wallet balance anytime and pay recurring or one-time campus service fees—ID cards, exams, labs, and parking—with zero queues.',
  },
  {
    id: 'security',
    icon: 'ShieldCheck',
    badge: '256-Bit SSL',
    title: 'OTP Security & Bilingual Experience',
    description:
      'Protected by 256-bit SSL encryption, 6-digit OTP payment confirmation, transaction PINs, English/Khmer support, and built-in Dark Mode.',
  },
]

export const SCREENSHOTS = [
  {
    id: 'dashboard',
    title: 'Student Tuition Dashboard',
    category: 'Home & Balance',
    caption:
      'At-a-glance semester tuition balance, payment progress bar, RUPP Student Wallet balance, quick campus service tiles, and recent transactions.',
    src: '/screenshots/01-dashboard.svg',
  },
  {
    id: 'khqr',
    title: 'Bakong KHQR & Bank Checkout',
    category: 'Payments',
    caption:
      'Pay tuition installments seamlessly using Bakong KHQR, ABA PayWay, or ACLEDA Mobile with 6-digit OTP confirmation.',
    src: '/screenshots/02-khqr-checkout.svg',
  },
  {
    id: 'cards',
    title: 'Smart Campus Digital Cards',
    category: 'Campus ID',
    caption:
      'Access your verified RUPP Digital Student ID barcode alongside active Hun Sen Library, Moto Parking, and Computer Lab passes.',
    src: '/screenshots/03-campus-cards.svg',
  },
  {
    id: 'receipt',
    title: 'Official Finance Office E-Receipt',
    category: 'Receipts & History',
    caption:
      'Download cryptographically verified PDF electronic receipts stamped and approved by the Royal University of Phnom Penh Finance Office.',
    src: '/screenshots/04-official-receipt.svg',
  },
  {
    id: 'login',
    title: 'Student Identity Gateway',
    category: 'Authentication',
    caption:
      'Sign in securely with your RUPP student ID or university email address with real-time RUPP Finance Server connectivity verification.',
    src: '/screenshots/05-student-login.svg',
  },
]

export const INSTALL_STEPS = [
  {
    step: 1,
    title: 'Download',
    subtitle: 'Get the official APK file',
    description: 'Click the Download APK button on this page to save RUPP-Pay.apk (20.34 MB) to your Android device.',
    icon: 'Download',
    tip: 'Works on Chrome, Samsung Internet, Brave, Edge, and Firefox for Android.',
  },
  {
    step: 2,
    title: 'Install',
    subtitle: 'Open the downloaded file',
    description: 'Open the downloaded RUPP-Pay.apk file from your browser notification banner or your Android Downloads folder.',
    icon: 'FolderOpen',
    tip: 'You can also tap "Open" right inside the browser download complete bar.',
  },
  {
    step: 3,
    title: 'Allow Installation',
    subtitle: 'Confirm Android permission',
    description: 'If Android asks for permission, allow installation from this source in Settings and tap Install to finish setup.',
    icon: 'ShieldAlert',
    tip: 'You can turn off "Allow from this source" anytime after RUPP Pay is installed.',
  },
]

export const FAQS = [
  {
    question: 'Is this the official RUPP Pay APK and is it safe to install?',
    answer:
      'Yes. This website distributes the official production release of RUPP Pay (v1.0, package kh.edu.rupp.rupp_payment_systerm_moblie_interface). Every transaction inside the app is protected with 256-bit SSL encryption and 6-digit OTP verification. You can also verify the file integrity against the published SHA-256 checksum in the Download section.',
  },
  {
    question: 'Why does Android ask me to "Allow installation from this source"?',
    answer:
      'Android displays this standard security prompt whenever you install an APK directly from a university or developer website outside the Google Play Store. Enabling "Allow from this source" for your browser lets Android’s built-in Package Installer verify the APK signature and complete installation safely.',
  },
  {
    question: 'Can this website install RUPP Pay automatically on my phone?',
    answer:
      'No. For your security, Android does not allow any website to silently install an APK in the background. After clicking Download APK, you must tap the downloaded RUPP-Pay.apk file and confirm Install on your Android screen.',
  },
  {
    question: 'Which Android smartphones and versions are compatible?',
    answer:
      'RUPP Pay supports Android 7.0 (Nougat, API level 24) all the way up to the latest Android 15/16+ releases across Samsung, Xiaomi, OPPO, vivo, Google Pixel, Realme, Huawei, and other Android devices with at least 60 MB of free storage.',
  },
  {
    question: 'Which payment methods are supported inside RUPP Pay?',
    answer:
      'Students can pay semester tuition and campus service fees using Bakong KHQR (compatible with all major Cambodian banking apps), ABA PayWay, ACLEDA Mobile (ToanChet), RUPP Student Wallet balance, or register Cash at Finance Office slips.',
  },
  {
    question: 'How do I sign in if I forgot my student portal credentials?',
    answer:
      'Sign in using your RUPP student username or university email (e.g., student@rupp.edu.kh). If you need a password reset or initial account activation, use the built-in "Forgot password?" flow in the app or contact your Faculty IT Desk or the RUPP Academic Office.',
  },
]

export const CONTACT_INFO = {
  office: 'RUPP Finance Office & Fintech Student Support',
  campus: 'Royal University of Phnom Penh (Main Campus, Building A)',
  address: 'Russian Federation Boulevard (110), Toul Kork, Phnom Penh, Cambodia',
  email: 'finance-support@rupp.edu.kh',
  itEmail: 'itdesk@rupp.edu.kh',
  phone: '+855 23 883 640',
  hours: 'Monday – Saturday · 7:30 AM – 5:00 PM (ICT)',
  website: 'https://www.rupp.edu.kh',
}
