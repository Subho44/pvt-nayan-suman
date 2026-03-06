import React from 'react'

const Datatable = ({users}) => {
    
  return <>
  <div className='container-fluid mt-5'>
  <table class="table table-bordered">
  <caption>List of users</caption>
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
    </tr>
  </thead>
  {
    users.map((p,index)=>(
     <tbody>
    <tr key={index}>
     
      <td>{index+1}</td>
      <td>{p.name}</td>
      <td>{p.email}</td>
      
    </tr>
    
  </tbody>
    ))
  
}
</table>
  </div>
  </>
}

export default  Datatable;