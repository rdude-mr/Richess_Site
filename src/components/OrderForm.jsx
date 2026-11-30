import { useState } from 'react'
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').replace(/^8/, '7').replace(/^7/, '').slice(0, 10)
  const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)]
  return `+7${parts[0] ? ` (${parts[0]}` : ''}${parts[0]?.length === 3 ? ')' : ''}${parts[1] ? ` ${parts[1]}` : ''}${parts[2] ? `-${parts[2]}` : ''}${parts[3] ? `-${parts[3]}` : ''}`
}
export function OrderForm({ initial = {} }) {
  const [values, setValues] = useState({ name: '', phone: '+7', service: initial.service || '', date: '', comment: initial.comment || '', ...initial })
  const [status, setStatus] = useState('idle'); const [error, setError] = useState('')
  const update = e => setValues(v => ({ ...v, [e.target.name]: e.target.name === 'phone' ? formatPhone(e.target.value) : e.target.value }))
  async function submit(e) {
    e.preventDefault(); setStatus('loading'); setError('')
    try {
      const response = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Не удалось отправить заявку. Попробуйте ещё раз.')
      setStatus('success'); setValues({ name: '', phone: '+7', service: '', date: '', comment: '' })
    } catch (err) { setError(err.message || 'Проверьте подключение и попробуйте ещё раз.'); setStatus('error') }
  }
  if (status === 'success') return <div className="form-success" role="status" aria-live="polite"><CheckCircle2 size={38}/><h3>Заявка отправлена!</h3><p>Мы скоро позвоним и уточним детали уборки.</p><button className="text-button" onClick={() => setStatus('idle')}>Оставить ещё одну заявку</button></div>
  return <form className="order-form" onSubmit={submit}><div className="form-grid"><label>Как к вам обращаться<input name="name" value={values.name} onChange={update} placeholder="Ваше имя" autoComplete="name" minLength="2" required/></label><label>Номер телефона<input name="phone" type="tel" inputMode="tel" value={values.phone} onChange={update} placeholder="+7 (___) ___-__-__" autoComplete="tel" pattern="[+]7 [(][0-9]{3}[)] [0-9]{3}-[0-9]{2}-[0-9]{2}" title="Введите номер в формате +7 (700) 123-45-67" required/></label><label>Тип уборки<select name="service" value={values.service} onChange={update} required><option value="">Выберите услугу</option><option>Поддерживающая уборка</option><option>Генеральная уборка</option><option>Уборка после ремонта</option><option>Уборка офисов</option><option>Химчистка мебели</option><option>Мытьё окон</option></select></label><label>Когда удобно?<input name="date" type="date" min={new Date().toISOString().slice(0, 10)} value={values.date} onChange={update} required/></label><label className="field-wide">Комментарий<textarea name="comment" value={values.comment} onChange={update} rows="3" placeholder="Площадь, адрес или пожелания"/></label></div><div className="form-submit-row"><button type="submit" className="button button-dark" disabled={status === 'loading'}>{status === 'loading' ? <><LoaderCircle className="spin" size={17}/> Отправляем…</> : <>Отправить заявку <ArrowRight size={17}/></>}</button><small>Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</small></div>{status === 'error' && <p className="form-error" role="alert">{error}</p>}</form>
}
