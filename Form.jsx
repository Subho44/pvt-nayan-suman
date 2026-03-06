import React,{useState} from 'react'

const Form = ({adduser}) => {
    const [name,setName] = useState("");
      const [email,setEmail] = useState("");

      const hs = (e)=> {
        e.preventDefault();
        const user = {
            name,
            email
        };
        adduser(user);
        setName("");
        setEmail("");
      };


  return <>
  <form  onSubmit={hs}>
  <div class="form-group row">
    <label for="inputEmail3" class="col-sm-2 col-form-label">Name</label>
    <div class="col-sm-10">
      <input type="text" class="form-control" value={name} onChange={(e)=>setName(e.target.value)} required/>
    </div>
  </div>
  <div class="form-group row">
    <label for="inputPassword3" class="col-sm-2 col-form-label">Email</label>
    <div class="col-sm-10">
        <input type="email" class="form-control" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
    </div>
  </div>
  
  <div class="form-group row">
    <div class="col-sm-10">
      <button class="btn btn-primary">Add Data</button>
    </div>
  </div>
</form>
  
  
  
  </>
}

export default Form