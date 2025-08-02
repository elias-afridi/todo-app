"use client";
import Image from "next/image";
import ToDo from "./Components/ToDo";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
// import 'react-toastify/dist/ReactToastify.css'

export default function Home() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [todoData,setTodoData] = useState([]);

  const fetchTodos = async () =>{
    const response = await axios('/api');
    setTodoData(response.data.ToDos)
  }

  const deleteTodo = async (id)=>{
    const response = await axios.delete('/api',{
      params:{
        mongoId:id
      }
    })
    toast.success(response.data.msg);
    fetchTodos();
  }
  const completeTodo = async (id)=>{
    const response = await axios.put('/api',{},{
      params:{
        mongoId:id
      }
    })
    toast.success(response.data.msg);
    fetchTodos();
  }
  useEffect(()=>{
    fetchTodos();
  },[])

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((form) => ({ ...form, [name]: value }));
    console.log(formData);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      //api code
      const response = await axios.post('/api',formData);
      toast.success(response.data.msg);
      setFormData({
        title:"",
        description:""
      })
      fetchTodos();
    } catch (error) {
      toast.error('Error')
    }
  };
  return (
    // <>
    //   <ToastContainer theme="dark" />
    //   <form
    //     onSubmit={onSubmitHandler}
    //     className="flex flex-col items-start gap-2 w-[80%] max-w-[600px] mt-24 px-2 mx-auto"
    //   >
    //     <input
    //       value={formData.title}
    //       onChange={onChangeHandler}
    //       type="text"
    //       name="title"
    //       placeholder="Enter Title"
    //       className="px-3 py-2 border-2 w-full"
    //     />
    //     <textarea
    //       value={formData.description}
    //       onChange={onChangeHandler}
    //       name="description"
    //       placeholder="Enter Description"
    //       className="px-3 py-2 border-2 w-full"
    //     ></textarea>
    //     <button type="submit" className="bg-blue-800 px-7 py-2">
    //       Add ToDo
    //     </button>
    //   </form>

    //   <div className="relative overflow-x-auto mt-24 mx-auto">
    //     <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    //       <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
    //         <tr>
    //           <th scope="col" className="px-6 py-3">
    //             Id
    //           </th>
    //           <th scope="col" className="px-6 py-3">
    //             Title
    //           </th>
    //           <th scope="col" className="px-6 py-3">
    //             Description
    //           </th>
    //           <th scope="col" className="px-6 py-3">
    //             Status
    //           </th>
    //           <th scope="col" className="px-6 py-3">
    //             Action
    //           </th>
    //         </tr>
    //       </thead>
    //       <tbody>
    //         {todoData.map((item,index)=>{
    //           return <ToDo key={index} id={index} title={item.title} description={item.description} status={item.isCompleted} mongoId={item._id} deletetodo={deleteTodo} completetodo={completeTodo} />
    //         })}
    //       </tbody>
    //     </table>
    //   </div>
    // </>
<>
  <ToastContainer theme="dark" />

  {/* Form Section */}
  <form
    onSubmit={onSubmitHandler}
    className="bg-slate-50 dark:bg-slate-800 shadow-lg rounded-2xl p-5 w-[95%] sm:w-[90%] max-w-md mx-auto mt-12 flex flex-col gap-4"
  >
    <h2 className="text-xl sm:text-2xl font-bold text-indigo-700 dark:text-white text-center">
      Add a New Task
    </h2>

    <input
      value={formData.title}
      onChange={onChangeHandler}
      type="text"
      name="title"
      placeholder="Enter Title"
      className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base dark:bg-slate-700 dark:text-white"
    />
    <textarea
      value={formData.description}
      onChange={onChangeHandler}
      name="description"
      placeholder="Enter Description"
      className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base dark:bg-slate-700 dark:text-white"
      rows="4"
    ></textarea>

    <button
      type="submit"
      className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition duration-300 text-sm sm:text-base"
    >
      Add Task
    </button>
  </form>

  {/* Table Section */}
  <div className="overflow-x-auto mt-10 w-[95%] max-w-5xl mx-auto rounded-xl shadow-md bg-white dark:bg-slate-800">
    <table className="min-w-[600px] w-full text-sm sm:text-base text-left text-slate-600 dark:text-slate-300">
      <thead className="text-xs sm:text-sm text-white bg-indigo-700 dark:bg-slate-700">
        <tr>
          <th className="px-4 py-3">ID</th>
          <th className="px-4 py-3">Title</th>
          <th className="px-4 py-3">Description</th>
          <th className="px-4 py-3">Status</th>
          <th className="px-4 py-3">Action</th>
        </tr>
      </thead>
      <tbody>
        {todoData.length > 0 ? (
          todoData.map((item, index) => (
            <ToDo
              key={item._id}
              id={index + 1}
              title={item.title}
              description={item.description}
              status={item.isCompleted}
              mongoId={item._id}
              deletetodo={deleteTodo}
              completetodo={completeTodo}
            />
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center py-6 text-slate-500">
              No tasks added yet.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</>



  );
}
