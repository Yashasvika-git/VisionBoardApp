
import { useState } from 'react'
import { ArrowRight, Sparkles, Heart, Image } from 'lucide-react'
import Dashboard from './components/Dashboard'

function App() {
  const [showDashboard, setShowDashboard] = useState(false)

  if (showDashboard) {
    return <Dashboard />
  }

  return (
    <div className="min-h-screen bg-[#fffaf8] text-[#493b49] overflow-hidden">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5">
        <img
          src="/futureu-logo.png"
          alt="FutureU"
          className="w-32 h-auto object-contain rounded-xl"
        />

        <button
          onClick={() => setShowDashboard(true)}
          className="flex items-center gap-2 bg-[#2563eb] text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition"
        >
          Open Dashboard
          <ArrowRight size={17} />
        </button>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 md:px-16 pt-14 md:pt-24 pb-20">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles size={16} />
              Your dreams deserve a space
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mt-7">
              Imagine it.
              <br />
              <span className="text-blue-600">Visualize it.</span>
              <br />
              Become it.
            </h1>

            <p className="text-[#998797] text-lg leading-relaxed mt-6 max-w-lg">
              Turn your dreams into something you can see.
              Create beautiful vision boards, collect inspiration
              and keep your future in focus.
            </p>

            <button
              onClick={() => setShowDashboard(true)}
              className="mt-9 inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 hover:shadow-lg transition"
            >
              Create your vision board
              <ArrowRight size={19} />
            </button>

            <p className="text-xs text-[#b29eae] mt-5">
              A little inspiration today. A big transformation tomorrow.
            </p>
          </div>

          {/* Inspiration panel */}
          <div className="relative">
            <div className="absolute -top-8 -right-5 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-70" />

            <div className="relative bg-white border border-blue-100 rounded-[32px] p-5 shadow-xl shadow-blue-100/40 rotate-1">

              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-[#a38c9a]">YOUR FUTURE</p>
                  <h2 className="text-xl font-semibold mt-1">
                    Dream big ✨
                  </h2>
                </div>
                <Heart className="text-blue-500" size={25} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="h-44 rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500"
                    alt="Ocean inspiration"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="h-44 rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=500"
                    alt="Dream workspace"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="col-span-2 bg-[#eef4ff] rounded-2xl p-5">
                  <p className="text-blue-600 text-sm font-medium">
                    A reminder to yourself
                  </p>
                  <p className="text-xl font-semibold mt-2">
                    Your future is created by what you do today.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-5 text-sm text-[#998797]">
                <Image size={17} className="text-blue-500" />
                Your ideas. Your goals. Your future.
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
              <div className="bg-blue-50 p-3 rounded-xl">
                <Sparkles className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Dream it into reality</p>
                <p className="text-xs text-[#a38c9a]">One board at a time</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="text-center text-sm text-[#a38c9a] py-7 border-t border-pink-100">
        Made with ♡ for the person you're becoming.
      </footer>

    </div>
  )
}

export default App
