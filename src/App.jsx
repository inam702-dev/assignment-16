import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CardDetails from './pages/CardDetails'


const App = () => {
  return (
    <div className="bg-mist-900 scroll-smooth ">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="card-details/:id" element={<CardDetails/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App