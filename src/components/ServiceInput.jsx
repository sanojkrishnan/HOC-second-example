import React from "react";
import WithUserData from "../hoc/WithUserData";
import ShowData from "./showData";

const ServiceInput = ({handleSubmit , userData}) => {

  return (
    <div>
      <h1>Service Form</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter the service name" />
        <br />
        <br />
        <input type="email" name="email" placeholder="Enter the service email" />
        <br />
        <br />
        <input type="number" name="phone" placeholder="Enter the Phone number" />
        <br />
        <br />
        <textarea name="message" placeholder="Enter the service description" />
        <br />
        <br />
        <input type="submit" />
      </form>
      <ShowData userData={userData} />
    </div>
  );
};

export default ServiceInput;
export const FormWithUserData = WithUserData(ServiceInput);
