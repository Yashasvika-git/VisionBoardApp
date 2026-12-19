
import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas-pro'
import {
  ArrowLeft,
  Plus,
  Image as ImageIcon,
  Type,
  Sticker,
  Download,
  Trash2,
  Copy,
  RotateCw,
  ChevronUp,
  ChevronDown,
  Palette,
  X,
  Check,
} from 'lucide-react'

const backgrounds = [
  '#fff7f4',
  '#fce7f3',
  '#ede9fe',
  '#e0f2fe',
  '#ecfccb',
  '#fef3c7',
  '#ffffff',
]

const stickers = ['✨', '💗', '🌸', '🦋', '🌈', '⭐', '☁️', '🌷', '🎀', '💫', '🌻', '🧸']

const initialItems = []

function createPosition(index) {
  const positions = [
    { x: 5, y: 5 },
    { x: 38, y: 5 },
    { x: 68, y: 5 },
    { x: 5, y: 43 },
    { x: 38, y: 43 },
    { x: 68, y: 43 },
    { x: 20, y: 70 },
    { x: 52, y: 70 },
  ]

  return positions[index % positions.length]
}

function BoardEditor({ board, onBack }) {
  const storageKey = `futureu_board_${board.id}`

  const canvasRef = useRef(null)
  const dragRef = useRef(null)
  const fileInputRef = useRef(null)

  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved).items || initialItems : initialItems
    } catch {
      return initialItems
    }
  })

  const [background, setBackground] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved).background || backgrounds[0] : backgrounds[0]
    } catch {
      return backgrounds[0]
    }
  })

  const [selectedId, setSelectedId] = useState(null)
  const [showImageOptions, setShowImageOptions] = useState(false)
  const [showTextOptions, setShowTextOptions] = useState(false)
  const [showStickers, setShowStickers] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [textValue, setTextValue] = useState('')
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ items, background })
    )
  }, [items, background, storageKey])

  const selectedItem = items.find(item => item.id === selectedId)

  function updateItem(id, changes) {
    setItems(previous =>
      previous.map(item =>
        item.id === id ? { ...item, ...changes } : item
      )
    )
  }

  function addItem(item) {
    const position = createPosition(items.length)

    const newItem = {
      id: crypto.randomUUID(),
      x: position.x,
      y: position.y,
      width: item.type === 'sticker' ? 90 : 190,
      height: item.type === 'sticker' ? 90 : 170,
      rotation: 0,
      ...item,
    }

    setItems(previous => [...previous, newItem])
    setSelectedId(newItem.id)
  }

  function addImageFromUrl() {
    if (!imageUrl.trim()) return

    addItem({
      type: 'image',
      src: imageUrl.trim(),
    })

    setImageUrl('')
    setShowImageOptions(false)
  }

  function addImageFromFile(event) {
  const file = event.target.files?.[0]
  if (!file) return

  const reader = new FileReader()

  reader.onload = () => {
    addItem({
      type: 'image',
      src: reader.result,
    })
  }

  reader.onerror = () => {
    alert('Unable to read this image.')
  }

  reader.readAsDataURL(file)
  event.target.value = ''
  setShowImageOptions(false)
}
  function addText() {
    if (!textValue.trim()) return

    addItem({
      type: 'text',
      text: textValue.trim(),
      fontSize: 23,
      color: '#654b60',
      cardColor: '#ffffff',
    })

    setTextValue('')
    setShowTextOptions(false)
  }

  function addSticker(emoji) {
    addItem({
      type: 'sticker',
      emoji,
    })

    setShowStickers(false)
  }

  function deleteSelected() {
    if (!selectedId) return

    setItems(previous => previous.filter(item => item.id !== selectedId))
    setSelectedId(null)
  }

  function duplicateSelected() {
    if (!selectedItem) return

    const copy = {
      ...selectedItem,
      id: crypto.randomUUID(),
      x: Math.min(selectedItem.x + 5, 85),
      y: Math.min(selectedItem.y + 5, 85),
    }

    setItems(previous => [...previous, copy])
    setSelectedId(copy.id)
  }

  function rotateSelected() {
    if (!selectedItem) return

    updateItem(selectedItem.id, {
      rotation: (selectedItem.rotation + 15) % 360,
    })
  }

  function moveLayer(direction) {
    if (!selectedItem) return

    setItems(previous => {
      const index = previous.findIndex(item => item.id === selectedId)
      const nextIndex = index + direction

      if (nextIndex < 0 || nextIndex >= previous.length) return previous

      const updated = [...previous]
      ;[updated[index], updated[nextIndex]] = [
        updated[nextIndex],
        updated[index],
      ]

      return updated
    })
  }

  function startDrag(event, item, mode = 'move') {
    if (event.button !== 0) return

    event.preventDefault()
    event.stopPropagation()

    setSelectedId(item.id)

    dragRef.current = {
      id: item.id,
      mode,
      startX: event.clientX,
      startY: event.clientY,
      initialX: item.x,
      initialY: item.y,
      initialWidth: item.width,
      initialHeight: item.height,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    const drag = dragRef.current
    const canvas = canvasRef.current

    if (!drag || !canvas) return

    const rect = canvas.getBoundingClientRect()
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (drag.mode === 'move') {
      const newX = drag.initialX + (dx / rect.width) * 100
      const newY = drag.initialY + (dy / rect.height) * 100

      updateItem(drag.id, {
        x: Math.max(0, Math.min(95, newX)),
        y: Math.max(0, Math.min(95, newY)),
      })
    }

    if (drag.mode === 'resize') {
      updateItem(drag.id, {
        width: Math.max(70, Math.min(550, drag.initialWidth + dx)),
        height: Math.max(70, Math.min(550, drag.initialHeight + dy)),
      })
    }
  }

  function stopDrag() {
    dragRef.current = null
  }

  async function exportBoard() {
    if (!canvasRef.current) return

    setExporting(true)

    try {
      setSelectedId(null)

      await new Promise(resolve => setTimeout(resolve, 150))

      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: background,
        scale: 2,
        useCORS: true,
        logging: false,
      })

      const link = document.createElement('a')
      const boardName = board?.name || board?.title || 'My-Vision-Board'
link.download = `${boardName.replace(/[^a-z0-9]/gi, '-')}-vision-board.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (error) {
      console.error('Export failed:', error)
      alert('Could not export the board. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fffaf8] text-[#493b49]">
      {/* Header */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-pink-100 bg-white/95 px-4 py-3 shadow-sm backdrop-blur sm:px-7">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-full p-2 transition hover:bg-pink-50"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={21} />
          </button>

          <div>
            <h1 className="text-lg font-bold">{board.name}</h1>
            <p className="text-xs text-gray-500">Your dreams, your canvas ✨</p>
          </div>
        </div>

        <button
          onClick={exportBoard}
          disabled={exporting}
          className="flex items-center gap-2 rounded-full bg-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-pink-600 disabled:opacity-60"
        >
          <Download size={17} />
          {exporting ? 'Exporting...' : 'Download PNG'}
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-7">
        {/* Toolbar */}
        <section className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-pink-100 bg-white p-3 shadow-sm">
          <button
            onClick={() => {
              setShowImageOptions(!showImageOptions)
              setShowTextOptions(false)
              setShowStickers(false)
            }}
            className="flex items-center gap-2 rounded-xl bg-pink-50 px-4 py-2.5 text-sm font-medium hover:bg-pink-100"
          >
            <ImageIcon size={17} /> Add Image
          </button>

          <button
            onClick={() => {
              setShowTextOptions(!showTextOptions)
              setShowImageOptions(false)
              setShowStickers(false)
            }}
            className="flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-2.5 text-sm font-medium hover:bg-purple-100"
          >
            <Type size={17} /> Add Affirmation
          </button>

          <button
            onClick={() => {
              setShowStickers(!showStickers)
              setShowImageOptions(false)
              setShowTextOptions(false)
            }}
            className="flex items-center gap-2 rounded-xl bg-yellow-50 px-4 py-2.5 text-sm font-medium hover:bg-yellow-100"
          >
            <Sticker size={17} /> Stickers
          </button>

          <div className="ml-auto flex items-center gap-2">
            <Palette size={17} className="text-gray-500" />
            {backgrounds.map(color => (
              <button
                key={color}
                onClick={() => setBackground(color)}
                aria-label={`Set background ${color}`}
                className={`h-7 w-7 rounded-full border-2 ${
                  background === color ? 'border-pink-500' : 'border-gray-200'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </section>

        {/* Add image panel */}
        {showImageOptions && (
          <section className="mb-5 rounded-2xl border border-pink-100 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Add an image</h3>
              <button onClick={() => setShowImageOptions(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={imageUrl}
                onChange={event => setImageUrl(event.target.value)}
                placeholder="Paste an image URL..."
                className="min-w-0 flex-1 rounded-xl border border-pink-200 px-4 py-3 outline-none focus:border-pink-400"
              />

              <button
                onClick={addImageFromUrl}
                className="rounded-xl bg-pink-500 px-5 py-3 font-medium text-white hover:bg-pink-600"
              >
                Add URL
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl bg-purple-100 px-5 py-3 font-medium text-purple-800 hover:bg-purple-200"
              >
                Upload file
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={addImageFromFile}
              />
            </div>
          </section>
        )}

        {/* Add text panel */}
        {showTextOptions && (
          <section className="mb-5 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Add an affirmation</h3>
              <button onClick={() => setShowTextOptions(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={textValue}
                onChange={event => setTextValue(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') addText()
                }}
                placeholder="I am creating the life I dream of..."
                className="min-w-0 flex-1 rounded-xl border border-purple-200 px-4 py-3 outline-none focus:border-purple-400"
              />

              <button
                onClick={addText}
                className="rounded-xl bg-purple-500 px-5 py-3 font-medium text-white hover:bg-purple-600"
              >
                Add text
              </button>
            </div>
          </section>
        )}

        {/* Stickers panel */}
        {showStickers && (
          <section className="mb-5 rounded-2xl border border-yellow-100 bg-white p-4 shadow-sm">
            <h3 className="mb-3 font-semibold">Choose a sticker</h3>

            <div className="flex flex-wrap gap-3">
              {stickers.map(sticker => (
                <button
                  key={sticker}
                  onClick={() => addSticker(sticker)}
                  className="rounded-xl bg-yellow-50 p-3 text-3xl hover:bg-yellow-100"
                >
                  {sticker}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Selected item controls */}
        {selectedItem && (
          <section className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-pink-200 bg-white p-3 shadow-sm">
            <span className="mr-2 text-sm font-semibold">Selected item</span>

            <button
              onClick={rotateSelected}
              className="flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200"
            >
              <RotateCw size={15} /> Rotate
            </button>

            <button
              onClick={duplicateSelected}
              className="flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200"
            >
              <Copy size={15} /> Duplicate
            </button>

            <button
              onClick={() => moveLayer(1)}
              className="rounded-lg bg-gray-100 p-2 hover:bg-gray-200"
              title="Bring forward"
            >
              <ChevronUp size={17} />
            </button>

            <button
              onClick={() => moveLayer(-1)}
              className="rounded-lg bg-gray-100 p-2 hover:bg-gray-200"
              title="Send backward"
            >
              <ChevronDown size={17} />
            </button>

            {selectedItem.type === 'text' && (
              <>
                <input
                  type="color"
                  value={selectedItem.color || '#654b60'}
                  onChange={event =>
                    updateItem(selectedId, { color: event.target.value })
                  }
                  title="Text color"
                  className="h-9 w-10 cursor-pointer rounded"
                />

                <input
                  type="range"
                  min="12"
                  max="48"
                  value={selectedItem.fontSize || 23}
                  onChange={event =>
                    updateItem(selectedId, {
                      fontSize: Number(event.target.value),
                    })
                  }
                />
              </>
            )}

            <button
              onClick={deleteSelected}
              className="ml-auto flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
            >
              <Trash2 size={15} /> Delete
            </button>
          </section>
        )}

        {/* Canvas */}
        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white p-2 shadow-md sm:p-4">
          <div
            ref={canvasRef}
            onPointerDown={event => {
              if (event.target === canvasRef.current) {
                setSelectedId(null)
              }
            }}
            className="relative mx-auto w-full overflow-hidden rounded-xl"
            style={{
              backgroundColor: background,
              height: 'min(75vh, 760px)',
              minHeight: '520px',
              touchAction: 'pan-y',
            }}
          >
            {items.length === 0 && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="mb-3 text-5xl">🌷</div>
                <h2 className="text-xl font-bold text-[#755c70]">
                  Your dream life starts here
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Add pictures, affirmations and stickers to begin.
                </p>
              </div>
            )}

            {items.map((item, index) => (
              <div
                key={item.id}
                onPointerDown={event => startDrag(event, item)}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDrag}
                onPointerCancel={stopDrag}
                onLostPointerCapture={stopDrag}
                onClick={event => {
                  event.stopPropagation()
                  setSelectedId(item.id)
                }}
                className={`absolute select-none ${
                  selectedId === item.id
                    ? 'outline outline-2 outline-pink-500'
                    : ''
                }`}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  width: item.width,
                  height: item.height,
                  transform: `rotate(${item.rotation || 0}deg)`,
                  zIndex: index + 1,
                  cursor: dragRef.current?.id === item.id ? 'grabbing' : 'grab',
                  touchAction: 'none',
                }}
              >
                {item.type === 'image' && (
                  <img
                    src={item.src}
                    alt="Vision board image"
                    draggable={false}
                    className="pointer-events-none h-full w-full rounded-xl object-cover shadow-md"
                  />
                )}

                {item.type === 'text' && (
                  <div
                    className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl p-3 text-center shadow-md"
                    style={{
                      backgroundColor: item.cardColor || '#ffffff',
                      color: item.color || '#654b60',
                      fontSize: `${item.fontSize || 23}px`,
                      fontFamily: 'Georgia, serif',
                      fontWeight: 600,
                    }}
                  >
                    {item.text}
                  </div>
                )}

                {item.type === 'sticker' && (
                  <div className="flex h-full w-full items-center justify-center text-6xl">
                    {item.emoji}
                  </div>
                )}

                {selectedId === item.id && (
                  <button
                    onPointerDown={event => startDrag(event, item, 'resize')}
                    onPointerMove={handlePointerMove}
                    onPointerUp={stopDrag}
                    onPointerCancel={stopDrag}
                    onLostPointerCapture={stopDrag}
                    className="absolute -bottom-2 -right-2 z-20 h-6 w-6 touch-none rounded-full border-2 border-white bg-pink-500 shadow-md"
                    title="Drag to resize"
                    aria-label="Resize item"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-gray-500">
          Drag items to move them. Select an item to resize, rotate, duplicate or delete it.
        </p>
      </main>
    </div>
  )
}

export default BoardEditor
