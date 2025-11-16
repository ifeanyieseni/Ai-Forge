import AuthLayout from '@/components/AuthLayout'
import AuthForm from '@/components/AuthForm'

export default function SignupPage() {
  return (
    <AuthLayout>
      <AuthForm variant="signup" />
    </AuthLayout>
  )
}

