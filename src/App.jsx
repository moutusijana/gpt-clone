
import ChatScreen from './components/chatScreen/ChatScreen'
import Navabar from './components/navbar/Navbar'
import Sidebar from './components/sidebar/Sidebar'

function App() {

  return (
    <>
    <div className="body flex justify-start h-screen w-screen text-white bg-black/80">
    <div className="leftSide w-1/4">
    <Sidebar/>
    </div>
    <div className='rightSide w-3/4 hidden sm:inline'>
      <Navabar/>
      <ChatScreen/>
      </div>
    </div>
   


    </>
  )
}

export default App
