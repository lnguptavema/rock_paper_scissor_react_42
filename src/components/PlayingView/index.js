import {Component} from 'react'
import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'

import {
  P,
  PopupCard,
  Img,
  ButtonPlay,
  Div,
  DivContainer,
  Heading,
  ImgRules,
  DivCardGameItems,
  MainDivCardGameItems,
  DivCardGameItem2,
  DivItems,
  ButtonRules,
} from './StyledComponents'
import ResultsView from '../ResultsView'

const newScore = 0

class PlayingView extends Component {
  state = {
    score: 0,
    opponentId: null,
    userChoiceImg: null,
    opponentNumber: null,
    playing: false,
    resultMessage: '',
  }

  componentDidMount() {
    this.randomCallback()
  }

  randomCallback = () => {
    const {choicesList} = this.props
    const randomNumber = Math.floor(Math.random() * 3)
    this.setState({
      opponentId: choicesList[randomNumber].id,
      opponentNumber: randomNumber,
    })
  }

  clickedAgain = () => {
    this.randomCallback()
    this.setState({playing: false})
  }

  userChoice = id => {
    const {opponentId, score, playing} = this.state
    const {choicesList} = this.props
    const userChoice = choicesList.filter(eachItem => eachItem.id === id)
    console.log(userChoice[0].imageUrl)
    if (opponentId === id) {
      this.setState({
        score: score + 0,
        playing: !playing,
        userChoiceImg: userChoice[0].imageUrl,
        resultMessage: 'IT IS DRAW',
      })
    }
    if (opponentId !== id) {
      if (
        (opponentId === 'SCISSORS' && id === 'PAPER') ||
        (opponentId === 'PAPER' && id === 'ROCK') ||
        (opponentId === 'ROCK' && id === 'SCISSORS')
      ) {
        this.setState({
          score: score - 1,
          playing: !playing,
          userChoiceImg: userChoice[0].imageUrl,
          resultMessage: 'YOU LOSE',
        })
      }
      if (
        (opponentId === 'ROCK' && id === 'PAPER') ||
        (opponentId === 'SCISSORS' && id === 'ROCK') ||
        (opponentId === 'PAPER' && id === 'SCISSORS')
      ) {
        this.setState({
          score: score + 1,
          playing: !playing,
          userChoiceImg: userChoice[0].imageUrl,
          resultMessage: 'YOU WON',
        })
      }
    }
  }

  render() {
    const {choicesList} = this.props
    const {
      score,
      playing,
      opponentNumber,
      userChoiceImg,
      resultMessage,
    } = this.state
    return (
      <>
        <MainDivCardGameItems>
          <DivCardGameItems>
            <DivCardGameItem2>
              <Heading>Rock</Heading> <Heading>Paper</Heading>
              <Heading>Scissors</Heading>
            </DivCardGameItem2>
            <DivCardGameItem2 outline>
              <P>Score</P>
              <P outline>{score} </P>
            </DivCardGameItem2>
          </DivCardGameItems>

          {playing ? (
            <>
              {' '}
              <DivContainer>
                <Div>
                  <h1>YOU</h1>
                  <Img alt="your choice" src={userChoiceImg} />
                </Div>{' '}
                <Div>
                  <h1>OPPONENT</h1>
                  <Img
                    alt="opponent choice"
                    src={choicesList[opponentNumber].imageUrl}
                  />
                </Div>
              </DivContainer>{' '}
              <p>{resultMessage}</p>
              <ButtonPlay onClick={this.clickedAgain} type="button">
                PLAY AGAIN
              </ButtonPlay>
            </>
          ) : (
            <DivItems>
              {choicesList.map(eachItem => (
                <ResultsView
                  userChoice={this.userChoice}
                  key={eachItem.id}
                  eachItem={eachItem}
                  playing={playing}
                />
              ))}
            </DivItems>
          )}
          <PopupCard>
            <Popup
              modal
              trigger={<ButtonRules type="button">Rules</ButtonRules>}
            >
              <ImgRules
                alt="rules"
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png "
              />
            </Popup>
          </PopupCard>
        </MainDivCardGameItems>
      </>
    )
  }
}
export default PlayingView
