// Style your elements here

import styled from 'styled-components'

export const MainContainer = styled.div`
  max-height: 100vh;
  weight: 100vw;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  font-weight: bolder;
  color: #1e293b;
`

export const HeadingDescription = styled.p`
  font-family: 'Roboto';
  color: #334155;
  font-weight: bolder;
  padding-bottom: 15px;
`

export const ReactHookImg = styled.img`
  width: 60vw;
  height: 60vh;
  @media screen and (max-width: 576px) {
    width: 60vw;
    height: 40vh;
  }
`

export const ReactHookContext = styled.p`
  font-family: 'Roboto';
  width: 60vw;
`

export const ReadMoreButton = styled.button`
  color: #ffffff;
  background-color: #1f81ff;
  height: 40px;
  width: 120px;
  padding: 10px;
  font-family: 'Roboto';
  border: none;
  border-radius: 8px;
`
