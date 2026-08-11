import { useEffect, useMemo, useState } from 'react'

type Filter = 'suspects' | 'weapons' | 'locations' | 'marked' | 'available'
type ItemStatus = 'none' | 'mine'

interface ItemState {
  id: string
  name: string
  category: 'suspect' | 'weapon' | 'location'
  imageSrc: string
  status: ItemStatus
}

const IMAGE_FILES = import.meta.glob('./images/*.png', { eager: true, import: 'default' }) as Record<string, string>

const SUSPECTS: { name: string; file: string }[] = [
  { name: 'Cozinheiro', file: '1_cozinheiro.png' },
  { name: 'Empregada', file: '1_empregada.png' },
  { name: 'Esposa', file: '1_esposa.png' },
  { name: 'Jardineiro', file: '1_jardineiro.png' },
  { name: 'Mordomo', file: '1_mordomo.png' },
  { name: 'Motorista', file: '1_motorista.png' },
  { name: 'Vizinho', file: '1_vizinho.png' },
]

const WEAPONS: { name: string; file: string }[] = [
  { name: 'Abajur', file: '2_abajur.png' },
  { name: 'Arma', file: '2_arma.png' },
  { name: 'Chave de boca', file: '2_chave de boca.png' },
  { name: 'Faca', file: '2_faca.png' },
  { name: 'Martelo', file: '2_martelo.png' },
  { name: 'Tesoura de poda', file: '2_tesoura de poda.png' },
  { name: 'Veneno', file: '2_veneno.png' },
]

const LOCATIONS: { name: string; file: string }[] = [
  { name: 'Banheiro', file: '3_banheiro.png' },
  { name: 'Biblioteca', file: '3_biblioteca.png' },
  { name: 'Cozinha', file: '3_cozinha.png' },
  { name: 'Escadaria', file: '3_escadaria.png' },
  { name: 'Escritório', file: '3_escritorio.png' },
  { name: 'Hall central', file: '3_hall central.png' },
  { name: 'Quarto', file: '3_quarto.png' },
  { name: 'Sala de jantar', file: '3_sala de jantar.png' },
  { name: 'Suite', file: '3_suite.png' },
  { name: 'Varanda', file: '3_varanda.png' },
]

function buildItems(): ItemState[] {
  const src = (file: string) => IMAGE_FILES[`./images/${file}`] ?? ''

  return [
    ...SUSPECTS.map((item) => ({ id: item.file, name: item.name, imageSrc: src(item.file), category: 'suspect' as const, status: 'none' as const })),
    ...WEAPONS.map((item) => ({ id: item.file, name: item.name, imageSrc: src(item.file), category: 'weapon' as const, status: 'none' as const })),
    ...LOCATIONS.map((item) => ({ id: item.file, name: item.name, imageSrc: src(item.file), category: 'location' as const, status: 'none' as const })),
  ]
}

function ItemCard({
  item,
  compactViewport,
  onToggle,
}: {
  item: ItemState
  compactViewport: boolean
  onToggle: () => void
}) {
  const checked = item.status !== 'none'

  return (
    <button
      onClick={onToggle}
      className={`${compactViewport ? 'w-[92%]' : 'w-[85%]'} mx-auto flex flex-col items-stretch gap-2.5 p-2.5 bg-white border border-[#c4bfb0] rounded-[3px] active:scale-[0.99] transition-all duration-100 text-left`}
      style={{ backgroundColor: checked ? '#e8f4ec' : 'white' }}
    >
      <div className="relative w-full aspect-square overflow-hidden rounded-[2px] border border-[#d8d2c2] bg-[#f5f0e8]">
        {item.imageSrc ? (
          <img
            src={item.imageSrc}
            alt={item.name}
            className={`w-full h-full object-cover transition-all duration-150 ${checked ? 'grayscale opacity-70' : ''}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#a09585]">Sem imagem</div>
        )}
        <span
          className={`absolute top-1.5 right-1.5 w-7 h-7 rounded-full border-2 flex items-center justify-center font-mono text-base font-bold transition-all ${checked ? 'border-[#1a5c2c] bg-[#e8f4ec] text-[#1a5c2c]' : 'border-[#c4bfb0] bg-white text-transparent'}`}
          aria-hidden="true"
        >
          ✓
        </span>
      </div>
      <span className={`font-sans text-sm font-semibold leading-tight ${checked ? 'text-[#1a5c2c]' : 'text-[#1a1612]'}`}>
        {item.name}
      </span>
    </button>
  )
}

export default function App() {
  const [items, setItems] = useState<ItemState[]>(buildItems)
  const [selectedFilters, setSelectedFilters] = useState<Filter[]>(['suspects', 'weapons', 'locations'])
  const [viewportWidth, setViewportWidth] = useState(() => (typeof window === 'undefined' ? 390 : window.innerWidth))
  const [compactViewport, setCompactViewport] = useState(() => (
    typeof window === 'undefined' ? false : window.innerWidth <= 430 || window.innerHeight <= 780
  ))

  useEffect(() => {
    const onResize = () => {
      setViewportWidth(window.innerWidth)
      setCompactViewport(window.innerWidth <= 430 || window.innerHeight <= 780)
    }

    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const filters: { key: Filter; label: string }[] = [
    { key: 'suspects', label: 'Suspeitos' },
    { key: 'weapons', label: 'Armas' },
    { key: 'locations', label: 'Locais' },
    { key: 'marked', label: 'Marcados' },
    { key: 'available', label: 'Disponíveis' },
  ]

  const categoryMap: Record<ItemState['category'], Filter> = {
    suspect: 'suspects',
    weapon: 'weapons',
    location: 'locations',
  }

  const selectedCategories = selectedFilters.filter((f) => f === 'suspects' || f === 'weapons' || f === 'locations')
  const selectedStatuses = selectedFilters.filter((f) => f === 'marked' || f === 'available')

  const visible = useMemo(() => items.filter((item) => {
    const categoryPass = selectedCategories.length === 0 || selectedCategories.includes(categoryMap[item.category])
    const statusPass = selectedStatuses.length === 0
      || (selectedStatuses.includes('marked') && item.status !== 'none')
      || (selectedStatuses.includes('available') && item.status === 'none')

    return categoryPass && statusPass
  }), [items, selectedCategories, selectedStatuses])

  const shownCats: { key: ItemState['category']; label: string; icon: string }[] = [
    { key: 'suspect', label: 'Suspeitos', icon: '🕵️' },
    { key: 'weapon', label: 'Armas', icon: '🔪' },
    { key: 'location', label: 'Locais', icon: '📍' },
  ]

  const renderedCats = selectedCategories.length === 0
    ? shownCats
    : shownCats.filter((c) => selectedCategories.includes(categoryMap[c.key]))

  const minButtonWidth = 88
  const gap = 6
  const colsThatFit = Math.floor((viewportWidth + gap) / (minButtonWidth + gap))
  const minColsForTwoRows = Math.ceil(filters.length / 2)
  const filterColumns = Math.max(minColsForTwoRows, Math.min(filters.length, colsThatFit))

  const toggleFilter = (filter: Filter) => {
    setSelectedFilters((prev) => (
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    ))
  }

  const toggleItem = (itemId: string) => {
    setItems((prev) => prev.map((item) => (
      item.id === itemId
        ? { ...item, status: item.status === 'none' ? 'mine' : 'none' }
        : item
    )))
  }

  const clearSheet = () => {
    setItems(buildItems())
  }

  return (
    <div className="min-h-screen flex flex-col w-full mx-auto px-2 sm:px-3">
      <header className="sticky top-0 z-30 bg-[#f5f0e8]/95 backdrop-blur-sm border-b border-[#c4bfb0] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono font-bold text-sm tracking-widest text-[#1a1612]">🕵️ SUSPEITO</div>
            <div className="font-mono text-[10px] tracking-widest text-[#6b6155] uppercase">Minha investigação</div>
          </div>
          <button
            onClick={clearSheet}
            className="px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase rounded-[2px] border border-[#8b1a1a] text-[#8b1a1a] hover:bg-[#f9e8e8]"
          >
            Limpar
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-2 pt-4 pb-4">
        <div className="grid gap-1.5 pb-2" style={{ gridTemplateColumns: `repeat(${filterColumns}, minmax(0, 1fr))` }}>
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => toggleFilter(f.key)}
              className={`w-full px-2 py-1.5 font-mono text-[10px] tracking-widest uppercase rounded-[2px] border transition-all flex items-center justify-center gap-1 ${
                selectedFilters.includes(f.key)
                  ? 'bg-[#8b1a1a] text-[#f5f0e8] border-[#8b1a1a]'
                  : 'bg-transparent text-[#6b6155] border-[#c4bfb0] hover:border-[#2c2520]'
              }`}
            >
              <span className={`w-3 h-3 border rounded-[2px] flex items-center justify-center text-[9px] leading-none ${selectedFilters.includes(f.key) ? 'border-[#f5f0e8]' : 'border-[#a09585]'}`}>
                {selectedFilters.includes(f.key) ? '✓' : ''}
              </span>
              {f.label}
            </button>
          ))}
        </div>

        <div className="font-mono text-[10px] tracking-widest uppercase text-[#6b6155] mb-3">
          Toque no quadro para marcar ou desmarcar.
        </div>

        {renderedCats.map((cat) => {
          const catItems = visible.filter((item) => item.category === cat.key)
          if (catItems.length === 0) return null

          return (
            <section key={cat.key} className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-base">{cat.icon}</span>
                <span className="font-mono text-xs tracking-widest uppercase text-[#6b6155]">{cat.label}</span>
                <div className="flex-1 h-px bg-[#c4bfb0]" />
                <span className="font-mono text-[10px] text-[#a09585]">
                  {catItems.filter((i) => i.status !== 'none').length}/{catItems.length}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                {catItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    compactViewport={compactViewport}
                    onToggle={() => toggleItem(item.id)}
                  />
                ))}
              </div>
            </section>
          )
        })}

        {visible.length === 0 && (
          <div className="text-center py-12 font-mono text-sm text-[#a09585]">
            Nenhum item para exibir com os filtros atuais.
          </div>
        )}
      </main>
    </div>
  )
}
