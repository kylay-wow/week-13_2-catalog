import courses from '../data/courses'
import { useParams } from 'react-router-dom'

function CourseDetail() {

    // 1. Get the id from the URL
    const {id} = useParams()

    // 2. Find the matching course from the array
    const course = courses.find((course) => course.id === Number(id))

    if (!course){
        return <h1>Course not found!</h1>
    }

    return (
        <main>
            {/* 3. Display course information */}
            <p>{course.title}</p>
            <p>{course.instructor}</p>
            <p>Credits: {course.credits}</p>
        </main>
    )
}

export default CourseDetail