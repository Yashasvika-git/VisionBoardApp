
import {
  Sparkles,
  ArrowRight,
  Heart,
  Plus,
  Image,
  Compass,
} from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-[#fffaf8] text-[#493b49]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 border-b border-pink-100">
        <div className="flex items-center gap-2">
          <div className="bg-[#f5d9e5] p-2 rounded-xl">
            <Sparkles size={22} className="text-[#b66b91]" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            FutureU<span className="text-[#d78aab]">.</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#887787]">
          <a href="#features" className="hover:text-pink-500">Features</a>
          <a href="#about" className="hover:text-pink-500">About</a>
        </div>

        <button className="bg-[#493b49] text-white px-5 py-2.5 rounded-full text-sm hover:bg-[#70566e] transition">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <div className="inline-flex items-center gap-2 bg-[#f9eaf0] text-[#b66b91] px-4 py-2 rounded-full text-sm mb-7">
              <Sparkles size={16} />
              Your dreams deserve a space
            </div>

            <h1 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight">
              Imagine it.
              <br />
              <span className="text-[#d78aab]">Visualize it.</span>
              <br />
              Become it.
            </h1>

            <p className="text-[#927f8e] text-lg leading-relaxed mt-7 max-w-lg">
              Create a beautiful space for your dreams, goals and
              future self. Collect inspiration and turn your vision
              into something you can see every day.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <button className="flex items-center gap-3 bg-[#d78aab] text-white px-7 py-4 rounded-full font-medium hover:bg-[#bd7294] transition shadow-lg shadow-pink-100">
                Create your vision board
                <ArrowRight size={19} />
              </button>
            </div>

            <div className="flex items-center gap-3 mt-9 text-sm text-[#a08e9b]">
              <Heart size={17} className="text-[#d78aab]" />
              A little reminder of the life you're building.
            </div>
          </div>

          {/* Vision board preview */}
          <div className="relative bg-[#f8e9ed] rounded-[32px] p-5 md:p-8 rotate-1">

            <div className="flex justify-between items-center mb-5">
              <div>
                <p className="text-xs text-[#ae8399] uppercase tracking-widest">
                  My vision board
                </p>
                <h2 className="text-xl font-semibold mt-1">
                  My Dream Life ✨
                </h2>
              </div>
              <Sparkles className="text-[#d78aab]" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="h-44 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=500"
                  alt="Travel inspiration"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="h-44 bg-[#e8ddef] rounded-2xl flex flex-col justify-center items-center p-4 text-center">
                <Sparkles size={25} className="text-[#a58ab5]" />
                <p className="font-serif text-xl mt-3 italic">
                  Dream big,
                  <br />start small.
                </p>
              </div>

              <div className="h-44 bg-[#f4d9d7] rounded-2xl flex flex-col items-center justify-center p-4 text-center">
                <Heart size={26} className="text-[#c77f88]" />
                <p className="font-serif text-xl mt-3">
                  Become your
                  <br />best self.
                </p>
              </div>

              <div className="h-44 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=500"
                  alt="Dream workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex justify-center items-center gap-2 mt-5 text-sm text-[#a87991]">
              <Sparkles size={15} />
              Your future starts with a vision.
            </div>
          </div>

        </div>

        {/* Features */}
        <section id="features" className="mt-28 text-center">
          <p className="text-[#d78aab] uppercase tracking-widest text-sm font-semibold">
            Everything starts with a dream
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mt-4">
            Make space for your future.
          </h2>

          <div className="grid sm:grid-cols-3 gap-6 mt-12 text-left">
            {[
              {
                icon: Image,
                title: 'Collect inspiration',
                description: 'Bring your favourite images, quotes and ideas together.'
              },
              {
                icon: Plus,
                title: 'Create your boards',
                description: 'Build beautiful boards for every dream and life goal.'
              },
              {
                icon: Compass,
                title: 'Find your direction',
                description: 'Keep your goals visible and stay connected to your vision.'
              }
            ].map((feature) => (
              <div key={feature.title} className="bg-white border border-pink-100 rounded-3xl p-7 hover:shadow-lg hover:shadow-pink-100 transition">
                <div className="bg-[#f9eaf0] w-12 h-12 rounded-2xl flex items-center justify-center text-[#c77f9d]">
                  <feature.icon size={23} />
                </div>
                <h3 className="font-semibold text-lg mt-5">
                  {feature.title}
                </h3>
                <p className="text-[#9b8997] text-sm leading-relaxed mt-3">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-24 mb-10 bg-[#f8e9ed] rounded-[32px] p-10 md:p-16 text-center">
          <Sparkles className="mx-auto text-[#c77f9d]" size={30} />
          <h2 className="text-3xl font-semibold mt-5">
            Your future is worth dreaming about.
          </h2>
          <p className="text-[#927f8e] mt-4">
            Start creating the life you want to live.
          </p>
        </section>

      </main>

      <footer className="text-center border-t border-pink-100 py-7 text-sm text-[#a08e9b]">
        Made with ♡ for the person you're becoming. © 2026 FutureU
      </footer>

    </div>
  )
}

export default App
