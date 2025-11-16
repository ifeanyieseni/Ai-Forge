import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const navigationMenu = [
    { title: 'Why Us', url: '#whyus' },
    { title: 'Features', url: '#features' },
    { title: 'How It Works', url: '#howitworks' },
    { title: 'Testimonials', url: '#testimonials' },
    { title: 'Pricing', url: '#pricing' },
  ]

  return (
    <header className="z-[80] fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-b border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-r from-[#b861ff] to-[#5238ad] rounded-md flex items-center justify-center">
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 1024 1024"
                version="1.1"
                className="text-white text-[19px]"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M852 64H172c-17.7 0-32 14.3-32 32v660c0 17.7 14.3 32 32 32h680c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32zM300 328c0-33.1 26.9-60 60-60s60 26.9 60 60-26.9 60-60 60-60-26.9-60-60z m372 248c0 4.4-3.6 8-8 8H360c-4.4 0-8-3.6-8-8v-60c0-4.4 3.6-8 8-8h304c4.4 0 8 3.6 8 8v60z m-8-188c-33.1 0-60-26.9-60-60s26.9-60 60-60 60 26.9 60 60-26.9 60-60 60zM799 864H225c-13.8 0-25 14.3-25 32v56c0 4.4 2.8 8 6.2 8h611.5c3.4 0 6.2-3.6 6.2-8v-56c0.1-17.7-11.1-32-24.9-32z"></path>
              </svg>
            </div>
            <h1 className="text-[25px] flex gap-1">
              <span className="font-bold text-purple-600">AI</span>
              <span className="font-light">Forge</span>
            </h1>
          </Link>

          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navigationMenu.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className="text-sm lg:text-base font-medium hover:text-primary transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Auth Links */}
          <div className="flex items-center gap-3 lg:gap-4">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center justify-center px-4 lg:px-6 py-2 rounded-full text-sm lg:text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-4 lg:px-6 py-2 rounded-full text-sm lg:text-base font-medium bg-gradient-to-r from-[#b861ff] to-[#5238ad] text-white hover:opacity-90 transition-opacity"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
