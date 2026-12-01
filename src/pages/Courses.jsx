import courses from '../data/courses'
import {Link} from 'react-router-dom'

function Courses() {
    return(
        <main>
            <h1>Our Courses</h1>

            <div className='course-list'>
                {courses.map((course) => (
                    <div key={course.id} className='course-card'>
                        <h2>{course.title}</h2>
                        <p>Instructor: {course.instructor}</p>
                        <Link to={`/courses/${course.id}`}>View Details</Link>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Courses