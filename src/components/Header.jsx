import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react'
const links = [['Услуги', '/services'], ['Цены', '/prices'], ['Работы', '/gallery'], ['О нас', '/about'], ['Контакты', '/contacts']]
export function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="container header-inner"><Link className="brand" to="/" onClick={() => setOpen(false)}><span className="brand-mark"><Sparkles size={19} /></span><span>ричесс<small>КЛИНИНГ В АСТАНЕ</small></span></Link><nav id="mobile-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Главное меню">{links.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setOpen(false)}>{label}</NavLink>)}<Link className="nav-calculator" to="/calculator" onClick={() => setOpen(false)}>Калькулятор <ArrowUpRight size={15}/></Link></nav><Link className="button button-dark header-cta" to="/contacts">Заказать уборку <ArrowUpRight size={16}/></Link><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} aria-label={open ? 'Закрыть меню' : 'Открыть меню'}>{open ? <X/> : <Menu/>}</button></div></header>
}
