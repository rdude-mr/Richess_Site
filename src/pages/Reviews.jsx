import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo.jsx'
import { Breadcrumbs } from '../components/Breadcrumbs.jsx'
import { ReviewCard } from '../components/ReviewCard.jsx'
import { reviews } from '../data/reviews.js'
export default function Reviews(){return <><Seo title="Отзывы клиентов" description="Отзывы клиентов о клининговой компании Ричесс в Астане. Генеральная уборка, клининг офисов, химчистка мебели и забота о доме."/><div className="container"><div className="page-heading"><Breadcrumbs items={[{label:'Отзывы'}]}/><span className="eyebrow">Ваше доверие — наша ценность</span><h1>Нас рекомендуют</h1><p>Мы внимательно относимся к каждому дому — и рады, когда это замечают.</p></div><div className="review-grid">{[...reviews,...reviews].map((r,i)=><ReviewCard review={i<reviews.length?r:{...r,name:['Асем Н.','Руслан Б.','Жанна Т.'][i-reviews.length]}} key={`${r.name}-${i}`}/>)}</div><div className="cta-band" style={{marginTop:40}}><div><h2>Станьте нашим следующим довольным клиентом</h2><p>Подберём удобный день и формат уборки.</p></div><Link className="button button-lime" to="/contacts">Оставить заявку <ArrowRight size={16}/></Link></div></div></>}
