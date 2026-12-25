import { Link } from 'react-router-dom'

type Props = { code?: string; title: string; message: string }

export function ErrorScreen({ code = '401', title, message }: Props) {
  return (
    <div className="error-screen">
      <p className="error-code">{code}</p>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to="/login">Ir a iniciar sesión</Link>
    </div>
  )
}