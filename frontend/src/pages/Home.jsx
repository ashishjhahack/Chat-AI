import ChatArea from '../components/ChatArea.jsx'
import Nav from '../components/Nav.jsx'
import SideBar from '../components/SideBar.jsx'

const Home = () => (
  <div className="app-shell">
    <Nav />
    <div className="app-content">
      <SideBar />
      <main className="main-content">
        <ChatArea />
      </main>
    </div>
  </div>
)

export default Home
