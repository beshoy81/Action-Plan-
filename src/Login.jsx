import React from "react";
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Joi from "joi";



export default function Login(props) {
  console.log(props)
 

  let navigate = useNavigate();

  let [errorlist, setErrorlist] = useState([]);
  let [error, setError] = useState("");
  let [loading, setLoading] = useState(false);

  const [init, setInit] = useState(false);









  let [user, setUser] = useState({
   
    email: "",
    password: "",
  
  });


  function getUser({ target }) {
    let myUser = { ...user };
    myUser[target.name] = target.value;
    setUser(myUser);
    console.log(myUser);
  }
 
//   async function send(e) {
//     e.preventDefault();
//     setLoading(true);

//     // تحقق من صحة البيانات باستخدام Joi
//     const validation = joi();
//     if (validation.error) {
//         setErrorlist(validation.error.details); // عرض الأخطاء من Joi
//         setLoading(false);
//         return; // أوقف العملية إذا كان هناك أخطاء
//     }

//     try {
//       const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", user);
    
//       if (data.message === "success") {
//         setLoading(false);
//         // تخزين البيانات في localStorage
//         localStorage.setItem('userToken', data.token);
//         localStorage.setItem('userData', JSON.stringify(data.user)); // تخزين بيانات المستخدم
//         props.getUserinfo();
//         navigate("/home");
//       } else {
//         setError("Invalid email or password");
//         setLoading(false);
//       }
//     } catch (error) {
//       setError("Something went wrong. Please try again.");
//       setLoading(false);
//     }
    
// }

  




// async function send(e) {
//   e.preventDefault();
//   setLoading(true);

//   const validation = joi();
//   if (validation.error) {
//     setErrorlist(validation.error.details);
//     setLoading(false);
//     return;
//   }

//   try {
//     const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", user);

//     if (data.message === "success") {
//       setLoading(false);

//       // تخزين بيانات المستخدم في localStorage
//       localStorage.setItem("userToken", data.token);
//       localStorage.setItem("userData", JSON.stringify(data.user));

//       // استدعاء getUserinfo لتحديث حالة المستخدم
//       props.getUserinfo();
//       navigate("/home");
//     } else {
//       setError("Invalid email or password");
//       setLoading(false);
//     }
//   } catch (error) {
//     setError("Something went wrong. Please try again.");
//     setLoading(false);
//   }
// }



async function send(e) {
  e.preventDefault();
  setLoading(true);

  const validation = joi();
  if (validation.error) {
    setErrorlist(validation.error.details);
    setLoading(false);
    return;
  }

  try {
    const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", user);

    if (data.message === "success") {
      setLoading(false);

      // تخزين بيانات المستخدم
      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userData", JSON.stringify(data.user));

 
      props.getUserinfo();

  
      navigate("/home");
    } else {
      setError("Invalid email or password");
      setLoading(false);
    }
  } catch (error) {
    setError("Something went wrong. Please try again.");
    setLoading(false);
  }
}








  function joi() {
    let scheme = Joi.object({
      email: Joi.string().email({ tlds: { allow: ['com', 'net', 'org'] } }).required(),
      password: Joi.string().min(6).max(15).required(),
    
    });
    return scheme.validate(user, { abortEarly: false });
  }
  








  

  useEffect(() => {
    console.log("init");
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = (container) => {};

  return (
    <div className="container containerl">
  

<div className="x d-flex justify-content-center align-items-center">
<div className=" col-5">

    <div className=" row  ">
       

        <div className=" p-3 d-flex align-items-center justify-content-center   ">
        <div className="col">


            <form onSubmit={send}>
                <h3 className=" py-2 logintext  text-white text-center">Login</h3>
                

                {error && <div className=' alert alert-danger  mx-4 p-2 inputalrt  '>{error}</div> }
                
                {errorlist.map((error, index) => (<div key={index} className='alert alert-danger mx-4 p-2 inputalrt'> {error.message} </div> ))}



              <div className="">
            <label className="px-3  " >Email</label>
            <input  placeholder="  Email" onChange={getUser}  className="inputx mx-4 mb-3  p-1 input-group" type="email" name="email" />
        </div>
       

        <div className="">
            <label className="px-3 " >Password </label>
            <input placeholder="  Password" onChange={getUser}  className="inputx mx-4 mb-3 p-1 input-group" type="password" name="password" />
        </div>
        <div className=" px-3 d-flex ">
           
        <input className=" z-3" type="checkbox" name="g" id=""/>
        <h6 className=" px-1 pt-1  text-white">Remember me</h6>
    
        
    </div>
    <h6 className="klam px-3 d-flex justify-content-end text-white">Forgot password?</h6>
    <button className=" mb-4 bts mx-4 m-2 btn btm btn-info" type="submit">
        {loading ? <i className=' fas fa-spinner fa-spin '></i>:'Log in' } 
        
        
        </button>    </form>
       </div>
       
        </div>

    </div>
</div>
</div>

      {/* The Particles container */}
      {init && (
        <div className="particles-container">
          <Particles
            id="tsparticles"
            particlesLoaded={particlesLoaded}
            options={{
              fpsLimit: 120,
              interactivity: {
                events: {
                  onClick: {
                    enable: true,
                    mode: "push",
                  },
                  onHover: {
                    enable: true, /*true */
                    mode: "repulse",
                  },
                  resize: true,
                },
                modes: {
                  push: {
                    quantity: 4,
                  },
                  repulse: {
                    distance: 200,
                    duration: 0.4,
                  },
                },
              },
              particles: {
                color: {
                  value: "#bae6fd",
                },
                links: {
                  color: "#e0f2fe",
                  distance: 200,
                  enable: true,
                  opacity: 0.4,
                  width: 0.8,
                },
                move: {
                  direction: "none",
                  enable: true,
                  outModes: {
                    default: "bounce",
                  },
                  random: false,
                  speed: 1.3,
                  straight: true,
                },
                number: {
                  density: {
                    enable: true,
                    area: 800,
                  },
                  value: 170,
                },
                opacity: {
                  value: 0.6,
                },
                shape: {
                  type: "circle",
                },
                size: {
                  value: { min: 1, max: 5 },
                },
              },
              detectRetina: true,
            }}
          />
        </div>
      )}
    </div>
  );
}

