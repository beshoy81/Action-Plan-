//import React from "react";
// import React, { useEffect, useState } from "react";
// import {jwtDecode } from "jwt-decode";

// export default function Home() {
//   const [tasks, setTasks] = useState([]); // قائمة المهام
//   const [task, setTask] = useState(""); // المهمة الجديدة
//   const [editIndex, setEditIndex] = useState(null); // المؤشر لتعديل المهمة
//   const [user, setUser] = useState(null); // بيانات المستخدم الحالية

//   // استرجاع بيانات المستخدم من الـ token
//   useEffect(() => {
//     const token = localStorage.getItem("userToken");
//     if (token) {
//       const decoded = jwtDecode(token); // فك تشفير الـ token
//       setUser(decoded); // حفظ بيانات المستخدم في الحالة
//       const savedTasks = localStorage.getItem(`tasks_${decoded.id}`);
//       setTasks(savedTasks ? JSON.parse(savedTasks) : []); // تحميل المهام الخاصة بالمستخدم
//     }
//   }, []);

//   // تحديث بيانات المهام عند تغيّرها
//   useEffect(() => {
//     if (user) {
//       localStorage.setItem(`tasks_${user.id}`, JSON.stringify(tasks));
//     }
//   }, [tasks, user]);

//   // إضافة أو تعديل مهمة
//   const addTask = () => {
//     if (!task) return;

//     if (editIndex !== null) {
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null);
//     } else {
//       setTasks([...tasks, task]);
//     }
//     setTask(""); // إعادة تعيين الحقل
//   };

//   // حذف مهمة
//   const deleteTask = (index) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   // تعديل مهمة
//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };













//   return (
//     <div className="container ">
//       {user ? (
//         <h2 className="mt-5 pt-5">
//           Hello : <span className="logintext">{user.name}</span>
//         </h2>
//       ) : (
//         <h2>Welcome</h2>
//       )}

//       {/* إدخال المهام */}
//       <div className="mt-4  ">
//         <input  type="text"  className="form-control"   placeholder="Enter a task"  value={task} onChange={(e) => setTask(e.target.value)} />
//         <button className="btn btn-primary mt-3" onClick={addTask}>  {editIndex !== null ? "Update Task" : "Add Task"} </button>
//       </div>
      
//       <ul className="list-group mt-4 ">
//         {tasks.map((t, index) => (
//           <li
            
//             key={index}   className="list-group-item d-flex  mt-2 justify-content-between align-items-center">
//               <span> <input type="checkbox" /> {t}</span>
              
//             <div>
           
//               <button
//                 className="btn btn-sm btn-warning me-2" onClick={() => editTask(index)}  ><i className="fas fa-edit float-right "></i></button>
//               <button className="btn btn-sm btn-danger" onClick={() => deleteTask(index)} ><i class="fas fa-trash-alt float-right px-3 del"></i> </button>
//             </div>
//           </li>
//         ))}
//       </ul>

//     </div>
//   );
// }








































import React, { useEffect, useState } from "react";
import {jwtDecode} from "jwt-decode";

export default function Home() {
  const [tasks, setTasks] = useState([]); // قائمة المهام
  const [task, setTask] = useState(""); // المهمة الجديدة
  const [editIndex, setEditIndex] = useState(null); // المؤشر لتعديل المهمة
  const [user, setUser] = useState(null); // بيانات المستخدم الحالية

  // استرجاع بيانات المستخدم من الـ token
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      const decoded = jwtDecode(token); // فك تشفير الـ token
      setUser(decoded); // حفظ بيانات المستخدم في الحالة
      const savedTasks = localStorage.getItem(`tasks_${decoded.id}`);
      setTasks(savedTasks ? JSON.parse(savedTasks) : []); // تحميل المهام الخاصة بالمستخدم
    }
  }, []);

  // تحديث بيانات المهام عند تغيّرها
  useEffect(() => {
    if (user) {
      localStorage.setItem(`tasks_${user.id}`, JSON.stringify(tasks));
    }
  }, [tasks, user]);

  // إضافة أو تعديل مهمة
  const addTask = () => {
    if (!task) return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks.splice(editIndex, 1, task); // تعديل المهمة باستخدام splice
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      const updatedTasks = [...tasks];
      updatedTasks.push(task); // إضافة مهمة جديدة باستخدام push
      setTasks(updatedTasks);
    }
    setTask(""); // إعادة تعيين الحقل
  };

  // حذف مهمة
  const deleteTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1); // حذف المهمة باستخدام splice
    setTasks(updatedTasks);
  };

  // تعديل مهمة
  const editTask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      {user ? (
        <h2 className="mt-5 pt-5">
          Hello : <span className="logintext">{user.name}</span>
        </h2>
      ) : (
        <h2>Welcome</h2>
      )}

      {/* إدخال المهام */}
      <div className="mt-4">
        <input
          type="text"  className="form-control"  placeholder="Enter a task" value={task}  onChange={(e) => setTask(e.target.value)} />

        <button className="btn btn-primary mt-3" onClick={addTask}>  {editIndex !== null ? "Update Task" : "Add Task"} </button>
        
      </div>

      <ul className="list-group mt-4">
        {tasks.map((t, index) => (
          <li
             key={index}
             className="list-group-item d-flex mt-2 justify-content-between align-items-center">
            <span>  <input type="checkbox" /> {t} </span>

            <div>
              <button  className="btn btn-sm btn-warning me-2"  onClick={() => editTask(index)} >

                <i className="fas fa-edit float-right"></i>

              </button>
              <button className="btn btn-sm btn-danger"   onClick={() => deleteTask(index)} >

                <i className="fas fa-trash-alt float-right px-3 del"></i>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}










// //////////////////////////////////////



































// import React, { useEffect, useState } from "react";
// import {jwtDecode} from "jwt-decode";

// export default function Home() {
//   const [state, setState] = useState({
//     tasks: [],
//     task: "",
//     editIndex: null,
//     user: null,
//   });

//   // استرجاع بيانات المستخدم والمهام
//   useEffect(() => {
//     const token = localStorage.getItem("userToken");
//     if (token) {
//       const decoded = jwtDecode(token);
//       const savedTasks = JSON.parse(localStorage.getItem(`tasks_${decoded.id}`)) || [];
//       setState((prev) => ({ ...prev, user: decoded, tasks: savedTasks }));
//     }
//   }, []);

//   // تحديث المهام في التخزين المحلي عند تغيير المهام أو المستخدم
//   useEffect(() => {
//     if (state.user) {
//       localStorage.setItem(`tasks_${state.user.id}`, JSON.stringify(state.tasks));
//     }
//   }, [state.tasks, state.user]);

//   // إضافة أو تعديل مهمة
//   const addOrEditTask = () => {
//     if (!state.task) return;

//     const updatedTasks = [...state.tasks];
//     if (state.editIndex !== null) {
//       updatedTasks.splice(state.editIndex, 1, state.task); // تعديل المهمة
//     } else {
//       updatedTasks.push(state.task); // إضافة مهمة جديدة
//     }

//     setState((prev) => ({ ...prev, tasks: updatedTasks, task: "", editIndex: null }));
//   };

//   // حذف مهمة
//   const deleteTask = (index) =>
//     setState((prev) => ({
//       ...prev,
//       tasks: prev.tasks.filter((_, i) => i !== index),
//     }));

//   // تعديل مهمة
//   const editTask = (index) =>
//     setState((prev) => ({
//       ...prev,
//       task: prev.tasks[index],
//       editIndex: index,
//     }));

//   return (
//     <div className="container">
//       {/* <h2 className="mt-5 pt-5">
//         {state.user ? `Hello: ${state.user.name}` : "Welcome"}
//       </h2> */}



// <h2 className="mt-5 pt-5">
//   {state.user?.name ? (
//     <>
//       Hello: <span className="logintext">{state.user.name}</span>
//     </>
//   ) : (
//     "Welcome"
//   )}
// </h2>


  
//       {/* إدخال المهام */}
//       <div className="mt-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter a task"
//           value={state.task}
//           onChange={(e) => setState((prev) => ({ ...prev, task: e.target.value }))}
//         />
//         <button className="btn btn-primary mt-3" onClick={addOrEditTask}>
//           {state.editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       {/* قائمة المهام */}
//       <ul className="list-group mt-4">
//         {state.tasks.map((t, index) => (
//           <li
//             key={index}
//             className="list-group-item d-flex mt-2 justify-content-between align-items-center"
//           >
//             <span>
//               <input type="checkbox" /> {t}
//             </span>
//             <div>
//               <button
//                 className="btn btn-sm btn-warning me-2"
//                 onClick={() => editTask(index)}
//               >
//                 <i className="fas fa-edit"></i>
//               </button>
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => deleteTask(index)}
//               >
//                 <i className="fas fa-trash-alt"></i>
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }































































// import React, { useEffect, useState } from "react";
// import {jwtDecode} from "jwt-decode";

// export default function Home() {
//   const [tasks, setTasks] = useState([]);
//   const [task, setTask] = useState("");
//   const [editIndex, setEditIndex] = useState(null);
//   const [user, setUser] = useState(null);

//   // استرجاع بيانات المستخدم والمهام
//   useEffect(() => {
//     const token = localStorage.getItem("userToken");
//     if (token) {
//       const decoded = jwtDecode(token);
//       setUser(decoded);
//       setTasks(JSON.parse(localStorage.getItem(`tasks_${decoded.id}`)) || []);
//     }
//   }, []);

//   // تحديث المهام في التخزين المحلي
//   useEffect(() => {
//     if (user) {
//       localStorage.setItem(`tasks_${user.id}`, JSON.stringify(tasks));
//     }
//   }, [tasks, user]);

//   // إضافة أو تعديل مهمة
//   const addOrEditTask = () => {
//     if (!task) return;
//     const updatedTasks = [...tasks];
//     editIndex !== null
//       ? updatedTasks.splice(editIndex, 1, task) // تعديل المهمة
//       : updatedTasks.push(task); // إضافة مهمة جديدة
//     setTasks(updatedTasks);
//     setTask("");
//     setEditIndex(null);
//   };

//   // حذف مهمة
//   const deleteTask = (index) =>
//     setTasks((prev) => prev.filter((_, i) => i !== index));

//   // تعديل مهمة
//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="container">
//      {user ? (
//         <h2 className="mt-5 pt-5">
//           Hello : <span className="logintext">{user.name}</span>
//         </h2>
//       ) : (
//         <h2>Welcome</h2>
//       )}
//       {/* إدخال المهام */}
//       <div className="mt-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter a task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button className="btn btn-primary mt-3" onClick={addOrEditTask}>
//           {editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       {/* قائمة المهام */}
//       <ul className="list-group mt-4">
//         {tasks.map((t, index) => (
//           <li
//             key={index}
//             className="list-group-item d-flex mt-2 justify-content-between align-items-center"
//           >
//             <span>
//               <input type="checkbox" /> {t}
//             </span>
//             <div>
//               <button
//                 className="btn btn-sm btn-warning me-2"
//                 onClick={() => editTask(index)}
//               >
//                 <i className="fas fa-edit"></i>
//               </button>
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => deleteTask(index)}
//               >
//                 <i className="fas fa-trash-alt"></i>
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }































































































{// import React, { useEffect, useState } from "react";
// //import axios from "axios";


// export default function Home({ loginuser }) {

// //let [notes, setnotes] = useState([]);

// // let token =localStorage.getItem('token')
// // if (token) {
// //   var decode =jwt_decode(token)
  
// // }

// //let baseurl='https://ecommerce.routemisr.com/api/v1/auth/'

// // async function getnot() {

// // let data =await axios.get(baseurl+'getUserNotes')
// // console.log(data)

  
// // }

// // async function getnot() {
  
// //     let data = await axios.get(baseurl + 'getUserNotes', {
// //       headers: {
// //         token,
// //         userID:decode._id
// //         //Authorization: Bearer ${loginuser.token}, // تأكد من صحة الـ token
// //       },
// //     });
// //     console.log(data.Notes);
// //     setnotes(data.Notes)
// //   } 



// // useEffect(() => {
// //   getnot()

// // }, []);

//   return (


//     <div className="container">
   
//       {loginuser.name ? (
//         <h2 className=" mt-5 pt-5 "> Hello : <span className="logintext">{loginuser.name}</span> </h2>
//       ) : (
//         <h2></h2>
//       )}


//     </div>
//   );
// }   














// import React, { useEffect, useState } from "react";

// export default function Home({ loginuser }) {
//   const [tasks, setTasks] = useState(() => {
//     // استرجاع المهام المخزنة عند تحميل الصفحة لأول مرة
//     const savedTasks = localStorage.getItem("tasks");
//     return savedTasks ? JSON.parse(savedTasks) : []; // إذا لم تكن هناك بيانات، ابدأ بقائمة فارغة
//   });
//   const [task, setTask] = useState("");  // لتخزين المهمة الجديدة
//   const [editIndex, setEditIndex] = useState(null); // لتحديد المهمة التي يتم تعديلها حاليًا

//   // تحديث المهام في LocalStorage عند كل تغيير
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks)); // تحويل القائمة إلى نص وتخزينها
//   }, [tasks]);

//   // إضافة مهمة جديدة
//   const addTask = () => {
//     if (!task) return; // تأكد من عدم إضافة مهمة فارغة

//     if (editIndex !== null) {
//       // تعديل المهمة الموجودة
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null); // إعادة الضبط
//     } else {
//       // إضافة مهمة جديدة
//       setTasks([...tasks, task]);
//     }

//     setTask(""); // إعادة تعيين الحقل
//   };

//   // حذف مهمة
//   const deleteTask = (index) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   // تحديد المهمة للتعديل
//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="container">
//       {loginuser?.name ? (
//         <h2 className="mt-5 pt-5">
//           Hello : <span className="logintext">{loginuser.name}</span>
//         </h2>
//       ) : (
//         <h2></h2>
//       )}

//       {/* إدخال المهام */}
//       <div className="mt-4">
//         <input
//           type="text" className="form-control" placeholder="Enter a task"  value={task} onChange={(e) => setTask(e.target.value)}
//         />
//         <button className="btn btn-primary mt-2" onClick={addTask}>
//           {editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       {/* عرض قائمة المهام */}
//       <ul className="list-group mt-4">
//         {tasks.map((t, index) => (
//           <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
//             <span>{t}</span>
//             <div>
//               <button className="btn btn-sm btn-warning me-2" onClick={() => editTask(index)}> Edit </button>
//               <button className="btn btn-sm btn-danger" onClick={() => deleteTask(index)}>  Delete </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }







//2/////////////////////////////////////////////


// import React, { useEffect, useState } from "react";

// export default function Home({ loginuser }) {
  
//   const [tasks, setTasks] = useState(() => {
//     //     // استرجاع المهام المخزنة عند تحميل الصفحة لأول مرة
//         const savedTasks = localStorage.getItem("tasks");
//          return savedTasks ? JSON.parse(savedTasks) : []; // إذا لم تكن هناك بيانات، ابدأ بقائمة فارغة
//        });
//   const [task, setTask] = useState(""); // المهمة الجديدة
//   const [editIndex, setEditIndex] = useState(null); // المهمة للتعديل

//   useEffect(() => {
//     // استرجاع المهام من localStorage للمستخدم الحالي
//     if (loginuser?.email) {
//       const savedTasks = localStorage.getItem(`tasks_${loginuser.email}`);
//       if (savedTasks) {
//         setTasks(JSON.parse(savedTasks)); // إذا كانت هناك بيانات، استرجعها
//       } else {
//         setTasks([]); // إذا لم تكن هناك بيانات، ابدأ بقائمة فارغة
//       }
//     }
//   }, [loginuser]);

//   // تحديث بيانات المهام في localStorage عند تغيّرها
//   useEffect(() => {
//     if (loginuser?.email) {
//       localStorage.setItem(`tasks_${loginuser.email}`, JSON.stringify(tasks));
//       // localStorage.setItem("tasks", JSON.stringify(tasks)); // تحويل القائمة إلى نص وتخزينها
//     }
//   }, [tasks, loginuser]);

//   useEffect(() => {
//         localStorage.setItem("tasks", JSON.stringify(tasks)); // تحويل القائمة إلى نص وتخزينها
//       }, [tasks]);

//   // إضافة مهمة جديدة
//   const addTask = () => {
//     if (!task) return;

//     if (editIndex !== null) {
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null);
//     } else {
//       setTasks([...tasks, task]);
//     }
//     setTask("");
//   };

//   // حذف مهمة
//   const deleteTask = (index) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   // تعديل مهمة
//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="container">
//       {loginuser?.name ? (
//         <h2 className="mt-5 pt-5">
//           Hello : <span className="logintext">{loginuser.name}</span>
//         </h2>
//       ) : (
//         <h2></h2>
//       )}

//       {/* إدخال المهام */}
//       <div className="mt-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter a task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button className="btn btn-primary mt-2" onClick={addTask}>
//           {editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       {/* عرض قائمة المهام */}
//       <ul className="list-group mt-4">
//         {tasks.map((t, index) => (
//           <li
//             key={index}
//             className="list-group-item d-flex justify-content-between align-items-center"
//           >
//             <span>{t}</span>
//             <div>
//               <button
//                 className="btn btn-sm btn-warning me-2"
//                 onClick={() => editTask(index)}
//               >
//                 Edit
//               </button>
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => deleteTask(index)}
//               >
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
























/////////////////////////////3












// import React, { useEffect, useState } from "react";

// export default function Home({ loginuser }) {
//   const [tasks, setTasks] = useState([]);
//   const [task, setTask] = useState("");  // المهمة الجديدة
//   const [editIndex, setEditIndex] = useState(null);  // لتحديد المهمة التي يتم تعديلها

//   // استرجاع المهام من localStorage عند دخول الصفحة
//   useEffect(() => {
//     if (loginuser?.email) {
//       // استخدام البريد الإلكتروني كمفتاح لتخزين المهام
//       const savedTasks = localStorage.getItem(`tasks_${loginuser.email}`);
//       if (savedTasks) {
//         setTasks(JSON.parse(savedTasks));  // استرجاع المهام إذا كانت موجودة
//       } else {
//         setTasks([]);  // إذا لم تكن هناك مهام، ابدأ بقائمة فارغة
//       }
//     }
//   }, [loginuser]);  // فقط إذا تغيرت بيانات المستخدم (loginuser)

//   // حفظ المهام في localStorage كلما تغيرت
//   useEffect(() => {
//     if (loginuser?.email) {
//       // تخزين المهام في localStorage مع البريد الإلكتروني كمفتاح
//       localStorage.setItem(`tasks_${loginuser.email}`, JSON.stringify(tasks));
//     }
//   }, [tasks, loginuser]);  // تخزين المهام عند تغييرها أو تحديث بيانات المستخدم

//   // إضافة أو تعديل مهمة
//   const addTask = () => {
//     if (!task) return;  // إذا كانت المهمة فارغة، لا تضفها

//     if (editIndex !== null) {
//       // تعديل المهمة الموجودة
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null);  // إعادة تعيين فهرس التعديل
//     } else {
//       // إضافة مهمة جديدة
//       setTasks([...tasks, task]);
//     }

//     setTask("");  // إعادة تعيين الحقل
//   };

//   // حذف مهمة
//   const deleteTask = (index) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   // تحديد مهمة للتعديل
//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="container">
//       {loginuser?.name ? (
//         <h2 className="mt-5 pt-5">
//           Hello : <span className="logintext">{loginuser.name}</span>
//         </h2>
//       ) : (
//         <h2></h2>
//       )}

//       {/* إدخال المهام */}
//       <div className="mt-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter a task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button className="btn btn-primary mt-2" onClick={addTask}>
//           {editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       {/* عرض قائمة المهام */}
//       <ul className="list-group mt-4">
//         {tasks.map((t, index) => (
//           <li
//             key={index}
//             className="list-group-item d-flex justify-content-between align-items-center"
//           >
//             <span>{t}</span>
//             <div>
//               <button
//                 className="btn btn-sm btn-warning me-2"
//                 onClick={() => editTask(index)}
//               >
//                 Edit
//               </button>
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => deleteTask(index)}
//               >
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }



























//////////////////////////////////////////////////////no



// import React, { useEffect, useState } from "react";

// export default function Home({ loginuser }) {
//   const [tasks, setTasks] = useState(() => {
//          //     // استرجاع المهام المخزنة عند تحميل الصفحة لأول مرة
//             const savedTasks = localStorage.getItem("tasks");
//              return savedTasks ? JSON.parse(savedTasks) : []; // إذا لم تكن هناك بيانات، ابدأ بقائمة فارغة
//            });
//   const [task, setTask] = useState(""); // المهمة الجديدة
//   const [editIndex, setEditIndex] = useState(null); // المهمة التي يتم تعديلها

//   // استرجاع المهام المخزنة عند تغيير المستخدم
//   useEffect(() => {
//     if (loginuser?.email) {
//       // جلب المهام الخاصة بالمستخدم من localStorage
//       const userTasks = localStorage.getItem(`tasks_${loginuser.email}`);
//       if (userTasks) {
//         setTasks(JSON.parse(userTasks)); // إذا كانت المهام موجودة، قم بتحميلها
//       } else {
//         setTasks([]); // إذا لم تكن هناك بيانات، ابدأ بقائمة فارغة
//       }
//     }
//   }, [loginuser]);

//   // حفظ المهام في localStorage عند كل تحديث لقائمة المهام
//   useEffect(() => {
//     if (loginuser?.email) {
//       localStorage.setItem(`tasks_${loginuser.email}`, JSON.stringify(tasks));
//     }
//   }, [tasks, loginuser]);


//   useEffect(() => {
//             localStorage.setItem("tasks", JSON.stringify(tasks)); // تحويل القائمة إلى نص وتخزينها
//           }, [tasks]);

//   // إضافة أو تعديل مهمة
//   const addTask = () => {
//     if (!task.trim()) return; // منع إضافة مهمة فارغة

//     if (editIndex !== null) {
//       // تعديل مهمة موجودة
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null); // إعادة تعيين فهرس التعديل
//     } else {
//       // إضافة مهمة جديدة
//       setTasks([...tasks, task]);
//     }
//     setTask(""); // إعادة تعيين حقل الإدخال
//   };

//   // حذف مهمة
//   const deleteTask = (index) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   // تعديل مهمة
//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="container">
//       {loginuser?.name ? (
//         <h2 className="mt-5 pt-5">
//           Hello : <span className="logintext">{loginuser.name}</span>
//         </h2>
//       ) : (
//         <h2>Please log in to see your tasks</h2>
//       )}

//       {/* إدخال المهام */}
//       <div className="mt-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter a task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button className="btn btn-primary mt-2" onClick={addTask}>
//           {editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       {/* عرض قائمة المهام */}
//       <ul className="list-group mt-4">
//         {tasks.map((t, index) => (
//           <li
//             key={index}
//             className="list-group-item d-flex justify-content-between align-items-center"
//           >
//             <span>{t}</span>
//             <div>
//               <button
//                 className="btn btn-sm btn-warning me-2"
//                 onClick={() => editTask(index)}
//               >
//                 Edit
//               </button>
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => deleteTask(index)}
//               >
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }




























// import React, { useEffect, useState } from "react";

// export default function Home() {
//   const [tasks, setTasks] = useState([]);
//   const [task, setTask] = useState("");
//   const [editIndex, setEditIndex] = useState(null);

//   // استرجاع البريد الإلكتروني للمستخدم من localStorage
//   const email = JSON.parse(localStorage.getItem("userData"))?.email;

//   // تحميل المهام الخاصة بالمستخدم
//   useEffect(() => {
//     if (email) {
//       const userTasks = localStorage.getItem(`tasks_${email}`);
//       setTasks(userTasks ? JSON.parse(userTasks) : []);
//     }
//   }, [email]);

//   // تحديث المهام في localStorage
//   useEffect(() => {
//     if (email) {
//       localStorage.setItem(`tasks_${email}`, JSON.stringify(tasks));
//     }
//   }, [tasks, email]);

//   const addTask = () => {
//     if (!task.trim()) return;

//     if (editIndex !== null) {
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null);
//     } else {
//       setTasks([...tasks, task]);
//     }
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     const updatedTasks = tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   };

//   const editTask = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="container">
//       <h2 className="mt-5 pt-5">Hello, {email}</h2>
//       <div className="mt-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter a task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button className="btn btn-primary mt-2" onClick={addTask}>
//           {editIndex !== null ? "Update Task" : "Add Task"}
//         </button>
//       </div>

//       <ul className="list-group mt-4">
//         {tasks.map((t, index) => (
//           <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
//             <span>{t}</span>
//             <div>
//               <button className="btn btn-sm btn-warning me-2" onClick={() => editTask(index)}>
//                 Edit
//               </button>
//               <button className="btn btn-sm btn-danger" onClick={() => deleteTask(index)}>
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }




}