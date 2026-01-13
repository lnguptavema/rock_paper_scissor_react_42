import {Button, Img} from './StyledComponents'

const ResultsView = props => {
  const {eachItem, userChoice} = props
  const {id, imageUrl} = eachItem

  const newId = id.toLowerCase()
  console.log(newId)

  const clickedButton = () => {
    userChoice(id)
    console.log()
  }

  return (
    <div>
      <Button
        onClick={clickedButton}
        type="button"
        id={id}
        data-testid={`${newId}Button`}
      >
        <Img src={imageUrl} alt={id} />
      </Button>
    </div>
  )
}
export default ResultsView
