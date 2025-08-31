import React from 'react'
import Navbar from './Component/Navbar'
import Home from './Pages/Home'
import Product from './Pages/Product'
import { Routes,Route} from 'react-router-dom'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <div>
      <Navbar/>
      <div className='container'>
      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/products' element={<Product/>}/>
       <Route path='/about' element = {<About/>} />
       <Route path='/contact' element= {<Contact/>}/>
      </Routes>
     </div>
    </div>
  )
}

export default App
