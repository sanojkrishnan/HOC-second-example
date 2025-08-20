import React, { useEffect, useState } from 'react'

const WithUserData = (WrappedComponent) => {
  return () => {
    const [userData , setUserData] = useState({
        name : "",
        email : "",
        phone  : "",
        message : ""
    });
    const handleSubmit = (event) => { //event is an object that reads the events happening in the dom
        event.preventDefault(); //will prevent the default behavior of browser when submitting the form (by default it will refresh the page)
        const formData = new FormData(event.target); //will create a new FormData object from the form element
        setUserData({
            name: formData.get("name"),  //Get the name field value
            email: formData.get("email"), //Get the email field value
            phone: formData.get("phone"), //Get the phone field value
            message: formData.get("message")  // Get the message field value 
        })
    }
    useEffect(() => {
      console.log("userData updated:", userData);
    }, [userData]); //useEffect updates the value in userData

    return (
        <WrappedComponent userData = {userData} handleSubmit = {handleSubmit} />
    )
  }
}

export default WithUserData