import { Helmet } from 'react-helmet-async'
export function Seo({ title, description }) {
  const fullTitle = `${title} — Ричесс, клининг в Астане`
  return <Helmet><title>{fullTitle}</title><meta name="description" content={description} /><meta property="og:title" content={fullTitle} /><meta property="og:description" content={description} /><meta property="og:type" content="website" /><meta property="og:locale" content="ru_KZ" /><meta property="og:site_name" content="Ричесс" /></Helmet>
}
