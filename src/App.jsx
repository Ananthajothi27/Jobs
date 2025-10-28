import {useState} from 'react';

function app()
{
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[file,setFile]=useState("");
  const[error,setError]=useState(null);

  const handleSubmit=()=>{
    //e.pritDefault();
    if(name.trim()==="" && email.trim()==="")
    {
      setError("Required");
    }
    else if(!email.includes("@"))
    {
      setError("Give Valid Formet");
    }
    else{
      setError("");
      alert("Form Submitted Sucessfully");
    }
  }
  return(
    <div>
      name:<input
      type="text"
      placeholder="Enter name"
      onChange={(e)=>setName(e.target.value)}
      /><br></br>
      Email:<input
        type='text'
        placeholder="Enter Email"
        onChange={(e)=>setEmail(e.target.value)}
        /><br></br>
        Resume:<input
        type='file'
        placeholder="choosefile"
        onChange={(e)=>setFile(e.target.value)}
        />
        Privacy:<input
        type='checkbox'
        placeholder="Checked"/><br></br>
    
        <button onClick={handleSubmit}>Submit</button>
        {error && <p>error:{error}</p>}
    </div>
  );
};
export default app;