import { useParams, Link as RouterLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Alert from '@mui/material/Alert'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'
import ArrowBack from '@mui/icons-material/ArrowBack'
import PageCrumbs from '../components/PageCrumbs'
import Spinner from '../components/Spinner'
import { getGroup } from '../groups'
import { average, studentAverage, formatAvg, markColor } from '../utils/grades'

function Stat({ label, value }) {
    return (
        <Box sx={{ minWidth: 110 }}>
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.2 }}>{value}</Typography>
        </Box>
    )
}

function StudentPage() {
    const { studentId } = useParams()
    const student = useSelector((state) => state.students.students.find((s) => String(s.id) === studentId))
    const loading = useSelector((state) => state.students.loading)
    const loaded = useSelector((state) => state.students.loaded)

    if (loading || !loaded) {
        return <Spinner />
    }

    if (!student) {
        return (
            <Box>
                <Typography variant="h1" gutterBottom>
                    Студент не найден
                </Typography>
                <Alert severity="info" sx={{ mb: 3, maxWidth: 520 }}>
                    Возможно, запись была удалена. Вернитесь к выбору группы.
                </Alert>
                <Button variant="contained" component={RouterLink} to="/groups">
                    К списку групп
                </Button>
            </Box>
        )
    }

    const group = getGroup(student.groupId)
    const rows = group.subjects.map((subject) => {
        const marks = student.grades?.[subject] ?? []
        return { subject, marks, avg: average(marks) }
    })
    const total = studentAverage(student, group.subjects)
    const marksCount = rows.reduce((sum, r) => sum + r.marks.length, 0)
    const groupPath = `/groups/${group.id}`

    return (
        <Box>
            <PageCrumbs
                items={[{ label: 'Группы', to: '/groups' }, { label: group.name, to: groupPath }, { label: student.name }]}
            />

            <Card sx={{ p: { xs: 2.5, sm: 3 }, mb: 3 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3, justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                        <Avatar
                            sx={{
                                width: 64,
                                height: 64,
                                fontSize: '1.6rem',
                                fontWeight: 700,
                                bgcolor: `${group.color}1a`,
                                color: group.color,
                            }}
                        >
                            {student.name.charAt(0)}
                        </Avatar>
                        <Box>
                            <Typography variant="h1" sx={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', mb: 1 }}>
                                {student.name}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                <Chip label={`Группа ${group.name}`} size="small" />
                                <Chip
                                    label={student.job}
                                    size="small"
                                    sx={
                                        student.job === 'Староста'
                                            ? { bgcolor: '#fef3c7', color: '#b45309', fontWeight: 600 }
                                            : { bgcolor: 'rgba(109, 40, 217, 0.1)', color: 'primary.dark', fontWeight: 600 }
                                    }
                                />
                            </Box>
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 4 }}>
                        <Stat label="Средний балл" value={formatAvg(total)} />
                        <Stat label="Предметов" value={rows.length} />
                        <Stat label="Оценок" value={marksCount} />
                    </Box>
                </Box>
            </Card>

            <Card sx={{ p: 1, mb: 3 }}>
                <Typography variant="h6" component="h2" sx={{ px: 2, pt: 2, pb: 1 }}>
                    Успеваемость по предметам
                </Typography>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Предмет</TableCell>
                                <TableCell>Оценки</TableCell>
                                <TableCell sx={{ minWidth: 170 }}>Средний балл</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map(({ subject, marks, avg }) => (
                                <TableRow
                                    key={subject}
                                    hover
                                    sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(109, 40, 217, 0.03)' } }}
                                >
                                    <TableCell sx={{ fontWeight: 600 }}>{subject}</TableCell>
                                    <TableCell>
                                        {marks.length === 0 ? (
                                            <Typography color="text.secondary">Оценок пока нет</Typography>
                                        ) : (
                                            <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                                                {marks.map((mark, i) => (
                                                    <Chip
                                                        key={i}
                                                        label={mark}
                                                        size="small"
                                                        color={markColor(mark)}
                                                        variant="outlined"
                                                        sx={{ fontWeight: 700, minWidth: 36 }}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <Typography sx={{ fontWeight: 700, width: 36 }}>{formatAvg(avg)}</Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={avg === null ? 0 : (avg / 10) * 100}
                                                color={markColor(avg) === 'default' ? 'inherit' : markColor(avg)}
                                                aria-label={`Средний балл по предмету ${subject}`}
                                                sx={{ flex: 1, height: 8, borderRadius: 4 }}
                                            />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

            <Button color="inherit" startIcon={<ArrowBack />} component={RouterLink} to={groupPath}>
                К списку группы {group.name}
            </Button>
        </Box>
    )
}

export default StudentPage
