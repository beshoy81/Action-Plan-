import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'

export default function Nav() {
  let Location =useLocation()

  function logout() {
    localStorage.clear
    
  }
  return (
   <div className=' z-3 w-100 position-absolute top-0 bg-info navpar '>
    <div className="row">
    <div className=' '>
<nav className=' '>
  
  <ul className='  mx-5 pt-3 list-unstyled d-flex  justify-content-between'>
    <li className='p-2 mx-4 '> <NavLink to={'./home'}>Home</NavLink></li>
    <div className=' d-flex justify-content-center align-items-center'>
    
     {Location.pathname==='/home'?    <li onClick={logout} className='p-2 px-3  mx-4 btn btn-infoli'> <NavLink to={'./login'}>Logout</NavLink></li>: <div>  
     <li className='p-2 px-3  mx-4 btn btn-infoli'> <NavLink to={'./login'}>Login</NavLink></li>
     <li className='p-2 mx-4  btn btn-infoli'> <NavLink to={'./register'}>Register</NavLink></li></div>}

    </div>
  </ul>
  
</nav>
</div>
</div>
   </div>
  )
}










// import React from 'react';
// import { NavLink, useLocation } from 'react-router-dom';

// export default function Nav({ loginuser }) {
//   let location = useLocation();

//   function logout() {
//     localStorage.clear();
//     window.location.href = "/login"; // إعادة التوجيه لصفحة تسجيل الدخول
//   }

//   return (
//     <div className='z-3 w-100 position-absolute top-0 bg-info navpar'>
//       <div className="row">
//         <div>
//           <nav>
//             <ul className='mx-5 pt-3 list-unstyled d-flex justify-content-between flex-row-reverse'>
//               {loginuser && loginuser.name ? (
//                 <li className='p-2 mx-4'>
//                   <NavLink to={'./home'}>Home</NavLink>
//                 </li>
//               ) : null}
//               <div className='d-flex justify-content-center align-items-center'>
//                 {loginuser && loginuser.name ? (
//                   <li onClick={logout} className='p-2 px-3 mx-4 btn btn-info-li'>
//                     <NavLink to={'./login'}>Logout</NavLink>
//                   </li>
//                 ) : (
//                   <div>
//                     <li className='p-2 px-3  mx-4 btn btn-infoli'> <NavLink to={'./login'}>Login</NavLink></li>
//                     <li className='p-2 mx-4  btn btn-infoli'> <NavLink to={'./register'}>Register</NavLink></li>
//                   </div>
//                 )}
//               </div>
//             </ul>
//           </nav>
//         </div>
//       </div>
//     </div>
//   );
// }

