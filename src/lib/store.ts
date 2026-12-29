import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Size } from './shop'

export type PhotoStyle = 'edge to edge' | 'white border'
export type Photo = { src: string; style: PhotoStyle }
export type Item = { id: string; posterId?: string; photo?: Photo; size: Size }
export type NewItem = Omit<Item, 'id'>
export type Panel = { kind: 'cart' } | { kind: 'poster'; id: string; size?: Size } | null

type State = {
  items: Item[]
  panel: Panel
  said: string
  add: (items: NewItem[], said: string) => void
  remove: (id: string) => void
  resize: (id: string, size: Size) => void
  open: (panel: Panel) => void
}

// Saving can fail when storage is full or blocked. The shop should still work.
const storage = {
  getItem: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  setItem: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* keep going */ } },
  removeItem: (k: string) => { try { localStorage.removeItem(k) } catch { /* keep going */ } },
}
let n = 0
const newId = () => `${Date.now().toString(36)}-${n++}`

export const useShop = create<State>()(
  persist(
    (set) => ({
      items: [],
      panel: null,
      said: '',
      add: (items, said) => set((s) => ({ items: [...s.items, ...items.map((i) => ({ ...i, id: newId() }))], said })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id), said: 'Removed.' })),
      resize: (id, size) => set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, size } : i)) })),
      open: (panel) => set({ panel }),
    }),
    { name: 'snap-hub-v2', storage: createJSONStorage(() => storage), partialize: ({ items }) => ({ items }) },
  ),
)
