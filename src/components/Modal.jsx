import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'

// Универсальное модальное окно на базе MUI Dialog.
// Содержимое удаляется из DOM после закрытия, поэтому формы открываются пустыми.
function Modal({ open, title, onClose, children, actions }) {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="modal-title">
            <DialogTitle id="modal-title" sx={{ pr: 7 }}>
                {title}
            </DialogTitle>
            <IconButton
                aria-label="Закрыть"
                onClick={onClose}
                sx={{ position: 'absolute', right: 12, top: 12, color: 'text.secondary' }}
            >
                <CloseIcon />
            </IconButton>
            <DialogContent>{children}</DialogContent>
            {actions && <DialogActions sx={{ px: 3, pb: 2.5 }}>{actions}</DialogActions>}
        </Dialog>
    )
}

export default Modal
