import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Seo } from '../components/Seo.jsx'
export default function NotFound(){return <><Seo title="Страница не найдена" description="Такой страницы на сайте Ричесс нет. Вернитесь на главную и посмотрите услуги клининга в Астане."/><div className="container not-found"><div className="code">404</div><h1>Кажется, здесь ещё не убирались</h1><p>Страница не найдена или её переместили. Поможем вернуться к чистоте.</p><Link to="/" className="button button-dark"><ArrowLeft size={16}/> На главную</Link></div></>}
