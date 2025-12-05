import { useEffect } from 'react'
import Sidebar from './components/Sidebar'
import ForumPage from './pages/ForumPage'
import RightSidebar from './components/RightSidebar'
import { useThemeStore } from './store/themeStore'
import { useUIStore } from './store/uiStore'

function App() {
  const { isDarkMode } = useThemeStore()
  const { isRightSidebarVisible } = useUIStore()

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode')
      document.body.classList.remove('light-mode')
    } else {
      document.body.classList.add('light-mode')
      document.body.classList.remove('dark-mode')
    }
  }, [isDarkMode])

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <ForumPage />
      <RightSidebar />
    </div>
  )
}

export default App
