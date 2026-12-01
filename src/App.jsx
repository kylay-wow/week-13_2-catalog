import {Routes, Route, Link} from 'react-router-dom'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import About from './pages/About'
import NotFound from './pages/NotFound'
import NavBar from './components/NavBar'


function Home() {
    return (
        <div>
            <main>
                <h1>Welcome to Course Catalog!</h1>
                <p>Explore our courses and discover something new!</p>
                <Link to='/courses'>Explore Courses</Link>
            </main>
        </div>
    )
}

function App(){
    return (
        <>
            <NavBar/>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/courses' element={<Courses />}/>
                <Route path='/courses/:id' element={<CourseDetail />} />
                <Route path='/about' element={<About />} />
                <Route path='*' element={<NotFound />}/>
            </Routes>
        </>
    )
}

export default App