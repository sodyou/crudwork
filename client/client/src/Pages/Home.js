import React, { useEffect,useState } from "react";
import { Link } from "react-router-dom";
/* import "./Pages/Home.css" */
import { toast } from "react-toastify";
import axios from 'axios'

const Home = () => {
    const [ data, setData ] =useState([])

    const loadData = async () => {
        const response = await axios.get("http://localhost:5001/api/get")
        setData(response.data)
    }

     useEffect(() => {
         loadData()  
     }, [])

     const deleteContact =(id) => {
        if(window.confirm ("Are you sure that you want to delete that contact ?")){
            axios.delete(`http://localhost:5001/api/remove/ ${id}`)
            alert("deleted successful")
            setTimeout(() => {
                   loadData()
            }, 500)
        }
     }

    return ( 
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div  className="w-100 bg-white rounded p-1">
            <Link to="/AddContact" className="btn btn-success">Add +</Link>
            <table className="table">
                <thead>
                <tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Contact</th>
                    <th>Action</th>
              </tr>
                </thead>
                <tbody>
                    {data.map((item,index) => {
                       return(
                        <tr key={item.id}>
                              <th scope="row">{index+1}</th>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.contact}</td>
                            <td>
                            <Link to={`/update/${item.id}`} className="btn btn-primary me-1 ">Edit</Link>
                                <button className="btn btn-danger me-1" onClick={() => deleteContact(item.id)  }>Delete</button>
                                <Link to={`/View/${item.id}`} className="btn btn-primary ">View</Link>
                            </td>

                        </tr>
                       )
                    })}
                </tbody>
    
            </table>
            </div>
          
        </div>
     );
}
 
export default Home;