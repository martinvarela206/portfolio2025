import './App.css'
import Navbar from './components/NavBar.jsx'
import { CounterProvider } from './providers/CounterProvider'
import ContentRouter from './components/ContentRouter'

function App() {
  return (
    <>
      <Navbar />
      <CounterProvider>
        <ContentRouter />
      </CounterProvider>
    </>
  )
}

export default App