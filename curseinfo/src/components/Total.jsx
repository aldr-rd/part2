const Total = (props) => {
  const total = props.part.reduce((sum, item) => sum + item.exercises, 0)
  return (
    <>
      <p> <b>Total of {total} exercises</b></p>
    </>
  )
}

export default Total