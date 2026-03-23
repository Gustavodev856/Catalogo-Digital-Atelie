import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import './App.css'
import AvaliableModels from './components/AvailableModels'
import HomeScreen from './pages/HomeScreen'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeScreen/>} />
        <Route path="/available-models" element={<AvaliableModels/>} />
      </Routes>
    </Router>
  )
}

export default App
