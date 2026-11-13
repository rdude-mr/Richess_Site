import { Link } from 'react-router-dom'
export function Breadcrumbs({ items = [] }) { return <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link to="/">Главная</Link>{items.map((item, index) => <span key={index}><i>/</i>{item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</span>)}</nav> }
