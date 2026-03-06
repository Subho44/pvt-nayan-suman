import React,{useState} from 'react'
import Form from './Form';
import Datatable from './Datatable';


const Home = () => {
  const [users,setUsers] = useState([]);

  const addUser = (user)=>{
    setUsers([...users,user])
  }
  return <>
  <div className='container mt-5'>  
    
    <Form adduser={addUser}/>
    <Datatable users={users} />
  </div>
  

  
  
  </>
}

export default Home