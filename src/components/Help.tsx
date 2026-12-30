import { LINKS } from '../data/pages'
import { Link } from '../lib/router'
import { rupees, SHOP, SIZE_KEYS, SIZES } from '../lib/shop'

const ASK = [
  ['How do I order?', 'Add posters, open your order and tap Order on WhatsApp. The list and total are already typed. Send it with your address.'],
  ['How do I pay?', 'We confirm the total with delivery in the chat, then tell you how to pay.'],
  ['Where do you deliver?', 'All over India. Send your address in the chat and we confirm the delivery charge before you pay.'],
  ['Which photo works best?', 'The original from your gallery. Photos forwarded on WhatsApp lose quality, so send yours as a document.'],
  ['Can I mix designs in a pack?', 'Yes. Any three posters of the same size count, your own photos too.'],
]

export function Help() {
  return (
    <footer id="help" className="on-dark overflow-hidden bg-ultra text-white">
      <div className="grid gap-14 px-4 pt-16 pb-14 wide:grid-cols-2 wide:gap-20 wide:px-8 wide:pt-28">
        <div>
          <h2 className="big text-[clamp(2.7rem,6vw,6rem)]">Rates</h2>
          <table className="mt-8 w-full text-left">
            <thead><tr>{['Size', 'One', 'Any three'].map((h) => <th key={h} className="pb-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {SIZE_KEYS.map((s) => (
                <tr key={s} className="border-t-2 border-white/35 align-baseline">
                  <th scope="row" className="py-4"><span className="mid text-3xl wide:text-4xl">{s}</span><span className="block text-[0.9375rem] font-normal">{SIZES[s].mm.map((n) => n / 10).join(' × ')} cm</span></th>
                  <td className="mid py-4 text-3xl wide:text-4xl">{rupees(SIZES[s].price)}</td>
                  <td className="mid py-4 text-3xl wide:text-4xl">{rupees(SIZES[s].packOf3 ?? SIZES[s].price * 3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="big text-[clamp(2.7rem,6vw,6rem)]">Questions</h2>
          <div className="mt-8 border-b-2 border-white/35">
            {ASK.map(([q, a], i) => (
              <details key={q} name="ask" open={i === 0} className="group border-t-2 border-white/35">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">{q}<svg viewBox="0 0 16 16" className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden><path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2.4" /></svg></summary>
                <p className="max-w-lg pb-5 text-lg leading-snug">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer" className="btn bg-white text-ink hover:bg-sticker">WhatsApp {SHOP.whatsappDisplay}</a>
            <a href={SHOP.instagram} target="_blank" rel="noreferrer" className="btn bg-white/15 hover:bg-white/25">Instagram</a>
          </div>
        </div>
      </div>
      <nav aria-label="All pages" className="border-t-2 border-white/35 px-4 py-8 wide:px-8">
        <ul className="flex flex-wrap gap-x-7 gap-y-3 font-semibold">{LINKS.map((l) => <li key={l.path}><Link to={l.path} className="inline-block py-1 hover:text-sticker">{l.name}</Link></li>)}</ul>
      </nav>
      <p aria-hidden className="big -mb-[0.13em] pt-4 text-center text-[15.4vw] whitespace-nowrap text-sticker">Snap_Hub</p>
    </footer>
  )
}
