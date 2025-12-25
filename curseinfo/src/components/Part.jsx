const Part = (props) => {
    console.log(props.part)
    return (
        <p>
            Part{props.id}: {props.part.name} <br />
            Exercises: {props.part.exercises}
        </p>
    )
}

export default Part