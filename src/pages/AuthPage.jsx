import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import AuthForm from '../features/auth/components/AuthForm'
import { loginBarberByEmail, registerOrLoginClient } from '../features/auth/model/authSlice'
import Button from '../shared/ui/Button'
import Input from '../shared/ui/Input'

export default function AuthPage() {
  const dispatch = useAppDispatch()
  const authState = useAppSelector((state) => state.auth)
  const [mode, setMode] = useState('client')
  const [barberEmail, setBarberEmail] = useState('')

  const handleBarberLogin = (event) => {
    event.preventDefault()
    dispatch(loginBarberByEmail({ email: barberEmail.trim() }))
  }

  return (
    <section className="page">
      <div className="section-header">
        <div>
          <h1>Sign in</h1>
          <p className="muted">Choose your role to continue.</p>
        </div>
      </div>

      <div className="card stack">
        <div className="filters">
          <Button
            variant={mode === 'client' ? 'primary' : 'ghost'}
            onClick={() => setMode('client')}
          >
            Client
          </Button>
          <Button
            variant={mode === 'barber' ? 'primary' : 'ghost'}
            onClick={() => setMode('barber')}
          >
            Barber
          </Button>
        </div>

        {mode === 'client' && (
          <AuthForm
            status={authState.status}
            error={authState.error}
            onSubmit={(payload) => dispatch(registerOrLoginClient(payload))}
          />
        )}

        {mode === 'barber' && (
          <form className="form" onSubmit={handleBarberLogin}>
            <Input
              id="barberEmail"
              label="Barber email"
              type="email"
              value={barberEmail}
              onChange={(event) => setBarberEmail(event.target.value)}
              placeholder="barber1@mail.com"
              required
            />
            <p className="muted">Demo emails: barber1@mail.com, barber2@mail.com, barber3@mail.com</p>
            {authState.error && <p className="field__error">{authState.error}</p>}
            <Button type="submit" variant="primary" disabled={authState.status === 'loading'}>
              {authState.status === 'loading' ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
