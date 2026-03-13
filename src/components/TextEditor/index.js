import {VscBold} from 'react-icons/vsc'
import {GoItalic} from 'react-icons/go'
import {AiOutlineUnderline} from 'react-icons/ai'
import {useState} from 'react'

import {
  CardContainer,
  AppContainer,
  StyleButton,
  StyledTextArea,
  ImageSection,
  Heading,
  Image,
  EditorSection,
  ButtonContainer,
  ButtonItem,
} from './styledComponents'

const TextEditor = () => {
  const [isBoldActive, setBoldActive] = useState(false)
  const [isItalicActive, setItalicActive] = useState(false)
  const [isUnderlineActive, setUnderlineActive] = useState(false)

  const toggleBold = () => {
    setBoldActive(prev => !prev)
  }

  const toggleItalic = () => {
    setItalicActive(prev => !prev)
  }

  const toggleUnderline = () => {
    setUnderlineActive(prev => !prev)
  }

  return (
    <AppContainer>
      <CardContainer>
        <ImageSection>
          <Heading>Text Editor</Heading>

          <Image
            src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
            alt="text editor"
          />
        </ImageSection>

        <EditorSection>
          <ButtonContainer>
            <ButtonItem>
              <StyleButton
                data-testid="bold"
                isActive={isBoldActive}
                onClick={toggleBold}
              >
                <VscBold size={25} />
              </StyleButton>
            </ButtonItem>

            <ButtonItem>
              <StyleButton
                data-testid="italic"
                isActive={isItalicActive}
                onClick={toggleItalic}
              >
                <GoItalic size={25} />
              </StyleButton>
            </ButtonItem>

            <ButtonItem>
              <StyleButton
                data-testid="underline"
                isActive={isUnderlineActive}
                onClick={toggleUnderline}
              >
                <AiOutlineUnderline size={25} />
              </StyleButton>
            </ButtonItem>
          </ButtonContainer>

          <StyledTextArea
            bold={isBoldActive}
            italic={isItalicActive}
            underline={isUnderlineActive}
          />
        </EditorSection>
      </CardContainer>
    </AppContainer>
  )
}

export default TextEditor
