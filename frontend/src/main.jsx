// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux"
import { store } from './redux/store.js'
// add redux store here so that we can access the redux store in any component of the app. The Provider component is a higher-order component that wraps the entire application and provides the Redux store to all components within it. This allows components to connect to the store and access state or dispatch actions as needed.
createRoot(document.getElementById('root')).render(
   <Provider store={store}>
     <App />
   </Provider> 
 
)