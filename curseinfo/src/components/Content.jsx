import Part from "./Part"

const Content = (props) => {
    console.log(props.part)
    return (
        <>
            {props.part.map(part =>
                <Part key={part.id} part={part} />
            )}
        </>
    )
}

export default Content