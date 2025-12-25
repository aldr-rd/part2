import Header from "./Header"
import Content from "./Content"
import Total from "./Total"

const Course = (props) => {
    return (
        <>
            <Header course={props.course} />
            <Content part={props.course.parts} />
            <Total part={props.course.parts} />
        </>
    )
}

export default Course