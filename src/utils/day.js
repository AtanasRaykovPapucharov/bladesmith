/** Local calendar day number; used to rotate the "of the day" features. */
export const dayIndex = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5)
export const pickOfDay = (list, salt = 0) => list[(dayIndex() * 7 + salt) % list.length]
export const todayIso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
