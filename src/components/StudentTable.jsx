import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Avatar from '@mui/material/Avatar'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import AssessmentOutlined from '@mui/icons-material/AssessmentOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import Spinner from './Spinner'
import ConfirmModal from './ConfirmModal'
import { deleteStudent } from '../store/actions/studentsActions'
import { getGroup } from '../groups'
import { studentAverage, formatAvg, markColor } from '../utils/grades'

// Таблица студентов одной группы (groupId)
function StudentTable({ groupId }) {
    const allStudents = useSelector((state) => state.students.students)
    const loading = useSelector((state) => state.students.loading)
    const loaded = useSelector((state) => state.students.loaded)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    // Студент, которого собираются удалить, и флаг открытого окна подтверждения.
    // Студента не обнуляем сразу, чтобы текст не пропадал, пока окно плавно закрывается.
    const [studentToDelete, setStudentToDelete] = useState(null)
    const [confirmOpen, setConfirmOpen] = useState(false)

    if (loading || !loaded) {
        return <Spinner />
    }

    const group = getGroup(groupId)
    const students = allStudents.filter((s) => s.groupId === groupId)
    const profilePath = (student) => `/groups/${groupId}/students/${student.id}`

    const askDelete = (student) => {
        setStudentToDelete(student)
        setConfirmOpen(true)
    }

    const confirmDelete = () => {
        dispatch(deleteStudent(studentToDelete.id))
        setConfirmOpen(false)
    }

    return (
        <>
            {students.length === 0 ? (
                <Typography color="text.secondary" sx={{ textAlign: 'center', py: 5 }}>
                    В группе пока нет студентов. Нажмите «Добавить студента», чтобы создать первую запись.
                </Typography>
            ) : (
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Id</TableCell>
                                <TableCell>Имя</TableCell>
                                <TableCell>Статус</TableCell>
                                <TableCell align="center">Средний балл</TableCell>
                                <TableCell align="right">Действия</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {students.map((student) => {
                                const avg = studentAverage(student, group.subjects)
                                return (
                                    <TableRow
                                        key={student.id}
                                        hover
                                        onClick={() => navigate(profilePath(student))}
                                        sx={{
                                            cursor: 'pointer',
                                            '&:nth-of-type(odd)': { bgcolor: 'rgba(109, 40, 217, 0.03)' },
                                        }}
                                    >
                                        <TableCell sx={{ color: 'text.secondary', width: 56 }}>{student.id}</TableCell>
                                        <TableCell>
                                            <Typography
                                                component="span"
                                                sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, fontWeight: 600 }}
                                            >
                                                <Avatar
                                                    sx={{
                                                        width: 34,
                                                        height: 34,
                                                        fontSize: '0.95rem',
                                                        fontWeight: 700,
                                                        bgcolor: 'rgba(109, 40, 217, 0.1)',
                                                        color: 'primary.main',
                                                    }}
                                                >
                                                    {student.name.charAt(0)}
                                                </Avatar>
                                                {/* Имя — настоящая ссылка: работает с клавиатуры и открывается в новой вкладке */}
                                                <Link
                                                    component={RouterLink}
                                                    to={profilePath(student)}
                                                    color="inherit"
                                                    underline="hover"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    {student.name}
                                                </Link>
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={student.job}
                                                size="small"
                                                sx={
                                                    student.job === 'Староста'
                                                        ? { bgcolor: '#fef3c7', color: '#b45309', fontWeight: 600 }
                                                        : { bgcolor: 'rgba(109, 40, 217, 0.1)', color: 'primary.dark', fontWeight: 600 }
                                                }
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Chip
                                                label={formatAvg(avg)}
                                                size="small"
                                                variant="outlined"
                                                color={markColor(avg)}
                                                sx={{ fontWeight: 700, minWidth: 48 }}
                                            />
                                        </TableCell>
                                        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                                            <Tooltip title="Открыть успеваемость">
                                                <IconButton
                                                    aria-label={`Успеваемость: ${student.name}`}
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        navigate(profilePath(student))
                                                    }}
                                                    sx={{ '&:hover': { color: 'primary.main' } }}
                                                >
                                                    <AssessmentOutlined />
                                                </IconButton>
                                            </Tooltip>
                                            <IconButton
                                                aria-label={`Удалить: ${student.name}`}
                                                onClick={(e) => {
                                                    e.stopPropagation() // клик по корзине не открывает страницу студента
                                                    askDelete(student)
                                                }}
                                                sx={{ '&:hover': { color: 'error.main' } }}
                                            >
                                                <DeleteOutlined />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <ConfirmModal
                open={confirmOpen}
                title="Удалить студента?"
                text={`Запись «${studentToDelete?.name ?? ''}» будет удалена из списка.`}
                confirmText="Удалить"
                danger
                onConfirm={confirmDelete}
                onClose={() => setConfirmOpen(false)}
            />
        </>
    )
}

export default StudentTable
