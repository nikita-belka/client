import Button from '@mui/material/Button'
import DialogContentText from '@mui/material/DialogContentText'
import Modal from './Modal'

function ConfirmModal({
    open,
    title = 'Подтверждение',
    text,
    confirmText = 'Подтвердить',
    danger = false,
    onConfirm,
    onClose,
}) {
    return (
        <Modal
            open={open}
            title={title}
            onClose={onClose}
            actions={
                <>
                    <Button color="inherit" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button variant="contained" color={danger ? 'error' : 'primary'} onClick={onConfirm}>
                        {confirmText}
                    </Button>
                </>
            }
        >
            <DialogContentText>{text}</DialogContentText>
        </Modal>
    )
}

export default ConfirmModal
