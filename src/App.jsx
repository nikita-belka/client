import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import Container from '@mui/material/Container'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import GroupsPage from './pages/GroupsPage'
import GroupPage from './pages/GroupPage'
import StudentPage from './pages/StudentPage'
import { showStudents } from './store/actions/studentsActions'

function App() {
  const dispatch = useDispatch()
  const loaded = useSelector((state) => state.students.loaded)

  useEffect(() => {
    if (!loaded) dispatch(showStudents())
  }, [dispatch, loaded])

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" component="main" sx={{ py: 5 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/groups/:groupId" element={<GroupPage />} />
          <Route path="/groups/:groupId/students/:studentId" element={<StudentPage />} />
          {/* старый адрес, чтобы закладки не ломались */}
          <Route path="/users" element={<Navigate to="/groups" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
    </>
  )
}

export default App
