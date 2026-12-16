import Message from './Message'

function MessageList({ messages }) {
  return (
    <section className="message-list" aria-labelledby="messages-heading">
      <h2 id="messages-heading">Berichten</h2>

      {messages.length === 0 && (
        <p className="empty-message">Er zijn nog geen berichten.</p>
      )}

      {messages.map(message => (
        <Message key={message.id} message={message} />
      ))}
    </section>
  )
}

export default MessageList
