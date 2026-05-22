import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import Employees from './pages/Employees'
import Tasks from './pages/Tasks'
import Knowledge from './pages/Knowledge'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import Avatar from './pages/Avatar'
import Collaboration from './pages/Collaboration'
import Training from './pages/Training'
import EmployeeChat from './pages/EmployeeChat'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employee-chat" element={<EmployeeChat />} />
          <Route path="/collaboration" element={<Collaboration />} />
          <Route path="/training" element={<Training />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/avatar" element={<Avatar />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
