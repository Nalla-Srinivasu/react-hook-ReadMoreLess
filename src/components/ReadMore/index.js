// Write your code here
import {useState} from 'react'
import {
  MainContainer,
  Heading,
  HeadingDescription,
  ReactHookImg,
  ReactHookContext,
  ReadMoreButton,
} from './styledComponents'

const ReadMore = props => {
  const {reactHooksDescription} = props
  const [MoreDescription, setReadMore] = useState(false)
  let slicedText = ''
  const ReadMoreLess = () => {
    setReadMore(prevState => !prevState)
  }

  if (!MoreDescription) {
    slicedText = reactHooksDescription.slice(0, 170)
  } else {
    slicedText = reactHooksDescription
  }

  return (
    <MainContainer>
      <Heading>React Hooks</Heading>
      <HeadingDescription>Hooks are a new addition to react</HeadingDescription>
      <ReactHookImg
        src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
        alt="react hooks"
      />
      <ReactHookContext>{slicedText}</ReactHookContext>
      <ReadMoreButton type="button" onClick={ReadMoreLess}>
        {MoreDescription ? 'Read Less' : 'Read More'}
      </ReadMoreButton>
    </MainContainer>
  )
}

export default ReadMore
