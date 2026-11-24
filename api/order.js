const MAX_FIELD_LENGTH = 1000

function clean(value, limit = MAX_FIELD_LENGTH) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : ''
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Метод не поддерживается.' })
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return res.status(500).json({ error: 'Форма временно недоступна. Позвоните нам, пожалуйста.' })

  const body = req.body && typeof req.body === 'object' ? req.body : {}
  const name = clean(body.name, 120)
  const phone = clean(body.phone, 32)
  const service = clean(body.service, 120)
  const date = clean(body.date, 32)
  const comment = clean(body.comment, 1000)
  if (name.length < 2 || !/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone) || !service) {
    return res.status(400).json({ error: 'Проверьте имя, телефон и тип уборки.' })
  }

  const message = [
    '🧹 Новая заявка — Ричесс',
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Услуга: ${service}`,
    date ? `Дата: ${date}` : '',
    comment ? `Комментарий: ${comment}` : '',
  ].filter(Boolean).join('\n')

  try {
    const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    })
    const result = await telegram.json()
    if (!telegram.ok || !result.ok) throw new Error('Telegram request failed')
    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ error: 'Не удалось передать заявку. Попробуйте ещё раз или позвоните нам.' })
  }
}
