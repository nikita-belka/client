// Каждое правило принимает значение поля и возвращает
// текст ошибки или пустую строку, если всё в порядке.

const str = (v) => String(v ?? '')

export const required =
    (msg = 'Обязательное поле') =>
        (v) =>
            str(v).trim() ? '' : msg

export const minLength = (n) => (v) =>
    str(v).trim().length >= n ? '' : `Минимум ${n} символа(ов)`

export const maxLength = (n) => (v) =>
    str(v).trim().length <= n ? '' : `Максимум ${n} символов`

export const pattern = (re, msg) => (v) => (re.test(str(v)) ? '' : msg)

// Значение не должно совпадать ни с одним элементом списка (без учёта регистра)
export const unique = (list, msg) => (v) => {
    const value = str(v).trim().toLowerCase()
    return list.some((item) => str(item).trim().toLowerCase() === value) ? msg : ''
}
