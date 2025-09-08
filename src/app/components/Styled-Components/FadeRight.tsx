import styled from "styled-components";

const FadeRight = styled.main`
  @keyframes fadeRight{
    0%{
      right: -100vw;
    }
    100%{
      right: 0;
    }
  }
  animation: fadeRight;
  animation-duration: 1s;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 60px;
`
export default FadeRight