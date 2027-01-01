import { AppStoreBadge } from '@/app/_components/app-store-badge'
import { ANDROID_APK_URL } from '@/app/_lib/release'

export function MobileDownloads() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AppStoreBadge />
      <a
        href={ANDROID_APK_URL}
        className="focus-visible:outline-sun-deep inline-flex rounded-md hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <img
          src="/brand/android-apk-badge.svg"
          width={124}
          height={40}
          alt="Download Android APK"
        />
      </a>
    </div>
  )
}
