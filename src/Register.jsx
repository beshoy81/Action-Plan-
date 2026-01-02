import React from "react";
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Joi from "joi";

export default function Register() {
  let [errorlist, setErrorlist] = useState([]);
  let [error, setError] = useState("");
  let [loading, setLoading] = useState(false);

  let [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone: "01012345678",
  });

  let navigate = useNavigate();

  
  function getUser({ target }) {
    let myUser = { ...user };
    myUser[target.name] = target.value;
    setUser(myUser);
    console.log(myUser);
  }
 

async function send(e) {
    e.preventDefault();
    setLoading(true);
  
    const validation = joi();

    if (validation.error) { //joi
      setErrorlist(validation.error.details) //joi
  
      setLoading(false);//loding
      return ;
      
    }
  
    try {
      const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",user);
  
      if (data.message === "success") {
        setLoading(false);
        navigate("/login");
      } else {
       
        setLoading(false);
      }
    } catch (err) {
      setError("An error occurred during registration. Please try again.");
      console.error(err);
      setLoading(false);
    }
  }
  


  function joi() {
    let scheme = Joi.object({
      name: Joi.string().min(3).max(15).required(),
      email: Joi.string().email({ tlds: { allow: ['com', 'net', 'org'] } }).required(),
      password: Joi.string().min(6).max(15).required(),
      rePassword: Joi.string().valid(Joi.ref('password')).required(),
      phone: Joi.string().pattern(/^\d{8,12}$/)
    });
    return scheme.validate(user, { abortEarly: false });
  }
  
  

  const [init, setInit] = useState(false);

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
    <>
   <div className="x d-flex justify-content-center align-items-center">
   <div className=" col-5">

    <div className=" row  ">
       

        <div className=" p-3 d-flex align-items-center justify-content-center   ">
        <div className="col">


            <form onSubmit={send}>
                <h3 className=" py-2 logintext  text-white text-center">Register</h3>


                {error && <div className=' alert alert-danger  mx-4 p-2 inputalrt  '>{error}</div> }
                
                {errorlist.map((error, index) => (<div key={index} className='alert alert-danger mx-4 p-2 inputalrt'> {error.message} </div> ))}

         <div className="m-1">
            <label className="px-3  my-1" >Name</label>
            <input  placeholder="  Name" onChange={getUser}  className="inputx mx-4 mb-3  p-1 input-group" type="text" name="name" />
        </div>
       

        <div className="">
            <label className="px-3  " >Email</label>
            <input  placeholder="  Email" onChange={getUser}  className="inputx mx-4 mb-3  p-1 input-group" type="email" name="email" />
        </div>
       

        <div className="">
            <label className="px-3 " >Password </label>
            <input placeholder="  Password" onChange={getUser}  className="inputx mx-4 mb-3 p-1 input-group" type="password" name="password" />
        </div>

        <div className="">
            <label className="px-3 " >Repeat Password </label>
            <input placeholder="  Repeat Password" onChange={getUser}  className="inputx mx-4 mb-2 mb-3 p-1 input-group" type="password" name="rePassword" />
        </div>
        <div className=" px-3 d-flex ">
           
        <input className=' z-3' type="checkbox" name="g" id=""/>
        <h6 className=" px-1 pt-1  text-white">Remember me</h6>
    
        
    </div>
    <h6 className="klam px-3 d-flex justify-content-end text-white">Forgot password?</h6>
      <button className=" mb-4 bts mx-4 m-2 btn btm btn-info" type="submit">
        {loading ? <i className=' fas fa-spinner fa-spin '></i>:'Register' } 
        
        
        </button>
    </form>
       </div>
       
        </div>

    </div>
</div>



</div>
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
                    enable: true,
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
    </>
  );
}

















