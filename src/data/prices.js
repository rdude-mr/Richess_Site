import { services } from './services.js'
export const priceRows = services.map(({ title, price, unit, duration }) => ({ service: title, price, unit, duration }))
