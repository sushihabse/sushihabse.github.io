export type PortfolioLocale = 'en' | 'ja'
export const site = 'https://sushihabse.github.io'
export function portfolioSeo(locale: PortfolioLocale, base = '/') {
  const en = `${site}${base}`
  const ja = `${en}ja/`
  return {
    title: locale === 'ja' ? 'ウデイン・サハブ | ソフトウェアエンジニア・研究者' : 'Uddin Sahab | Software Engineer & Web Developer in Japan',
    description: locale === 'ja' ? 'Web・業務システムを開発するソフトウェアエンジニア。大阪を拠点に4年以上の実務経験、AI・機械学習研究、Nihongo Tomodachiの運営を紹介します。' : 'Osaka-based software engineer with 4+ years building websites, web apps, APIs and business systems, with AI research and full-stack development experience.',
    canonical: locale === 'ja' ? ja : en,
    alternatives: { en, ja, 'x-default': en },
    locale: locale === 'ja' ? 'ja_JP' : 'en_US',
    language: locale,
    image: `${site}${base}portfolio/profile.png`,
    imageAlt: locale === 'ja' ? 'ソフトウェアエンジニア、ウデイン・サハブ' : 'Uddin Sahab, software engineer based in Japan',
    robots: 'index, follow, max-image-preview:large',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'ProfilePage', '@id': `${locale === 'ja' ? ja : en}#profile`, url: locale === 'ja' ? ja : en, inLanguage: locale, name: 'Uddin Sahab', mainEntity: { '@id': `${en}#person` } },
        { '@type': 'Person', '@id': `${en}#person`, name: 'Uddin Sahab', alternateName: 'ウデイン・サハブ', jobTitle: 'Software Engineer', url: en, image: `${site}${base}portfolio/profile.png`, sameAs: ['https://github.com/sushihabse', 'https://www.linkedin.com/in/sushihab/'], knowsAbout: ['Software engineering', 'Web development', 'Full-stack development', 'Artificial intelligence research'], homeLocation: { '@type': 'Place', name: 'Osaka, Japan' }, worksFor: { '@type': 'Organization', name: 'Est Keyieldz Co., Ltd.' } },
      ],
    },
  }
}
export function applyPortfolioMetadata(locale: PortfolioLocale) {
  const seo = portfolioSeo(locale, import.meta.env.BASE_URL)
  document.title = seo.title
  document.documentElement.lang = locale
  const meta = (key: string, value: string) => {
    const attribute = key.startsWith('og:') ? 'property' : 'name'
    let node = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
    if (!node) { node = document.createElement('meta'); node.setAttribute(attribute, key); document.head.append(node) }
    node.content = value
  }
  for (const [key, value] of Object.entries({ description: seo.description, robots: seo.robots, author: 'Uddin Sahab', 'theme-color': '#101d24', 'og:title': seo.title, 'og:description': seo.description, 'og:url': seo.canonical, 'og:type': 'profile', 'og:site_name': 'Uddin Sahab — Portfolio', 'og:locale': seo.locale, 'og:image': seo.image, 'og:image:alt': seo.imageAlt, 'og:image:type': 'image/png', 'og:image:width': '1254', 'og:image:height': '1254', 'twitter:card': 'summary_large_image', 'twitter:title': seo.title, 'twitter:description': seo.description, 'twitter:image': seo.image, 'twitter:image:alt': seo.imageAlt })) meta(key, value)
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link')
  canonical.rel = 'canonical'; canonical.href = seo.canonical
  if (!canonical.isConnected) document.head.append(canonical)
  document.head.querySelectorAll('[data-portfolio-alternate]').forEach(node => node.remove())
  for (const [lang, href] of Object.entries(seo.alternatives)) {
    const node = document.createElement('link'); node.rel = 'alternate'; node.hreflang = lang; node.href = href; node.dataset.portfolioAlternate = ''; document.head.append(node)
  }
  const schema = document.head.querySelector<HTMLScriptElement>('#page-structured-data') ?? document.createElement('script')
  schema.id = 'page-structured-data'; schema.type = 'application/ld+json'; schema.textContent = JSON.stringify(seo.schema)
  if (!schema.isConnected) document.head.append(schema)
}
