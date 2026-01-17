import { useState } from 'react'
import Button from '../../../shared/ui/Button'
import Input from '../../../shared/ui/Input'
import { isValidEmail, isValidPhone } from '../../../shared/utils/validators'

export default function AuthForm({ onSubmit, status, error }) {
  const [formState, setFormState] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: ''
  })
  const [formError, setFormError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const hasNames = formState.firstName.trim() && formState.lastName.trim()
    if (!hasNames || !isValidEmail(formState.email) || !isValidPhone(formState.phone)) {
      setFormError('Please enter name, valid email, and phone number.')
      return
    }
    setFormError('')
    onSubmit({
      email: formState.email.trim(),
      firstName: formState.firstName.trim(),
      lastName: formState.lastName.trim(),
      phone: formState.phone.trim()
    })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <Input
        id="email"
        name="email"
        label="Email"
        type="email"
        value={formState.email}
        onChange={handleChange}
        placeholder="client@mail.com"
        required
      />
      <Input
        id="firstName"
        name="firstName"
        label="First name"
        value={formState.firstName}
        onChange={handleChange}
        required
      />
      <Input
        id="lastName"
        name="lastName"
        label="Last name"
        value={formState.lastName}
        onChange={handleChange}
        required
      />
      <Input
        id="phone"
        name="phone"
        label="Phone"
        type="tel"
        value={formState.phone}
        onChange={handleChange}
        placeholder="+1 555 000 0000"
        required
      />
      {formError && <p className="field__error">{formError}</p>}
      {error && <p className="field__error">{error}</p>}
      <Button type="submit" variant="primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Saving...' : 'Continue'}
      </Button>
    </form>
  )
}
