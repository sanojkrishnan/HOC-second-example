import React from "react";
import WithUserData from "../hoc/WithUserData";
import ShowData from "./showData";

const ContactInfo = ({handleSubmit, userData}) => {
    
  return (
    <div>
      <h1>Contact us</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter your name" />
        <br />
        <br />
        <input type="email" name="email" placeholder="Enter your email" />
        <br />
        <br />
        <input type="number" name="phone" placeholder="Enter your phone number" />
        <br />
        <br />
        <textarea name="message" placeholder="Enter your message" />
        <br />
        <br />
        <input type="submit"/>
      </form>
      <ShowData userData={userData} />
    </div>
  );
};

export const ContactWithUserData = WithUserData(ContactInfo);

export default ContactInfo;
