import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import '../src/index.css'
import NavigationBar from './components/NavigationBar'
import Home from './pages/Home'
import Films from './pages/Films'
import About from './pages/About'
import FilmDetails from './pages/FilmDetails'
import Footer from './components/Footer'
import { SpeedInsights } from '@vercel/speed-insights/react'

const App = () => {
  return (
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/films' element={<Films />} />
        <Route path='/about' element={<About />} />
        <Route path='/films/:id' element={<FilmDetails />} />
      </Routes>
      <Footer />
      <SpeedInsights />
    </BrowserRouter>
  );
}

export default App