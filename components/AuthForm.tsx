'use client'

import Link from 'next/link'
import { useState } from 'react'

type AuthFormProps = {
  variant: 'login' | 'signup'
  onSubmit?: (data: { email: string; password: string; remember?: boolean }) => void
}

// Single-responsibility: renders a form based on props.
// Open/Closed: supports new variants via props without modifying internal structure.
// Dependency inversion: consumers can pass onSubmit; this module doesn't depend on infrastructure.
export default function AuthForm({ variant, onSubmit }: AuthFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  const title = variant === 'login' ? 'Sign in' : 'Create account'
  const cta = variant === 'login' ? 'Sign in' : 'Sign up'
  const altLine =
    variant === 'login'
      ? { text: "Don't have an account?", linkText: 'Sign up', href: '/signup' }
      : { text: 'Already have an account?', linkText: 'Sign in', href: '/login' }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit?.({ email, password, remember })
    // mock only
    // eslint-disable-next-line no-console
    console.log(`[mock-${variant}]`, { email, password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="mb-6 flex flex-col gap-y-6">
        <Link href="/" aria-label="AI Nexus Home">
          <div className="w-8 h-8 bg-gradient-to-r from-[#b861ff] to-[#5238ad] rounded-md" />
        </Link>
        <div className="flex flex-col gap-y-3">
          <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
          <p className="text-muted-foreground text-sm">
            {variant === 'login'
              ? 'Log in to unlock tailored content and stay connected with your community.'
              : 'Create your account to start generating content and track your progress.'}
          </p>
        </div>
      </div>

      <div className="mb-6 space-y-4">
        <div role="group" className="flex w-full flex-col gap-3">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <div className="relative flex w-full items-center rounded-md border border-input shadow-xs h-9">
            <input
              id="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-9 w-full min-w-0 px-3 py-1 text-base md:text-sm outline-none bg-transparent placeholder:text-muted-foreground"
              required
            />
          </div>
        </div>

        <div role="group" className="flex w-full flex-col gap-3">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <div className="relative flex w-full items-center rounded-md border border-input shadow-xs h-9">
            <input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-9 w-full min-w-0 px-3 py-1 text-base md:text-sm outline-none bg-transparent placeholder:text-muted-foreground"
              required
            />
          </div>
        </div>

        {variant === 'login' && (
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-4 rounded border border-input bg-transparent"
              />
              Keep me signed in
            </label>
            <Link href="#" className="text-muted-foreground hover:text-foreground text-sm underline">
              Forgot password?
            </Link>
          </div>
        )}
      </div>

      <div className="flex flex-col space-y-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 w-full"
        >
          {cta}
        </button>
        <p className="text-muted-foreground text-center text-sm">
          {altLine.text}{' '}
          <Link className="text-foreground underline" href={altLine.href}>
            {altLine.linkText}
          </Link>
        </p>
      </div>
    </form>
  )
}

