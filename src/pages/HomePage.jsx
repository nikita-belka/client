import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import LoginIcon from '@mui/icons-material/Login'
import ConfirmModal from '../components/ConfirmModal'
import heroImg from '../assets/hero.png'

function HomePage() {
    const navigate = useNavigate()
<<<<<<< HEAD
    const [demoOpen, setDemoOpen] = useState(false)
=======
    return (
        <div>
            <h1>Добро пожаловать</h1>
            <p>Пожалуйста, авторизуйтесь</p>
            <button onClick={() => navigate('/login')}>
                Войти по логину
            </button>
>>>>>>> 05df41042215582a40e6b2e869347e9b2a810e99

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
                alignItems: 'center',
                gap: 4,
                py: 3,
            }}
        >
            <Box>
                <Typography variant="h1" gutterBottom>
                    Добро пожаловать
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: '1.15rem', maxWidth: '34ch', mb: 3.5 }}>
                    Пожалуйста, авторизуйтесь, чтобы вести учёт успеваемости студентов.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <Button variant="contained" size="large" startIcon={<LoginIcon />} onClick={() => navigate('/login')}>
                        Войти по логину
                    </Button>
                    <Button variant="outlined" size="large" onClick={() => setDemoOpen(true)}>
                        Войти в систему (демо)
                    </Button>
                </Stack>
            </Box>

            <Box
                component="img"
                src={heroImg}
                alt=""
                sx={{
                    width: '100%',
                    maxWidth: { xs: 200, md: 340 },
                    justifySelf: 'center',
                    order: { xs: -1, md: 0 },
                }}
            />

            <ConfirmModal
                open={demoOpen}
                title="Демо-режим"
                text="В демо-режиме вход выполняется без логина и пароля, а данные хранятся только до перезагрузки страницы."
                confirmText="Продолжить"
                onConfirm={() => navigate('/groups')}
                onClose={() => setDemoOpen(false)}
            />
        </Box>
    )
}

export default HomePage
