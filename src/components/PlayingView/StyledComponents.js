import styled from 'styled-components'

export const ImgRules = styled.img`
  text-align: center;
  width: 49vw;
  height: 70vh;
`

export const PopupCard = styled.div`
  text-align: center;
  display: flex;
  justify-content: center;
`

export const ButtonRules = styled.button`
  border: 0px solid;
  height: 7vh;
  width: 10vw;
  border-radius: 10px;
`

export const Img = styled.img`
  height: 25vh;
  width: 15vw;
  background-color: transparent;
`
export const DivContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 40vw;
  justify-content: center;
`

export const Div = styled.div`
  text-align: center;
`

export const DivItems = styled.div`
  display: flex;
`

export const P = styled.p`
  font-family: 'Roboto';
  background-color: white;
  border-radius: 10px;
  margin: 0px;
  font-size: ${props => (props.outline ? '25px' : null)};
  color: #223a5f;
`

export const Heading = styled.h1`
  margin: 0px;
  font-size: 20px;
`

export const MainDivCardGameItems = styled.div`
  display: flex;
  padding: '15px';
  flex-direction: column;
  background-color: #223a5f;
  color: white;
  justify-content: space-around;
  align-items: center;
  height: 100vh;
`

export const DivCardGameItem2 = styled.div`
  display: flex;
  background-color: ${props => (props.outline ? 'white' : null)};
  flex-direction: column;
  border-radius: 10px;
  justify-content: center;
  margin: 10px;
  height: ${props => (props.outline ? '17vh' : null)};
  width: ${props => (props.outline ? '7vw' : null)};
  align-items: ${props => (props.outline ? 'center' : null)};
`

export const DivCardGameItems = styled.div`
  display: flex;
  padding: 5px;
  flex-direction: 'row';
  background-color: '#223a5f';
  justify-content: space-between;
  align-items: center;
  height: 20vh;
  width: 60vw;
  border: 1px solid white;
  border-radius: 10px;
  margin: 10px;
`
export const ButtonPlay = styled.button`
  height: 5vh;
  background-color: yellow;
  width: 10vw;
  border: 1px solid white;
  border-radius: 10px;
  margin: 10px;
`
