import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Project1 from './Assignment1'
import Project2 from './Assignment2'
import Project3 from './Assignment3'
import Project4 from './Assignment4'
import Project5 from './Assignment5'
import Project6 from './Assignment6'
import Project7 from './Assignment7'
import './App.css'

function Home() {
  return (
    <div>
      <header>
        <h1>Gigi Yagmurlu</h1>
        <div>
          <p>CC Lab</p>
          <p>Parsons, Fall 2026</p>
        </div>
      </header>

      <div className="bookshelf">
        <Link to="/project1" className="book">Project 01</Link>
        <Link to="/project2" className="book">Project 02</Link>
        <Link to="/project3" className="book">Project 03</Link>
        <Link to="/project4" className="book">Project 04</Link>
        <Link to="/project5" className="book">Project 05</Link>
        <Link to="/project6" className="book">Project 06</Link>
        <Link to="/project7" className="book">Project 07</Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project1" element={<Project1 />} />
        <Route path="/project2" element={<Project2 />} />
        <Route path="/project3" element={<Project3 />} />
        <Route path="/project4" element={<Project4 />} />
        <Route path="/project5" element={<Project5 />} />
        <Route path="/project6" element={<Project6 />} />
        <Route path="/project7" element={<Project7 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App