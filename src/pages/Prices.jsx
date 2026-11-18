import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo.jsx'
import { Breadcrumbs } from '../components/Breadcrumbs.jsx'
import { PriceTable } from '../components/PriceTable.jsx'
import { priceRows } from '../data/prices.js'
export default function Prices(){return <><Seo title="Цены на клининг" description="Актуальный прайс Ричесс на уборку квартир, офисов, химчистку мебели и мытьё окон в Астане. Стоимость согласуем до начала работ."/><div className="container"><div className="page-heading"><Breadcrumbs items={[{label:'Цены'}]}/><span className="eyebrow">Честные цены</span><h1>Понятный прайс<br/>без сюрпризов</h1><p>Указаны стартовые цены. Итог зависит от площади и состояния помещения — согласуем его до начала работ.</p></div><PriceTable rows={priceRows}/><div className="cta-band" style={{marginTop:45}}><div><h2>Узнайте точную стоимость</h2><p>Калькулятор поможет сориентироваться в цене заранее.</p></div><Link to="/calculator" className="button button-lime">Рассчитать <ArrowRight size={16}/></Link></div></div></>}
