import { useState } from 'react'
import { Plus } from 'lucide-react'
export function Accordion({ items }) { const [active, setActive] = useState(0); return <div className="accordion">{items.map((item, i) => <section className={`accordion-item ${active === i ? 'active' : ''}`} key={item.question}><button aria-expanded={active === i} onClick={() => setActive(active === i ? -1 : i)}><span>{item.question}</span><Plus size={19}/></button>{active === i && <div className="accordion-answer"><p>{item.answer}</p></div>}</section>)}</div> }
