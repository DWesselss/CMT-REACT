function Message({ message }) {
  return (
    <article className="message">
      <div className="avatar" aria-hidden="true">
        {message.name.charAt(0).toUpperCase()}
      </div>
      <div className="message-content">
        <h3>{message.name}</h3>
        <p>{message.text}</p>
      </div>
    </article>
  )
}

export default Message
