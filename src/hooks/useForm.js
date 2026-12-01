import { useState } from 'react'

// validate(values) returns { fieldName: 'message' } in form order, so the first invalid field gets focus
function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const errors = validate(values)
  const visibleError = (name) => (submitted || touched[name] ? errors[name] : undefined)

  const field = (name) => ({
    name,
    value: values[name],
    error: visibleError(name),
    onChange: (e) => setValues((prev) => ({ ...prev, [name]: e.target.value })),
    onBlur: () => setTouched((prev) => ({ ...prev, [name]: true })),
  })

  const handleSubmit = (onValid) => (e) => {
    e.preventDefault()
    setSubmitted(true)
    const [firstInvalid] = Object.keys(errors)
    if (firstInvalid) {
      e.currentTarget.elements[firstInvalid]?.focus?.()
      return
    }
    onValid(values)
  }

  const reset = () => {
    setValues(initialValues)
    setTouched({})
    setSubmitted(false)
  }

  const setValue = (name, value) => setValues((prev) => ({ ...prev, [name]: value }))

  return { values, field, setValue, handleSubmit, reset }
}

export default useForm
