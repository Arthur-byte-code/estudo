import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Student  from './Student'
//import MyComponent from './myComponent.jsx';

import Counter from './Counter'
// App é  "pai" e student é "filho"
function App() {

  return (
    <>
      <Student  name = "Spongebob" age="20" isStudent={true}/>
      <Student  name = "Patrick" age={28} isStudent={false}/>
      <Student  name = "Sandy" age={32} isStudent={true}/>
      <Student  name = "Mr. Krabs" age={55} isStudent={false}/>
      <Student  />

    </>  
  )
}

export default App
