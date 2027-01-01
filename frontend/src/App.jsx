import { useEffect } from 'react'
// import { signInWithPopup } from 'firebase/auth'
// import { auth, googleProvider } from '../utils/firebase'
// import api from '../utils/axios'
import Home from './pages/Home'
import getCurrentUser from './features/getCurrentUser'
import { useDispatch } from 'react-redux'
import { setUserdata } from './redux/userSlice'

function App() {
// useEffect hook is used to perform side effects in functional components. In this case, it is used to fetch the current user data when the component mounts. The getCurrentUser function is called, and the returned data is dispatched to the Redux store using the setUserdata action. This ensures that the user data is available in the Redux state for other components to access.
const dispatch=useDispatch()
useEffect(()=>{
  const getUser=async ()=>{
    const data=await getCurrentUser()
    dispatch(setUserdata(data))
  }
  getUser()
},[])

  return (
   <>
   <Home/>
   </>
  )
}

export default App