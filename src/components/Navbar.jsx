import { NavLink } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Container from '@mui/material/Container'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import LayersIcon from '@mui/icons-material/Layers'

const links = [
    { to: '/', label: 'Главная', end: true },
    { to: '/groups', label: 'Группы' },
    { to: '/login', label: 'Вход' },
]

function Navbar() {
    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
                    <Typography
                        variant="h6"
                        component={NavLink}
                        to="/"
                        sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', textDecoration: 'none' }}
                    >
                        <LayersIcon />
                        Успеваемость
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {links.map(({ to, label, end }) => (
                            <Button
                                key={to}
                                component={NavLink}
                                to={to}
                                end={end}
                                sx={{
                                    color: 'text.secondary',
                                    // NavLink сам добавляет класс active на текущей странице,
                                    // а для «Группы» он остаётся и на вложенных страницах
                                    '&.active': { color: 'primary.main', bgcolor: 'rgba(109, 40, 217, 0.08)' },
                                }}
                            >
                                {label}
                            </Button>
                        ))}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    )
}

export default Navbar
