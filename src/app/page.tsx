'use client'
import styled from 'styled-components'
import DestaquesComponent from './components/Destaques/Destaques'
import MapComponent from './components/Location/Map'

export default function Home() {

  return (
    <Main>
      <DestaquesComponent />
      <MapComponent />
    </Main>
  )
}

const Main = styled.li`
  @keyframes appear{
    0% {
      opacity: 0%;
    }
    100%{
      opacity: 100%;
    }
  }
  @keyframes fadeLeft{
    0%{
      left: 0;
    }
    100%{
      left: -100vw;
    }
  }
  animation: 'fadeLeft';
  animation-duration: 1.5s;
  width: 100vw;
  gap: 15px;
  margin-top: 100px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  text-align: center;
  align-items: center;
  justify-content: space-around;
`
