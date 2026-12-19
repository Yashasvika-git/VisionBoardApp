
import {
  Home,
  LayoutGrid,
  Compass,
  Settings,
  Plus,
  Search,
  Sparkles,
  Heart,
  MoreHorizontal,
  Menu,
  X,
  Plane,
  BriefcaseBusiness,
  Flower2,
  GraduationCap,
  Pencil,
  Trash2,
  Check,
  ArrowLeft,
} from 'lucide-react'

import { useEffect, useState } from 'react'
import BoardEditor from './BoardEditor'

const initialBoards = [
  {
    id: 1,
    title: 'My Dream Life',
    category: 'Lifestyle',
    image: 'photo-1497366754035-f200968a6e72',
    color: '#f7e5ed',
  },
  {
    id: 2,
    title: 'Places to Explore',
    category: 'Travel',
    image: 'photo-1530789253388-582c481c54b0',
    color: '#e9e5f5',
  },
  {
    id: 3,
    title: 'Career Goals',
    category: 'Career',
    image: 'photo-1497366216548-37526070297c',
    color: '#f7eddf',
  },
]

const categories = [
  'All Boards',
  'Lifestyle',
  'Travel',
  'Career',
  'Education',
  'Personal Growth',
]

const categoryImages = {
  Lifestyle: 'photo-1497366754035-f200968a6e72',
  Travel: 'photo-1530789253388-582c481c54b0',
  Career: 'photo-1497366216548-37526070297c',
  Education: 'photo-1434030216411-0b793f4b4173',
  'Personal Growth': 'photo-1470252649378-9c29740c9fa8',
}

const categoryOptions = [
  { name: 'Lifestyle', icon: Heart },
  { name: 'Travel', icon: Plane },
  { name: 'Career', icon: BriefcaseBusiness },
  { name: 'Education', icon: GraduationCap },
  { name: 'Personal Growth', icon: Flower2 },
]

const exploreIdeas = [
  {
    title: 'Your dream lifestyle',
    description: 'Collect the little things that make your ideal everyday life.',
    category: 'Lifestyle',
    emoji: '🏡',
  },
  {
    title: 'Places around the world',
    description: 'Create a collection of destinations you want to explore.',
    category: 'Travel',
    emoji: '✈️',
  },
  {
    title: 'Your future career',
    description: 'Visualize your professional goals and achievements.',
    category: 'Career',
    emoji: '💼',
  },
  {
    title: 'Learning and education',
    description: 'Keep your academic goals and dreams in sight.',
    category: 'Education',
    emoji: '📚',
  },
  {
    title: 'Becoming your best self',
    description: 'Celebrate growth, habits and personal milestones.',
    category: 'Personal Growth',
    emoji: '🌱',
  },
]

function Dashboard() {
  const [boards, setBoards] = useState(() => {
    try {
      const saved = localStorage.getItem('futureu_boards')
      return saved ? JSON.parse(saved) : initialBoards
    } catch {
      return initialBoards
    }
  })

  const [activePage, setActivePage] = useState('Dashboard')
  const [activeCategory, setActiveCategory] = useState('All Boards')
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [selectedBoard, setSelectedBoard] = useState(null)
  const [openMenuId, setOpenMenuId] = useState(null)

  const [showBoardModal, setShowBoardModal] = useState(false)
  const [editingBoard, setEditingBoard] = useState(null)

  const [boardName, setBoardName] = useState('')
  const [boardCategory, setBoardCategory] = useState('Lifestyle')

  const [profileName, setProfileName] = useState(
    () => localStorage.getItem('futureu_profile_name') || 'Y'
  )
  const [savedProfileName, setSavedProfileName] = useState(
    () => localStorage.getItem('futureu_profile_name') || 'Y'
  )

  useEffect(() => {
    localStorage.setItem('futureu_boards', JSON.stringify(boards))
  }, [boards])

  // Keep the editor's expected name property consistent.
  if (selectedBoard) {
    return (
      <BoardEditor
        board={{
          ...selectedBoard,
          name: selectedBoard.title,
        }}
        onBack={() => setSelectedBoard(null)}
      />
    )
  }

  const filteredBoards = boards.filter(board => {
    const matchesCategory =
      activeCategory === 'All Boards' ||
      board.category === activeCategory

    const matchesSearch = board.title
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  function openCreateModal(category = 'Lifestyle') {
    setEditingBoard(null)
    setBoardName('')
    setBoardCategory(category)
    setShowBoardModal(true)
    setOpenMenuId(null)
  }

  function openEditModal(board) {
    setEditingBoard(board)
    setBoardName(board.title)
    setBoardCategory(board.category)
    setShowBoardModal(true)
    setOpenMenuId(null)
  }

  function saveBoard(event) {
    event.preventDefault()

    if (!boardName.trim()) return

    if (editingBoard) {
      setBoards(previous =>
        previous.map(board =>
          board.id === editingBoard.id
            ? {
                ...board,
                title: boardName.trim(),
                category: boardCategory,
                image: categoryImages[boardCategory],
              }
            : board
        )
      )
    } else {
      const newBoard = {
        id: Date.now(),
        title: boardName.trim(),
        category: boardCategory,
        image: categoryImages[boardCategory],
        color: '#f7e5ed',
      }

      setBoards(previous => [newBoard, ...previous])
    }

    setActivePage('Dashboard')
    setActiveCategory('All Boards')
    setSearch('')
    setShowBoardModal(false)
    setEditingBoard(null)
  }

  function deleteBoard(board) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${board.title}"? This will also delete its saved vision board content.`
    )

    if (!confirmed) return

    setBoards(previous =>
      previous.filter(item => item.id !== board.id)
    )

    localStorage.removeItem(`futureu_board_${board.id}`)
    setOpenMenuId(null)
  }

  function openPage(page) {
    setActivePage(page)
    setSidebarOpen(false)
    setOpenMenuId(null)
    setSearch('')
    setActiveCategory('All Boards')
  }

  function saveProfile() {
    const name = profileName.trim() || 'Y'
    setProfileName(name)
    setSavedProfileName(name)
    localStorage.setItem('futureu_profile_name', name)
    alert('Your profile name has been saved!')
  }

  const navItems = [
    { name: 'Dashboard', icon: Home },
    { name: 'My Boards', icon: LayoutGrid },
    { name: 'Explore', icon: Compass },
  ]

  return (
    <div
      className="min-h-screen bg-[#fffaf8] flex"
      onClick={() => {
        if (openMenuId !== null) setOpenMenuId(null)
      }}
    >
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        onClick={event => event.stopPropagation()}
        className={`fixed md:sticky top-0 left-0 z-50 w-64 h-screen bg-white border-r border-pink-100 p-6 flex flex-col transition-transform duration-300 ${
          sidebarOpen
            ? 'translate-x-0'
            : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#f5d9e5] p-2 rounded-xl">
              <Sparkles size={21} className="text-[#b66b91]" />
            </div>
            <span className="text-2xl font-bold">
              FutureU<span className="text-[#d78aab]">.</span>
            </span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-xs uppercase tracking-widest text-[#b29eae] mt-12 mb-4">
          Workspace
        </p>

        <nav className="space-y-2">
          {navItems.map(item => {
            const Icon = item.icon
            const active = activePage === item.name

            return (
              <button
                key={item.name}
                onClick={() => openPage(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                  active
                    ? 'bg-[#f9eaf0] text-[#bd7294]'
                    : 'text-[#998797] hover:bg-[#fff4f7]'
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto">
          <div className="bg-[#fff3f5] rounded-2xl p-4 mb-5">
            <Sparkles className="text-[#d78aab]" size={20} />
            <p className="font-semibold text-sm mt-3">
              A little reminder
            </p>
            <p className="text-xs text-[#a38c9a] mt-2 leading-relaxed">
              Every big dream begins with a small step.
            </p>
          </div>

          <button
            onClick={() => openPage('Settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              activePage === 'Settings'
                ? 'bg-[#f9eaf0] text-[#bd7294]'
                : 'text-[#998797] hover:bg-[#fff4f7]'
            }`}
          >
            <Settings size={19} />
            Settings
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 px-5 md:px-10 lg:px-14 py-7">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 bg-white rounded-xl"
          >
            <Menu size={21} />
          </button>

          <div>
            <p className="text-sm text-[#a38c9a]">
              Your personal space
            </p>
            <h1 className="text-xl font-semibold">
              {activePage === 'Dashboard' && 'Your creative space ✨'}
              {activePage === 'My Boards' && 'All your vision boards 💗'}
              {activePage === 'Explore' && 'Find your inspiration ✨'}
              {activePage === 'Settings' && 'Your settings ⚙️'}
            </h1>
          </div>

          <div className="w-10 h-10 rounded-full bg-[#f5d9e5] flex items-center justify-center font-semibold text-[#b66b91]">
            {savedProfileName.charAt(0).toUpperCase()}
          </div>
        </header>

        {/* Dashboard welcome banner */}
        {activePage === 'Dashboard' && (
          <section className="mt-9 bg-[#f8e9ed] rounded-[28px] p-7 md:p-10 relative overflow-hidden">
            <div className="relative z-10 max-w-xl">
              <div className="flex items-center gap-2 text-[#bd7294] text-sm font-medium">
                <Sparkles size={17} />
                YOUR JOURNEY STARTS HERE
              </div>

              <h2 className="text-3xl md:text-4xl font-semibold mt-4 leading-tight">
                Dream a little.
                <br />
                Believe a little more.
              </h2>

              <p className="text-[#927f8e] mt-4 leading-relaxed">
                Your dreams deserve a place to grow.
                Start collecting the things that inspire you.
              </p>

              <button
                onClick={() => openCreateModal()}
                className="mt-6 flex items-center gap-2 bg-[#d78aab] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#bd7294] transition"
              >
                <Plus size={18} />
                Create new board
              </button>
            </div>

            <div className="absolute -right-12 -bottom-20 w-64 h-64 bg-[#f1d5e1] rounded-full" />
            <div className="absolute right-24 top-10 text-[#d78aab]/40">
              <Sparkles size={65} />
            </div>
            <Heart
              className="absolute right-16 bottom-12 text-[#d78aab]/50"
              size={35}
            />
          </section>
        )}

        {/* Board listing */}
        {(activePage === 'Dashboard' || activePage === 'My Boards') && (
          <section className="mt-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">
                  {activePage === 'My Boards'
                    ? 'Your collection'
                    : 'My vision boards'}
                </h2>
                <p className="text-sm text-[#a38c9a] mt-1">
                  A collection of everything you're dreaming of.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-white border border-pink-100 px-4 py-3 rounded-xl">
                <Search size={17} className="text-[#b29eae]" />
                <input
                  type="text"
                  placeholder="Search boards..."
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  className="outline-none bg-transparent text-sm w-full sm:w-36"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto mt-7 pb-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition ${
                    activeCategory === category
                      ? 'bg-[#d78aab] text-white'
                      : 'bg-white text-[#998797] border border-pink-100 hover:bg-[#fff1f5]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Board cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              <button
                onClick={() => openCreateModal()}
                className="min-h-64 border-2 border-dashed border-[#eac8d6] rounded-3xl flex flex-col items-center justify-center gap-3 text-[#bd7294] hover:bg-[#fff4f7] transition"
              >
                <div className="w-14 h-14 bg-[#f9eaf0] rounded-2xl flex items-center justify-center">
                  <Plus size={27} />
                </div>
                <span className="font-semibold">Create a new board</span>
                <span className="text-xs text-[#a38c9a]">
                  Your next dream starts here
                </span>
              </button>

              {filteredBoards.map(board => (
                <div
                  key={board.id}
                  className="bg-white rounded-3xl p-3 border border-pink-100 hover:shadow-xl hover:shadow-pink-100/60 transition group"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedBoard(board)}
                    onKeyDown={event => {
                      if (event.key === 'Enter') setSelectedBoard(board)
                    }}
                    className="cursor-pointer"
                  >
                    <div
                      className="h-48 rounded-2xl overflow-hidden relative"
                      style={{ backgroundColor: board.color }}
                    >
                      <img
                        src={`https://images.unsplash.com/${board.image}?w=600`}
                        alt={board.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>

                    <div className="px-2 py-4">
                      <p className="text-xs text-[#bd7294] font-medium">
                        {board.category}
                      </p>
                      <h3 className="font-semibold text-lg mt-1">
                        {board.title}
                      </h3>
                      <p className="text-xs text-[#aa99a6] mt-2">
                        A little piece of your future ✨
                      </p>
                    </div>
                  </div>

                  {/* Board actions menu */}
                  <div className="relative">
                    <button
                      onClick={event => {
                        event.stopPropagation()
                        setOpenMenuId(
                          openMenuId === board.id ? null : board.id
                        )
                      }}
                      className="absolute -top-[245px] right-2 z-10 bg-white/95 rounded-full p-2 shadow-sm hover:bg-pink-50"
                      aria-label={`Manage ${board.title}`}
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {openMenuId === board.id && (
                      <div
                        onClick={event => event.stopPropagation()}
                        className="absolute right-0 bottom-10 z-30 w-44 rounded-xl border border-pink-100 bg-white p-2 shadow-xl"
                      >
                        <button
                          onClick={() => {
                            setSelectedBoard(board)
                            setOpenMenuId(null)
                          }}
                          className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-pink-50"
                        >
                          <LayoutGrid size={16} />
                          Open board
                        </button>

                        <button
                          onClick={() => openEditModal(board)}
                          className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-pink-50"
                        >
                          <Pencil size={16} />
                          Edit details
                        </button>

                        <button
                          onClick={() => deleteBoard(board)}
                          className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                          Delete board
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {filteredBoards.length === 0 && (
              <div className="text-center py-12 text-[#a38c9a]">
                No boards found. Try another search.
              </div>
            )}
          </section>
        )}

        {/* Explore page */}
        {activePage === 'Explore' && (
          <section className="mt-10">
            <div className="rounded-3xl bg-[#f8e9ed] p-7 md:p-9">
              <Sparkles className="text-[#bd7294]" size={25} />
              <h2 className="text-2xl font-semibold mt-3">
                Imagine the life you want.
              </h2>
              <p className="text-sm text-[#927f8e] mt-2">
                Choose an inspiration category and start building your vision.
              </p>
            </div>

            <h2 className="text-xl font-semibold mt-9 mb-5">
              Explore ideas
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {exploreIdeas.map(idea => (
                <div
                  key={idea.category}
                  className="rounded-3xl bg-white border border-pink-100 p-6 hover:shadow-lg transition"
                >
                  <div className="text-4xl mb-4">{idea.emoji}</div>
                  <h3 className="font-semibold text-lg">{idea.title}</h3>
                  <p className="text-sm text-[#a38c9a] mt-2 leading-relaxed">
                    {idea.description}
                  </p>
                  <button
                    onClick={() => openCreateModal(idea.category)}
                    className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#bd7294] hover:text-pink-700"
                  >
                    <Plus size={16} />
                    Create this board
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Settings page */}
        {activePage === 'Settings' && (
          <section className="mt-10 max-w-2xl">
            <div className="rounded-3xl border border-pink-100 bg-white p-6 md:p-8">
              <h2 className="text-xl font-semibold">Profile settings</h2>
              <p className="text-sm text-[#a38c9a] mt-1">
                Customize how your personal space appears.
              </p>

              <label className="block text-sm font-medium mt-7">
                Your display name
              </label>

              <input
                value={profileName}
                onChange={event => setProfileName(event.target.value)}
                maxLength={30}
                placeholder="Enter your name"
                className="w-full mt-2 rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-[#d78aab]"
              />

              <button
                onClick={saveProfile}
                className="mt-4 flex items-center gap-2 rounded-full bg-[#d78aab] px-6 py-3 text-sm font-medium text-white hover:bg-[#bd7294]"
              >
                <Check size={17} />
                Save profile
              </button>
            </div>

            <div className="rounded-3xl border border-pink-100 bg-white p-6 md:p-8 mt-5">
              <h2 className="text-xl font-semibold">Your workspace</h2>
              <p className="text-sm text-[#a38c9a] mt-2">
                You currently have {boards.length} vision board
                {boards.length === 1 ? '' : 's'} saved in this browser.
              </p>
              <button
                onClick={() => openPage('My Boards')}
                className="mt-5 rounded-full border border-pink-200 px-5 py-2.5 text-sm text-[#bd7294] hover:bg-pink-50"
              >
                Manage my boards
              </button>
            </div>
          </section>
        )}

        <footer className="text-center text-xs text-[#b29eae] mt-16 pb-5">
          Made with ♡ for the person you're becoming.
        </footer>
      </main>

      {/* Create / Edit board modal */}
      {showBoardModal && (
        <div className="fixed inset-0 z-[60] bg-[#493b49]/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] p-7 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center">
              <div>
                <div className="flex items-center gap-2 text-[#d78aab] text-sm">
                  <Sparkles size={17} />
                  {editingBoard ? 'UPDATE YOUR BOARD' : 'NEW BEGINNING'}
                </div>

                <h2 className="text-2xl font-semibold mt-2">
                  {editingBoard ? 'Edit your board' : 'Create your board'}
                </h2>
              </div>

              <button
                onClick={() => setShowBoardModal(false)}
                className="p-2 rounded-full bg-[#fff3f5] text-[#bd7294]"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={saveBoard} className="mt-7">
              <label className="text-sm font-medium">
                Board name
              </label>

              <input
                type="text"
                required
                maxLength={50}
                value={boardName}
                onChange={event => setBoardName(event.target.value)}
                placeholder="e.g. My dream life in 2027"
                className="w-full mt-2 border border-pink-100 rounded-xl px-4 py-3 outline-none focus:border-[#d78aab] text-sm"
              />

              <label className="text-sm font-medium block mt-6">
                Choose a category
              </label>

              <div className="grid grid-cols-2 gap-3 mt-3">
                {categoryOptions.map(item => {
                  const Icon = item.icon

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setBoardCategory(item.name)}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-sm transition ${
                        boardCategory === item.name
                          ? 'border-[#d78aab] bg-[#fff1f5] text-[#bd7294]'
                          : 'border-pink-100 text-[#998797] hover:bg-[#fffaf8]'
                      }`}
                    >
                      <Icon size={17} />
                      {item.name}
                    </button>
                  )
                })}
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setShowBoardModal(false)}
                  className="flex-1 border border-pink-100 rounded-full py-3 text-sm text-[#998797]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!boardName.trim()}
                  className="flex-1 bg-[#d78aab] text-white rounded-full py-3 text-sm font-medium disabled:opacity-50 hover:bg-[#bd7294]"
                >
                  {editingBoard ? 'Save changes' : 'Create board'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
