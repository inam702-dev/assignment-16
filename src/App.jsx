import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CardDetails1 from './pages/CardDetail1'
import CardDetails2 from './pages/CardDetail2'
import CardDetails3 from './pages/CardDetail3'
import CardDetails4 from './pages/CardDetail4'
import CardDetails5 from './pages/CardDetail5'
import CardDetails6 from './pages/CardDetail6'


const App = () => {
  return (
   
    <div className='bg-mist-900 scroll-smooth '> 
        <BrowserRouter>
        <Header/>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/card1' element={<CardDetails1/>}/>
        <Route path='/card2' element={<CardDetails2/>}/>
        <Route path='/card3' element={<CardDetails3/>}/>
        <Route path='/card4' element={<CardDetails4/>}/>
        <Route path='/card5' element={<CardDetails5/>}/>
        <Route path='/card6' element={<CardDetails6/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
    </div>
  
  )
}

export default App