import axios from 'axios'
import React, {useState, useEffect} from 'react'
import { useNavigate,useParams,Link } from 'react-router-dom'
import { toast } from 'react-toastify'


const initialState = {
  name: "",
  email: "",
  contact: ""
}


function AddContact() {
  const [ state, setState ] = useState(initialState)

  const { name,email,contact } = state

 const navigate = useNavigate()


 const {id} = useParams()

 useEffect(() => {
      axios.get(`http://localhost:5001/api/get/${id}`)
      .then((res) => {
         setState({...res.data[0]})
      })
 }, [id])


  const handleSubmit = (e) => {
    e.preventDefault()
    if(!name || !email || !contact ) {
      toast.error("please provide value into each field")
    }else {
       if(!id) {
           
        axios.post("http://localhost:5001/api/post", {
          name,email,contact
        }).then(() => {
          setState({name: "", email: "", contact: ""})
        }).catch((err) => {
          toast.error(err.response.data)
          alert("added succesfull")
  
        })
       } else{
            
        axios.put(`http://localhost:5001/api/update/${id}`, {
          name,email,contact
        }).then(() => {
          setState({name: "", email: "", contact: ""})
        }).catch((err) => {
          toast.error(err.response.data)
          alert("updated succesfull")
  
        })

       }

      
      setTimeout(() => {
         navigate("/")
      }, 500)
    }
  } 



   const handleInputChange = (e) => {
            const { name, value } =  e.target
            setState({ ...state, [name]: value })
   }

 
 

   return (
    <div className="d-flex vh-100 justify-content-center align-items-center">
    <div className="w-50 bg-white rounded p-3">

    <form action="" onSubmit={handleSubmit}>
        <h2>Add Students</h2>
        <div className="mb-2">
          <label htmlFor="">Name</label>
          <input type="text" id="name"  name="name" placeholder="Enter Name" className="form-control"
          required
          value={name || ""}
          onChange={handleInputChange}
          />
        </div>
        <div className="mb-2">
          <label htmlFor="">Email</label>
          <input type="email" id="email"  name="email" placeholder="Enter Email" className="form-control"
          required
          value={email || ""}
          onChange={handleInputChange}
          />
        </div>
        <div className="mb-2">
          <label htmlFor="">Contact</label>
          <input type="number" id="contact"  name="contact" placeholder="Enter Contact" className="form-control"
          required
          value={contact || ""}
          onChange={handleInputChange}
          />
        </div>
        <input  className='btn btn-success btn-lg mb-2'  type='submit' value={id ? "Update": "save"} /><br />
        <Link to = "/">
            <input className='btn btn-primary btn-lg ' type='button' value='Go back'/>
        </Link>
       {/*  <button className="btn btn-success">Submit</button> */}
    </form>
      </div>
    </div>
  )
}

export default AddContact