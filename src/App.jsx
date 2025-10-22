import React from 'react'
import Navbar from './Components/Navbar'
import { Routes, Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Photos from './Pages/Photos.jsx'
import RootLayout from './layout/RootLayout.jsx'
import ContactLayout from './layout/ContactLayout.jsx'
import ContactInfo from './Components/ContactInfo.jsx'
import ContactForm from './Components/ContactForm.jsx'
import JobsLayout from './layout/JobsLayout.jsx'
import Jobs, { jobsLoader } from './Pages/Jobs.jsx'
import JobDetails, { jobDetailsLoader } from './Components/JobDetails.jsx'
import NotFound from './Components/NotFound.jsx'
import Error from './Components/Error.jsx'


const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
          <Route index element={<Home/>}/>
          <Route path='about' element={<About/>}/>
          <Route path='Photos' element={<Photos/>}/>
          <Route path='contact' element={<ContactLayout/>}>
            <Route path='info' element={<ContactInfo/>}/>
            <Route path='form' element={<ContactForm/>}/>
          </Route>
          <Route path='jobs' element={<JobsLayout/>}>
              <Route index element={<Jobs/>} loader={jobsLoader}/>
              <Route path=':id' element={<JobDetails/>} loader={jobDetailsLoader} errorElement={<Error/>}/>

          </Route>
          <Route path='*' element={<NotFound/>}/>
      </Route>
    )
  )

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
