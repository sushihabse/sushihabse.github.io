import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import PortfolioPage from './PortfolioPage'
import { portfolioSeo, type PortfolioLocale } from './metadata'
export function renderPortfolio(locale: PortfolioLocale, base = '/') {
  const pathname = `${base}${locale === 'ja' ? 'ja/' : ''}`
  return { html: renderToString(<StaticRouter location={pathname} basename={base.replace(/\/$/, '') || '/'}><PortfolioPage /></StaticRouter>), seo: portfolioSeo(locale, base) }
}
