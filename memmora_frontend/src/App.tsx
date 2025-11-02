import { RouterProvider } from 'react-router'
import { routes } from './routes/routes'
import { Toaster } from './components/ui/toaster'
import { AuthProvider } from './context/AuthContext'

function App() {

  return (
    <>
      <AuthProvider>
        <RouterProvider router={routes}/>
        <Toaster />
      </AuthProvider>
    </>
  )
}

export default App
