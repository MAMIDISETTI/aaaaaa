import React, {useState} from 'react'
import ChatWindow from './components/ChatWindow'
import MessageInput from './components/MessageInput'
import axios from 'axios'

const BACKEND_URL = 'http://localhost:3000' // Change to deployed URL if needed

function App() {
  const [messages, setMessages] = useState([])

  const sendMessage = async text => {
    const userMessage = {sender: 'You', content: text}
    setMessages([...messages, userMessage])

    try {
      const res = await axios.post(`${BACKEND_URL}/chat`, {message: text})
      console.log('erroroooooooooo', res)
      const aiMessage = {sender: 'AI Bot', content: res.data.reply}
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      const errorMessage = {
        sender: 'AI Bot',
        content: 'Sorry, AI is',
      }
      setMessages(prev => [...prev, errorMessage])
    }
  }

  return (
    <div className='app'>
      <h1 className='app-header'>AI Chat App</h1>
      <ChatWindow messages={messages} />
      <MessageInput sendMessage={sendMessage} />
    </div>
  )
}

export default App
