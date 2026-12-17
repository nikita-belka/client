import { useSelector } from 'react-redux'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import GroupsOutlined from '@mui/icons-material/GroupsOutlined'
import Spinner from '../components/Spinner'
import { groups } from '../groups'
import { average, studentAverage, formatAvg } from '../utils/grades'

function GroupsPage() {
    const students = useSelector((state) => state.students.students)
    const loading = useSelector((state) => state.students.loading)
    const loaded = useSelector((state) => state.students.loaded)

    return (
        <Box>
            <Typography variant="h1" gutterBottom>
                Выберите группу
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4, maxWidth: '60ch' }}>
                Откройте группу, чтобы увидеть список студентов и перейти к их успеваемости.
            </Typography>

            {loading || !loaded ? (
                <Spinner />
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gap: 2.5,
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
                    }}
                >
                    {groups.map((group) => {
                        const members = students.filter((s) => s.groupId === group.id)
                        const groupAvg = average(
                            members.map((s) => studentAverage(s, group.subjects)).filter((v) => v !== null)
                        )
                        return (
                            <Card key={group.id} sx={{ borderTop: 4, borderColor: group.color }}>
                                <CardActionArea
                                    component={RouterLink}
                                    to={`/groups/${group.id}`}
                                    aria-label={`Группа ${group.name}`}
                                    sx={{ height: '100%' }}
                                >
                                    <CardContent sx={{ p: 2.5 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                            <Box
                                                sx={{
                                                    width: 44,
                                                    height: 44,
                                                    borderRadius: 2,
                                                    display: 'grid',
                                                    placeItems: 'center',
                                                    bgcolor: `${group.color}1a`,
                                                    color: group.color,
                                                }}
                                            >
                                                <GroupsOutlined />
                                            </Box>
                                            <Chip label={`${group.course} курс`} size="small" />
                                        </Box>

                                        <Typography variant="h6" component="h2" sx={{ fontSize: '1.35rem' }}>
                                            {group.name}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ minHeight: 48, mt: 0.5 }}>
                                            {group.specialty}
                                        </Typography>

                                        <Divider sx={{ my: 2 }} />

                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Box>
                                                <Typography variant="body2" color="text.secondary">
                                                    Студентов
                                                </Typography>
                                                <Typography sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                                                    {members.length}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ textAlign: 'right' }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Средний балл
                                                </Typography>
                                                <Typography sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                                                    {formatAvg(groupAvg)}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </CardActionArea>
                            </Card>
                        )
                    })}
                </Box>
            )}
        </Box>
    )
}

export default GroupsPage
