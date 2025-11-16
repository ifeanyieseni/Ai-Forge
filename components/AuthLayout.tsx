import Image from 'next/image'
import { ReactNode } from 'react'

type AuthLayoutProps = {
  children: ReactNode
  imageSrc?: string
  imageAlt?: string
}

export default function AuthLayout({
  children,
  imageSrc = '/dashboard.PNG',
  imageAlt = 'Dashboard',
}: AuthLayoutProps) {
  return (
    <div className="bg-background gap-x-6 py-6 md:flex md:min-h-screen md:p-6">
      <div className="flex items-center justify-center md:w-1/2">
        <div className="w-full max-w-sm px-6 py-16 md:p-0">{children}</div>
      </div>
      <Image
        alt={imageAlt}
        width={1800}
        height={1800}
        className="hidden w-1/2 rounded-xl object-cover md:block"
        src={imageSrc}
      />
    </div>
  )
}

