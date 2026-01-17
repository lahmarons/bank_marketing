"use client"

export function FinNovaLogo() {
  return (
    <div className="relative flex items-center justify-center w-12 h-12 group">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/60 to-primary/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

      {/* Main logo container */}
      <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
        {/* SVG Logo with animated elements */}
        <svg viewBox="0 0 100 100" className="w-6 h-6 relative z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Animated gradient definition */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.9" />
            </linearGradient>
            <style>{`
              @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-3px); }
              }
              @keyframes pulse-glow {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.6; }
              }
              .float-element {
                animation: float 3s ease-in-out infinite;
              }
              .pulse-element {
                animation: pulse-glow 2s ease-in-out infinite;
              }
            `}</style>
          </defs>

          {/* F shape - stylized with curves */}
          <path
            d="M 25 20 L 25 80 M 25 45 L 50 45 M 25 20 L 50 20"
            stroke="url(#logoGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="float-element"
          />

          {/* N shape - with upward trending accent */}
          <path
            d="M 55 80 L 55 20 L 75 80 L 75 20"
            stroke="url(#logoGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="float-element"
            style={{ animationDelay: "0.2s" }}
          />

          {/* Upward trend indicator - Nova accent */}
          <path
            d="M 65 70 L 85 50 L 95 40"
            stroke="url(#logoGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pulse-element"
            style={{ animationDelay: "0.4s" }}
          />

          {/* Dot accent for polish */}
          <circle cx="95" cy="40" r="3" fill="white" className="pulse-element" style={{ animationDelay: "0.4s" }} />
        </svg>

        {/* Animated ring effect */}
        <div
          className="absolute inset-0 rounded-lg border border-white/20 group-hover:border-white/40 transition-colors duration-300"
          style={{
            animation: "spin 20s linear infinite",
            animationDelay: "0s",
          }}
        />
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
