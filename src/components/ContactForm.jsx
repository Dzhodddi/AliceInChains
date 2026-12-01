import { useState } from 'react'
import useForm from '../hooks/useForm.js'
import TextField from './TextField.jsx'
import { SelectField } from './ListToolbar.jsx'
import styles from './ContactForm.module.scss'

const TOPICS = [
  { value: 'order', label: 'Замовлення' },
  { value: 'tickets', label: 'Квитки' },
  { value: 'site', label: 'Сайт' },
  { value: 'other', label: 'Інше' },
]
const INITIAL = { name: '', email: '', topic: 'order', message: '' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_MESSAGE = 10
const MAX_MESSAGE = 1000

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Вкажіть, як до вас звертатися.'
  if (!values.email.trim()) errors.email = 'Вкажіть email, щоб ми могли відповісти.'
  else if (!EMAIL.test(values.email.trim())) errors.email = 'Перевірте email, наприклад name@example.com.'
  if (values.message.trim().length < MIN_MESSAGE) errors.message = `Напишіть щонайменше ${MIN_MESSAGE} символів.`
  return errors
}

function ContactForm() {
  const form = useForm(INITIAL, validate)
  const [sentTo, setSentTo] = useState(null)

  if (sentTo) {
    return (
      <div className={styles.panel}>
        <h2 ref={(node) => node?.focus()} tabIndex={-1} className={styles.title}>
          Дякуємо за повідомлення!
        </h2>
        <p>Відповімо на {sentTo} протягом двох робочих днів.</p>
        <button
          type="button"
          className={styles.again}
          onClick={() => {
            form.reset()
            setSentTo(null)
          }}
        >
          Написати ще одне
        </button>
      </div>
    )
  }

  return (
    <form
      className={styles.panel}
      onSubmit={form.handleSubmit((values) => setSentTo(values.email.trim()))}
      noValidate
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className={styles.title}>
        Написати нам
      </h2>
      <TextField label="Ім’я" autoComplete="name" {...form.field('name')} />
      <TextField label="Email" type="email" autoComplete="email" {...form.field('email')} />
      <SelectField
        label="Тема"
        value={form.values.topic}
        onChange={(value) => form.setValue('topic', value)}
        options={TOPICS}
      />
      <TextField
        label="Повідомлення"
        multiline
        maxLength={MAX_MESSAGE}
        hint={`Від ${MIN_MESSAGE} до ${MAX_MESSAGE} символів. Написано: ${form.values.message.length}.`}
        {...form.field('message')}
      />
      <button type="submit" className={styles.submit}>
        Надіслати
      </button>
    </form>
  )
}

export default ContactForm
