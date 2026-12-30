import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { StartPath } from './lib/router'

export { ALL_PATHS, metaFor, structuredData } from './data/pages'
export { imageOf } from './data/posters'
export { SITE } from './lib/shop'
export const render = (path: string) => renderToString(<StrictMode><StartPath value={path}><App /></StartPath></StrictMode>)
