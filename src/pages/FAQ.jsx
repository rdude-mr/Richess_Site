import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo.jsx'
import { Breadcrumbs } from '../components/Breadcrumbs.jsx'
import { Accordion } from '../components/Accordion.jsx'
import { questions } from '../data/faq.js'
export default function FAQ(){return <><Seo title="Частые вопросы" description="Ответы на вопросы о клининге Ричесс: что входит в уборку, безопасны ли средства, как оплатить и оформить заказ в Астане."/><div className="container"><div className="page-heading"><Breadcrumbs items={[{label:'Вопросы и ответы'}]}/><span className="eyebrow">Помогаем разобраться</span><h1>Частые вопросы</h1><p>Собрали ответы на то, о чём нас спрашивают чаще всего.</p></div><div className="faq-layout"><aside className="faq-aside"><span className="eyebrow">Нужна помощь?</span><h2>Мы на связи</h2><p>Если не нашли ответ, позвоните или напишите. Подскажем и поможем подобрать услугу.</p><a className="text-link" href="tel:+77001234567">+7 700 123 45 67 <span>→</span></a></aside><Accordion items={questions}/></div><div className="cta-band" style={{marginTop:55}}><div><h2>Готовы к чистоте?</h2><p>Закажите уборку онлайн — это займёт минуту.</p></div><Link to="/contacts" className="button button-lime">Оформить заявку <ArrowRight size={16}/></Link></div></div></>}
