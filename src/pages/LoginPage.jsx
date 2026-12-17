import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import LockOutlined from '@mui/icons-material/LockOutlined'
import Field from '../components/Field'
import { useForm } from '../hooks/useForm'
import { required, minLength } from '../utils/validators'

const schema = {
    username: [required('Введите логин'), minLength(3)],
    password: [required('Введите пароль')],
}

function LoginPage() {
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const form = useForm({ username: '', password: '' }, schema)

    const handleLogin = (e) => {
        e.preventDefault()
        setError('')

        if (!form.validateAll()) return

        if (form.values.password === 'secret') {
            navigate('/groups')
        } else {
            setError('Неверный логин или пароль')
        }
    }

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Card component="form" onSubmit={handleLogin} noValidate sx={{ width: '100%', maxWidth: 440 }}>
                <CardContent sx={{ p: 3 }}>
                    <Typography variant="h1" sx={{ fontSize: '1.5rem', mb: 2 }}>
                        Вход в систему
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 1 }}>
                            {error}
                        </Alert>
                    )}

                    <Field
                        label="Логин"
                        icon={<PersonOutlined />}
                        autoFocus
                        autoComplete="username"
                        {...form.field('username')}
                    />
                    <Field
                        label="Пароль"
                        type="password"
                        icon={<LockOutlined />}
                        autoComplete="current-password"
                        {...form.field('password')}
                    />
                </CardContent>

                <Divider />
                <CardActions sx={{ justifyContent: 'space-between', px: 3, py: 2 }}>
                    <Button color="inherit" onClick={() => navigate('/')}>
                        ← На главную
                    </Button>
                    <Button type="submit" variant="contained">
                        Войти
                    </Button>
                </CardActions>
            </Card>
        </Box>
    )
}

export default LoginPage
