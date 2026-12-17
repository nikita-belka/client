import { Link as RouterLink } from 'react-router-dom'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import NavigateNext from '@mui/icons-material/NavigateNext'

// Хлебные крошки: последний элемент (без `to`) — текущая страница
function PageCrumbs({ items }) {
    return (
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} aria-label="Навигация" sx={{ mb: 2 }}>
            {items.map((item) =>
                item.to ? (
                    <Link key={item.label} component={RouterLink} to={item.to} underline="hover" color="text.secondary">
                        {item.label}
                    </Link>
                ) : (
                    <Typography key={item.label} color="text.primary" sx={{ fontWeight: 600 }}>
                        {item.label}
                    </Typography>
                )
            )}
        </Breadcrumbs>
    )
}

export default PageCrumbs
