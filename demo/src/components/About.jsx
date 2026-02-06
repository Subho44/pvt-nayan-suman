import React from 'react'

const About = () => {
    const std = [
        {id:1, name:"virat",location:"delhi"},
         {id:2, name:"raj",location:"delhi"},
          {id:3, name:"eshan",location:"delhi"},
    ];
  return <>
  <div className='container-fluid mt-5'>
  <table class="table ">
  <caption>List of users</caption>
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Name</th>
      <th scope="col">Location</th>
    </tr>
  </thead>
  {
    std.map(p=>(
     <tbody>
    <tr>
      <th scope="row">{p.id}</th>
      <td>{p.name}</td>
      <td>{p.location}</td>
      
    </tr>
    
  </tbody>
    ))
  
}
</table>
  </div>
  </>
}

export default About