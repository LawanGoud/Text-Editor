import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #25262c;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const CardContainer = styled.div`
  background-color: #1b1c22;
  width: 900px;
  display: flex;
  padding: 30px;
`

export const ImageSection = styled.div`
  width: 40%;
  color: white;
`

export const Heading = styled.h1`
  color: #f8fafc;
  font-family: Roboto;
`

export const Image = styled.img`
  width: 100%;
`

export const EditorSection = styled.div`
  width: 60%;
  border: 1px solid #334155;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
`

export const ButtonContainer = styled.ul`
  list-style-type: none;
  display: flex;
  border-bottom: 1px solid #334155;
  padding: 10px;
`

export const ButtonItem = styled.li`
  margin-right: 10px;
`

export const StyleButton = styled.button`
  background: transparent;
  border: none;
  outline: none;
  cursor: pointer;

  color: ${props => (props.isActive ? '#faff00' : '#f1f5f9')};
`

export const StyledTextArea = styled.textarea`
  flex-grow: 1;
  background-color: transparent;
  border: none;
  color: white;
  padding: 15px;
  outline: none;

  font-weight: ${props => (props.bold ? 'bold' : 'normal')};
  font-style: ${props => (props.italic ? 'italic' : 'normal')};
  text-decoration: ${props => (props.underline ? 'underline' : 'normal')};
`
