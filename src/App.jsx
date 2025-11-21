import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import SingleListing from './pages/SingleListing'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AirbnbDetails from './components/AirbnbDetails'
import ExploreDetails from './components/ExploreDetails'
import Login from './components/admin/Login'
import Dashboard from './components/admin/Dashboard'
import Create from './components/admin/Feature/Create'
import Show from './components/admin/Feature/Show'
import Edit from './components/admin/Feature/Edit'
import FeatureDetails from './components/FeatureDetails'
import CreateE from './components/admin/Explore/CreateE'
import ShowE from './components/admin/Explore/ShowE'
import EditE from './components/admin/Explore/EditE'



const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:[-9vw]'>

      <Navbar/>

    <Routes>

<Route path ='' element={<Home/>} />
<Route path='/explore' element={<Explore/>} />
<Route path='/single' element={<SingleListing/>} />
<Route path='/about' element={<About/>} />
<Route path='/contact' element={<Contact/>} />
<Route path='/airbnb/:id' element={<AirbnbDetails/>} /> 
<Route path='/explore-details/:id' element={<ExploreDetails/>} />
<Route path='/feature/:id' element={<FeatureDetails/>} />
<Route path='/admin/login' element={<Login/>} />
<Route path='/admin/dash' element={<Dashboard/>} />
<Route path='/admin/create' element={<Create/>} />
<Route path='/admin/show' element={<Show/>} />
<Route path='/admin/edit/:id' element={<Edit/>} />
<Route path='/admin/createE' element={<CreateE/>} />
<Route path='/admin/showE' element={<ShowE/>} />
<Route path='/admin/editE/:id' element={<EditE/>} />

    </Routes>

    <Footer/>

    </div>
  )
}

export default App