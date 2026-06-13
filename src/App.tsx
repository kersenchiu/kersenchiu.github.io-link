import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'
import Work from '@/pages/Work'
import Thinking from '@/pages/Thinking'
import Log from '@/pages/Log'
import Skills from '@/pages/Skills'
import Library from '@/pages/Library'
import Cases from '@/pages/Cases'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} />
        <Route path="thinking" element={<Thinking />} />
        <Route path="log" element={<Log />} />
        <Route path="skills" element={<Skills />} />
        <Route path="library" element={<Library />} />
        <Route path="cases" element={<Cases />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
