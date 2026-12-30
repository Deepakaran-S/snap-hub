import { THEME_PAGES, type ThemePage } from '../data/pages'
import { POSTERS } from '../data/posters'
import { Link } from '../lib/router'
import { rupees, SIZES } from '../lib/shop'
import { Card } from './Posters'

export function ThemeView({ page }: { page: ThemePage }) {
  const mine = POSTERS.filter((p) => p.theme === page.theme)
  const rest = POSTERS.filter((p) => p.theme !== page.theme).slice(0, 8 - (mine.length % 4))
  const grid = 'mt-10 grid grid-cols-2 gap-x-3 gap-y-9 wide:grid-cols-4 wide:gap-x-6 wide:gap-y-14'
  return (
    <div className="px-4 pt-28 pb-24 wide:px-8 wide:pt-36">
      <h1 className="big text-[clamp(2.7rem,8vw,8.5rem)]">{page.name}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-snug wide:text-xl">{page.intro} From {rupees(SIZES.A6.price)} for A6, any three A5 for {rupees(SIZES.A5.packOf3!)}, delivered all over India.</p>
      <nav aria-label="Themes" className="noscroll -mx-4 mt-8 flex gap-1 overflow-x-auto px-4 py-1 wide:mx-0 wide:flex-wrap wide:px-0">
        {THEME_PAGES.map((p) => <Link key={p.path} to={p.path} aria-current={p === page ? 'page' : undefined} className={`flex h-11 shrink-0 items-center px-4 font-bold ${p === page ? 'bg-ink text-white' : 'hover:bg-white'}`}>{p.name.replace(' posters', '')}</Link>)}
      </nav>
      <ul className={grid}>{mine.map((p) => <li key={p.id}><Card poster={p} /></li>)}</ul>
      <h2 className="big mt-24 text-[clamp(2.2rem,5vw,4.5rem)]">More to mix in</h2>
      <ul className={grid}>{rest.map((p) => <li key={p.id}><Card poster={p} /></li>)}</ul>
    </div>
  )
}
