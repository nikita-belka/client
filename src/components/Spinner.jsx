import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'

function Spinner() {
    return (
        <Box role="status" aria-label="Загрузка" sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
        </Box>
    )
}

export default Spinner
