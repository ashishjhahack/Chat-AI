import MessageBubble from './MessageBubble.jsx'

const MessageList = ({ messages = [] }) => (
  <div className="message-list">
    {messages.length === 0 ? (
      <p className="empty-state">Start a new conversation.</p>
    ) : (
      messages.map((message) => <MessageBubble key={message.id} message={message} />)
    )}
  </div>
)

export default MessageList
