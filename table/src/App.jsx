import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
//state
  // const [selectedPerson, setSelectedPerson] = useState('');
  // const [popup, setShowPopup] = useState('');

  // Switch between login & signup
  const [isLogin, setIsLogin] = useState(true);

  //form states
  const [userId, setUserId] = useState('');
  const [password, SetPassword] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();

    if(isLogin) {
      alert(`Logging in with:\nUser ID: ${userID}\nPassword: ${password}`);

    } else {
      alert(`Signing up with:\nUser ID: ${userId}\nPassword: ${password}`)
    }

    // reset
    setUserId("");
    SetPassword('');
  }


  // const dummyData = [
  //   {
  //     name:'Jitu',
  //     age:'26',
  //     profession:'I.T',
  //     email:'Diwakar@gmail.com'
  //   },
  //   {
  //     name:'Diwakar',
  //     age:'26',
  //     profession:'I.T',
  //     email:'jitu@gmail.com'
  //   }
  // ];

  // const handleOpenPopup = (item) => {
  //   setSelectedPerson(item);
  //   setShowPopup(true);
  // };

  // const handleClose = (item) => {
  //   setShowPopup(false);
  //   setSelectedPerson(null);
  // };

  return (
    <>
    <main style={{margin:'auto 0', justifyContent:'center', display:'flex'}}>
      {/* <div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>profession</th>
              <th>Email</th>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
             {dummyData.map((item) =>{
              return (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>{item.profession}</td>
                  <td>{item.email}</td>
                  <td> <button onClick={() => handleOpenPopup(item)}>View</button></td>
                </tr>
                )
              })}
           </tbody>
        </table>
        // Popup
      {popup && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <h2>User Details</h2>
            <p><strong>Name:</strong> {selectedPerson.name}</p>
            <p><strong>Age:</strong> {selectedPerson.age}</p>
            <p><strong>Profession:</strong> {selectedPerson.profession}</p>
            <p><strong>Email:</strong> {selectedPerson.email}</p>
            <button onClick={handleClose}>Close</button>
          </div>
        </div>
      )}
      </div> */}


      {/* Sigup & Login */}
      <div>
        <div style={{justifyContent:'center', display:'flex',}}>
          <h1 style={{}}>Chat App</h1>
          <h2>{isLogin ? "Login" : "Sign Up" }</h2>
          <form onSubmit={handleSubmit}>  
        </div>
        <div style={{justifyContent:'center', display:'flex',}}> <p>Sign up Page</p> </div>
          
        
        <main style={{justifyContent:'center', display:'flex', gap:'10px'}}>
          <div>
            {/* ID */}
            <span>User ID</span>
            <br />
            <input 
              type="text" 
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>


          {/* Password */}
          <div>
            <span>Password</span>
            <br />
            <input 
              type="password" 
              value={password}
              onChange={(e) => SetPassword(e.target.value)}
              required
            />
          </div>

          {/* Buttons */}

          <button type='submit'> { isLogin ? " Login " : " Sig Up " }</button>
        </form>
        </main>
      </div>
    </main>
    </>
  )
}

// const styles = {
//   overlay: {
//     position: "fixed",
//     top: 0, left: 0,
//     width: "100%", height: "100%",
//     backgroundColor: "rgba(0,0,0,0.5)",
//     display: "flex", justifyContent: "center", alignItems: "center"
//   },
//   popup: {
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "8px",
//     minWidth: "300px",
//     textAlign: "center"
//   }
// };
export default App
