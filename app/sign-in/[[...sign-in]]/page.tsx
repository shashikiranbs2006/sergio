import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-950 to-slate-900 flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg shadow-red-500/30">
              <span className="text-3xl">🎭</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-400">Sign in to continue to La Casa de Loans</p>
        </div>

        <SignIn 
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'bg-black/40 backdrop-blur-xl border border-red-900/30 shadow-2xl',
              headerTitle: 'text-white',
              headerSubtitle: 'text-gray-400',
              socialButtonsBlockButton: 'bg-white/5 border border-white/10 hover:bg-white/10 text-white',
              formButtonPrimary: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800',
              footerActionLink: 'text-red-400 hover:text-red-300',
              formFieldInput: 'bg-white/5 border-white/10 text-white',
              formFieldLabel: 'text-gray-300',
              identityPreviewText: 'text-white',
              identityPreviewEditButton: 'text-red-400',
            },
          }}
          afterSignInUrl="/"
          signUpUrl="/sign-up"
        />
      </div>
    </div>
  );
}
