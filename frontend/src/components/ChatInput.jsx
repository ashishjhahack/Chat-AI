import { useState } from 'react'

const ChatInput = ({ onSend }) => {
  const [message, setMessage] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const value = message.trim()
    if (!value) return
    onSend?.(value)
    setMessage('')
  }

  return (
    <form className="chat-input" onSubmit={submit}>
      <input
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Send a message"
        aria-label="Message"
      />
      <button type="submit">Send</button>
    </form>
  )
}

export default ChatInput
