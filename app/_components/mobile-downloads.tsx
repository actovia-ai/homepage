import { Download } from 'lucide-react'

import { AppStoreBadge } from '@/app/_components/app-store-badge'
import { ANDROID_APK_URL } from '@/app/_lib/release'

export function MobileDownloads() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AppStoreBadge />
      <a
        href={ANDROID_APK_URL}
        className="inline-flex h-10 items-center gap-2 rounded-md border border-white/50 bg-black px-3 text-sm font-medium text-white hover:opacity-85"
      >
        <Download aria-hidden className="size-4 text-[#95e7ab]" />
        Android APK
      </a>
    </div>
  )
}
