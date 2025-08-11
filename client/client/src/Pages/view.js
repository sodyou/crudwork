import axios from 'axios'
import React, {useState, useEffect} from 'react'
import { useParams,Link } from 'react-router-dom'


function View() {
    const [user, setUser ] = useState({})

    const {id} = useParams()

   useEffect(() => {
    axios.get(`http://localhost:5001/api/get/${id}`)
      .then((res) => {
         setUser({...res.data[0]})
      })
      .catch((error) =>{
         console.log("error")
      });
      
   }, [id])
  
  return (
    <div className='card'>
        <div className='card-header'>
            <p>user detail</p>
        </div>
        <div className='container'> 
          <strong>ID</strong>
          <span>{id}</span>
          <br />
          <br />
          <strong>Name</strong>
          <span>{user.name}</span>
          <br />
          <br />
          <strong>Email</strong>
          <span>{user.email}</span>
          <br />
          <br />
          <strong>Contact</strong>
          <span>{user.contact}</span>
          <br />
          <br />
      <Link to="/"> 
      <div className='btn btn-success'>go  back</div>
      </Link>

      
        </div>
        </div>
  )
}

export default View