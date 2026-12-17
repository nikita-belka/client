import { useState } from 'react'

// initialValues — { имяПоля: начальноеЗначение }
// schema        — { имяПоля: [правило1, правило2, ...] }
export function useForm(initialValues, schema) {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})


    const validateField = (name, value) => {
        for (const rule of schema[name] ?? []) {
            const message = rule(value)
            if (message) return message
        }
        return ''
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setValues((prev) => ({ ...prev, [name]: value }))
        if (touched[name]) {
            setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
        }
    }

    const handleBlur = (e) => {
        const { name, value } = e.target
        setTouched((prev) => ({ ...prev, [name]: true }))
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }

    const validateAll = () => {
        const nextErrors = {}
        const nextTouched = {}
        for (const name of Object.keys(schema)) {
            nextErrors[name] = validateField(name, values[name])
            nextTouched[name] = true
        }
        setErrors(nextErrors)
        setTouched(nextTouched)
        return Object.values(nextErrors).every((m) => !m)
    }

    const field = (name) => ({
        name,
        value: values[name],
        error: errors[name] ?? '',
        onChange: handleChange,
        onBlur: handleBlur,
    })

    return { values, errors, field, validateAll }
}
