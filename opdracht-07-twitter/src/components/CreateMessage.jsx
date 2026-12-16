function CreateMessage({ name, setName, message, setMessage, addMessage }) {
  return (
    <form className="create-message" onSubmit={addMessage}>
      <h2>Nieuw bericht</h2>

      <label htmlFor="name">Naam</label>
      <input
        id="name"
        type="text"
        placeholder="Jouw naam"
        value={name}
        onChange={event => setName(event.target.value)}
      />

      <label htmlFor="message">Bericht</label>
      <textarea
        id="message"
        placeholder="Wat wil je delen?"
        value={message}
        onChange={event => setMessage(event.target.value)}
        rows="4"
        required
      />

      <button type="submit" disabled={!message.trim()}>
        Bericht plaatsen
      </button>
    </form>
  )
}

export default CreateMessage
