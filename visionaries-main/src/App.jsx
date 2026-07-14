import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HOME from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import ResumeBuilder from './pages/ResumeBuilder'
import Preview from './pages/Preview'
import Login from './pages/Login'
import CreateWithAI from './pages/CreateWithAI'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<HOME/>}/>
        <Route path='app' element={<Layout/>}>
         <Route index element={<Dashboard/>}/>
         <Route path='builder/:resumeId' element={<ResumeBuilder/>}/>
         <Route path="/app/builder/create-with-ai" element={<CreateWithAI />} />
        </Route>

        <Route path='view/:resumeId' element={<Preview/>}/>
        <Route path='Login' element={<Login/>}/>

      </Routes>
    </>
  )
}

export default App