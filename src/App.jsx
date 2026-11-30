import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header.jsx'
import { Footer } from './components/Footer.jsx'
import { ScrollToTop } from './components/ScrollToTop.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'))
const Calculator = lazy(() => import('./pages/Calculator.jsx'))
const Prices = lazy(() => import('./pages/Prices.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Reviews = lazy(() => import('./pages/Reviews.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const Contacts = lazy(() => import('./pages/Contacts.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  return <><ScrollToTop /><a className="skip-link" href="#main-content">К основному содержимому</a><Header /><main id="main-content" tabIndex="-1"><Suspense fallback={<div className="page-loader" aria-label="Загрузка">Загружаем чистоту…</div>}><Routes>
    <Route path="/" element={<Home />} /><Route path="/services" element={<Services />} /><Route path="/services/:slug" element={<ServiceDetail />} />
    <Route path="/calculator" element={<Calculator />} /><Route path="/prices" element={<Prices />} /><Route path="/gallery" element={<Gallery />} />
    <Route path="/reviews" element={<Reviews />} /><Route path="/about" element={<About />} /><Route path="/faq" element={<FAQ />} />
    <Route path="/contacts" element={<Contacts />} /><Route path="*" element={<NotFound />} />
  </Routes></Suspense></main><Footer /></>
}
export default App
