import { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  illustration?: 'login' | 'register' | 'forgot';
}

export function AuthCard({ title, subtitle, children, illustration = 'login' }: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#06243A] via-[#0A2640] to-[#0F2E4A] px-4 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#69E6A6]/15 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#4A9EFF]/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#69E6A6]/5 rounded-full blur-2xl"></div>
      
      <div className="w-full max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-[#1C3D5B]/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
          <div className="p-8 lg:p-12 flex flex-col justify-center relative">
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <div className="w-full h-full bg-[#69E6A6] rounded-lg flex items-center justify-center">
                    <span className="text-[#0A2640] font-bold text-xl">HS</span>
                  </div>
                </div>
                <span className="text-white text-2xl font-bold">Hamro Service Admin</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">{title}</h1>
              {subtitle && (
                <p className="text-lg text-white/70">{subtitle}</p>
              )}
            </div>
            {children}
          </div>

          <div className="hidden lg:flex items-center justify-center p-12 bg-gradient-to-br from-[#69E6A6]/10 via-[#4A9EFF]/10 to-[#69E6A6]/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#69E6A6]/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4A9EFF]/20 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 text-center">
              {illustration === 'login' && (
                <div className="space-y-6">
                  <div className="w-32 h-32 mx-auto rounded-3xl bg-gradient-to-br from-[#69E6A6]/30 to-[#4A9EFF]/30 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl">
                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white">Admin Access</h3>
                    <p className="text-white/70 max-w-sm mx-auto">
                      Sign in to access the admin dashboard and manage your service platform.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
