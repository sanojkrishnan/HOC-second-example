import React from 'react'

const ShowData = ({userData}) => {
  return (
    <div>
        <h2>Submitted Data</h2>
        <ul>
            <li>
                Name: {userData.name}
            </li>
            <li>
                Email: {userData.email}
            </li>
            <li>
                Phone: {userData.phone}
            </li>
            <li>
                Message: {userData.message}
            </li>
        </ul>
    </div>
  )
}

export default ShowData