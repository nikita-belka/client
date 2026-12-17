import { useDispatch, useSelector } from 'react-redux'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import BadgeOutlined from '@mui/icons-material/BadgeOutlined'
import { createStudent } from '../store/actions/studentsActions'
import Field from './Field'
import { useForm } from '../hooks/useForm'
import { required, minLength, maxLength, pattern, unique } from '../utils/validators'

// groupId — группа, в которую добавляется студент
function StudentForm({ groupId, onSuccess, onCancel }) {
    const dispatch = useDispatch()
    const students = useSelector((state) => state.students.students)
    // Дубликаты имён проверяем только внутри своей группы
    const groupNames = students.filter((s) => s.groupId === groupId).map((s) => s.name)

    const schema = {
        name: [
            required('Введите имя студента'),
            minLength(3),
            maxLength(40),
            pattern(/^[A-Za-zА-Яа-яЁё\s'-]+$/, 'Только буквы, пробелы и дефис'),
            unique(groupNames, 'В этой группе уже есть такой студент'),
        ],
        job: [required('Укажите статус'), minLength(2), maxLength(30)],
    }

    const form = useForm({ name: '', job: '' }, schema)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.validateAll()) return

        dispatch(
            createStudent({
                name: form.values.name.trim(),
                job: form.values.job.trim(),
                groupId,
            })
        )
        onSuccess?.()
    }

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate>
            <Field label="Имя" icon={<PersonOutlined />} autoFocus autoComplete="off" {...form.field('name')} />
            <Field label="Статус" icon={<BadgeOutlined />} autoComplete="off" {...form.field('job')} />

            <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end', mt: 1 }}>
                <Button color="inherit" onClick={onCancel}>
                    Отмена
                </Button>
                <Button type="submit" variant="contained">
                    Добавить студента
                </Button>
            </Stack>
        </Box>
    )
}

export default StudentForm
