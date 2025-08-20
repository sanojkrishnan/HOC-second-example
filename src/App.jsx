import React from 'react'
import ContactInfo, { ContactWithUserData } from './components/ContactInfo'
import ServiceInput, { FormWithUserData } from './components/ServiceInput'
function App() {

  return (
    <div>
      <ContactWithUserData />
      <FormWithUserData />
    </div>
  )
}

export default App
