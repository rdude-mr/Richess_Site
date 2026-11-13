import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
const projects = [
  { title: 'Светлая квартира в Есильском районе', type: 'Генеральная уборка · 82 м²', image: 'photo-1600210492486-724fe5c67fb0', before: 'До', after: 'После' },
  { title: 'Кухня после большого ремонта', type: 'Уборка после ремонта · 64 м²', image: 'photo-1600607687939-ce8a6c25118c', before: 'До ремонта', after: 'После уборки' },
  { title: 'Офис, в котором приятно работать', type: 'Уборка офиса · 120 м²', image: 'photo-1497366754035-f200968a6e72', before: 'До', after: 'После' },
]
export function BeforeAfterSlider() { const [index, setIndex] = useState(0); const project = projects[index]; return <div className="gallery-feature"><div className="gallery-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1400&q=80)` }}><span className="gallery-tag tag-before">{project.before}</span><span className="gallery-tag tag-after">{project.after}</span><div className="gallery-line"><span>↔</span></div></div><div className="gallery-info"><div><span className="eyebrow">{project.type}</span><h3>{project.title}</h3></div><div className="gallery-controls"><span>0{index + 1} <i>/ 0{projects.length}</i></span><button aria-label="Предыдущая работа" onClick={() => setIndex((index + projects.length - 1) % projects.length)}><ArrowLeft size={17}/></button><button aria-label="Следующая работа" onClick={() => setIndex((index + 1) % projects.length)}><ArrowRight size={17}/></button></div></div></div> }
