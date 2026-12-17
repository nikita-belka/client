import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'

// Поле ввода MUI с валидацией: error подсвечивает поле красным,
// а текст ошибки выводится под ним (helperText).
function Field({ label, name, error, icon, ...rest }) {
    return (
        <TextField
            id={name}
            name={name}
            label={label}
            fullWidth
            margin="normal"
            error={Boolean(error)}
            helperText={error || ' '}
            slotProps={{
                input: {
                    startAdornment: icon ? (
                        <InputAdornment position="start">{icon}</InputAdornment>
                    ) : undefined,
                },
            }}
            {...rest}
        />
    )
}

export default Field
