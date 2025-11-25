// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import { store } from './store'
import { darkTheme } from "./themes/darkTheme"
import Layout from './components/Layout'

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Router>
          <Layout> {/* Layout دور تمام Routes قرار می‌گیره */}
            <Routes>
              <Route path="/" element={<div>Home Page</div>} />
              <Route path="/dashboard" element={<div>Dashboard</div>} />
              <Route path="/users" element={<div>Users Page</div>} />
              <Route path="/settings" element={<div>Settings Page</div>} />
            </Routes>
          </Layout>
        </Router>
      </ThemeProvider>
    </Provider>
  )
}

export default App