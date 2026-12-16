import { useState } from 'react'
import CreateMessage from './components/CreateMessage'
import MessageList from './components/MessageList'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  function addMessage(event) {
    event.preventDefault()

    if (message.trim() === '') {
      return
    }

    setMessages(previousMessages => [
      {
        id: previousMessages.length + 1,
        name: name.trim() || 'Anoniem',
        text: message.trim()
      },
      ...previousMessages
    ])
    setMessage('')
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Twitter App</h1>
      </header>

      <CreateMessage
        name={name}
        setName={setName}
        message={message}
        setMessage={setMessage}
        addMessage={addMessage}
      />

      <MessageList messages={messages} />
    </main>
  )
}

export default App
