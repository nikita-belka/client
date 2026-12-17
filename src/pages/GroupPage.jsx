import { useState } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import PersonAdd from '@mui/icons-material/PersonAdd'
import Modal from '../components/Modal'
import PageCrumbs from '../components/PageCrumbs'
import StudentForm from '../components/StudentForm'
import StudentTable from '../components/StudentTable'
import { getGroup } from '../groups'

function GroupPage() {
    const { groupId } = useParams()
    const group = getGroup(groupId)
    const count = useSelector((state) => state.students.students.filter((s) => s.groupId === groupId).length)
    const [formOpen, setFormOpen] = useState(false)

    if (!group) {
        return (
            <Box>
                <Typography variant="h1" gutterBottom>
                    Группа не найдена
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    Такой группы нет в списке. Вернитесь к выбору группы.
                </Typography>
                <Button variant="contained" component={RouterLink} to="/groups">
                    К списку групп
                </Button>
            </Box>
        )
    }

    const closeForm = () => setFormOpen(false)

    return (
        <Box>
            <PageCrumbs items={[{ label: 'Группы', to: '/groups' }, { label: group.name }]} />

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    flexWrap: 'wrap',
                    gap: 2,
                    mb: 3,
                }}
            >
                <Box>
                    <Typography variant="h1" gutterBottom>
                        Группа {group.name}
                    </Typography>
                    <Typography color="text.secondary">
                        {group.specialty}, {group.course} курс. Студентов: {count}
                    </Typography>
                </Box>
                <Button variant="contained" size="large" startIcon={<PersonAdd />} onClick={() => setFormOpen(true)}>
                    Добавить студента
                </Button>
            </Box>

            <Card sx={{ p: 1 }}>
                <StudentTable groupId={group.id} />
            </Card>

            <Modal open={formOpen} title={`Новый студент, ${group.name}`} onClose={closeForm}>
                <StudentForm groupId={group.id} onSuccess={closeForm} onCancel={closeForm} />
            </Modal>
        </Box>
    )
}

export default GroupPage
