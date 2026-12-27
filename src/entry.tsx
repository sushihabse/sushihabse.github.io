import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import PortfolioPage from './PortfolioPage'
import './portfolio-base.css'
// Old links used ?lang=ja; the Japanese page now has its own address.
if (new URLSearchParams(location.search).get('lang') === 'ja' && !location.pathname.startsWith('/ja/')) location.replace(`/ja/${location.hash}`)
const root = document.getElementById('root')!
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
const app = <StrictMode><BrowserRouter basename={basename}><PortfolioPage /></BrowserRouter></StrictMode>
if (root.querySelector('.pf')) hydrateRoot(root, app)
else createRoot(root).render(app)
