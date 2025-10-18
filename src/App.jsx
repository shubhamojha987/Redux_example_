import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Provider } from 'react-redux'      // importing Provider from react-redux for providing store to the entire application
import store from './reduxContainer/Store'  // importing store from Store file which we have created in reduxContainer folder
import BookContainer from './reduxContainer/BookContainer' // importing BookContainer component from BookContainer file which we have created in reduxContainer folder
function App() {
  const [count, setCount] = useState(0)
  return (
   <Provider store={store}>     {/* wrapping entire application with Provider and passing store as prop to the Provider so that entire application can have access to the store */}
    <>  
      <BookContainer  />  {/* rendering BookContainer component */}
    </>
  </Provider>

  )
}

export default App
