const MessageBubble = ({ message }) => (
  <article className={`message-bubble ${message?.role || 'assistant'}`}>
    {message?.content || ''}
  </article>
)

export default MessageBubble
