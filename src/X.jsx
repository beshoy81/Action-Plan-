// import React from 'react'
// import { Route } from 'react-router-dom'

// export default function X() {
//   return (
//     <Route {...props}  />
//   )
// }












// import React from 'react'
// import { BrowserRouter as Router, Routes, Route,Redirect } from "react-router-dom";
// import {jwtDecode} from "jwt-decode";

// //import { useNavigate } from "react-router-dom";

// export default function X(props) {
//    // let navigate = useNavigate();

// let token =localStorage.getItem('token')

// try {
//     jwtDecode(token)
// } catch (error) {
//     localStorage.clear()
//     return <Redirect to='/login'/>
    
//     // navigate("/login");
    
// }


//   return(

//   <Router>
//   <Routes>

//   <Route {...props}/>

//   </Routes>
//    </Router>  
// )
// }













// import React from 'react'
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { jwtDecode } from "jwt-decode";

// export default function X(props) {
//   let token = localStorage.getItem('token');

//   try {
//     jwtDecode(token);
//   } catch (error) {
//     localStorage.clear();
//     return <Navigate to='/login' />; // استخدم Navigate بدلاً من Redirect
//   }

//   return (
//     <Router>
//       <Routes>
//         <Route {...props} />
//       </Routes>
//     </Router>
//   );
// }














import React from 'react'
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function X({ element, ...rest }) {
  let token = localStorage.getItem('token');

  try {
    jwtDecode(token);

    return <Route {...rest} element={element} />;
  } catch (error) {

    localStorage.clear();
    return <Navigate to="/home" />;
  }
}
