export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <div className="flex min-h-[calc(100vh-200px)] items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 shadow-xl backdrop-blur">
            <h1 className="text-2xl font-bold text-slate-50">Forgot password</h1>
            <p className="mt-3 text-sm text-slate-400">
              Password reset isn&apos;t fully implemented in this demo. For now, create a new account with a different
              email address to sign in.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
