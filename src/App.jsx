import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import Notfond from "./Notfond";
import Register from "./Register";
import Nav from "./Nav";
import {jwtDecode} from "jwt-decode";
//import X from "./X";


function App() {
  const [loginuser, setLoginuser] = useState({});

  function getUserinfo() {
    const encoded = localStorage.getItem("userToken");
    if (encoded) {
      try {
        const userdata = jwtDecode(encoded);
        setLoginuser(userdata);
      } catch (error) {
        console.error("Invalid token", error);
      }
    }
  }


 










  useEffect(() => {
    getUserinfo();
  }, []);

  return (
    <Router>
      <div>
        <Nav />
        <Routes>
          {/* <X/> */}
          <Route   path="home"  element={<Home loginuser={loginuser} />} />
          <Route path="register" element={<Register />} />
          <Route
            path="login"
            element={<Login getUserinfo={getUserinfo} />}
          />
                     <Route  exact  from="/" element={<Notfond />} />


          <Route path="*" element={<Notfond />} />
        </Routes>
      </div>
    </Router>
  );

      //    <Route     path="home"  element={<X path="home" element={<Home loginuser={loginuser} />} /> } />     





}

export default App;




























// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./Login";
// import Home from "./Home";
// import Notfond from "./Notfond";
// import Register from "./Register";
// import Nav from "./Nav";
// import { jwtDecode } from "jwt-decode";

// function App() {
//   const [loginuser, setLoginuser] = useState(null);

//   function getUserinfo() {
//     const encoded = localStorage.getItem("userToken");
//     if (encoded) {
//       try {
//         const userdata = jwtDecode(encoded);
//         setLoginuser(userdata);
//       } catch (error) {
//         console.error("Invalid token", error);
//         setLoginuser(null);
//       }
//     } else {
//       setLoginuser(null);
//     }
//   }

//   useEffect(() => {
//     getUserinfo();
//   }, []);

//   return (
//     <Router>
//       <div>
//         <Nav loginuser={loginuser} />
//         <Routes>
//           {/* إعادة التوجيه إلى صفحة Login بشكل افتراضي */}
//           <Route path="/" element={loginuser ? <Navigate to="/home" /> : <Navigate to="/login" />   } />
//           <Route
//             path="home"
//             element={loginuser ? <Home loginuser={loginuser} /> : <Navigate to="/login" />}
//           />
//           <Route path="register" element={<Register />} />
//           <Route path="notfond" element={<Notfond />} />
//           <Route path="login" element={<Login getUserinfo={getUserinfo} />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



























