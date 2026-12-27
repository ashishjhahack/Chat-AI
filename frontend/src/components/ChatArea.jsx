import ChatInput from './ChatInput.jsx'
import MessageList from './MessageList.jsx'

const ChatArea = () => (
  <section className="chat-area">
    <MessageList messages={[]} />
    <ChatInput />
  </section>
)

export default ChatArea
