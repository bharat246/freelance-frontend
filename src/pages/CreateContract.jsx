import {useState} from "react";
import axios from "axios";
import toast from "react-hot-toast";

function CreateContract(){

const[data,setData]=useState({

client:"",
freelancer:"",
jobTitle:"",
budget:"",
deadline:""

});

const [milestone, setMilestone] = useState({
  title: "",
  amount: "",
});

const submit=async(e)=>{

e.preventDefault();

try{
    
await axios.post(
  "http://localhost:5000/api/contracts",
  {
    ...data,
    milestones: [milestone],
  },
  {
    headers: {
      authorization: localStorage.getItem("token"),
    },
  }
);

toast.success("Contract Created");

}
catch{

toast.error("Failed");

}

};

return(

<div className="min-h-screen flex justify-center items-center bg-gray-100">

<form
onSubmit={submit}
className="bg-white p-8 rounded shadow w-96"
>

<h1 className="text-2xl font-bold mb-5">

Create Contract

</h1>

<input
placeholder="Client ID"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,client:e.target.value})}
/>

<input
placeholder="Freelancer ID"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,freelancer:e.target.value})}
/>

<input
placeholder="Job Title"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,jobTitle:e.target.value})}
/>

<input
placeholder="Budget"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,budget:e.target.value})}
/>

<input
type="date"
className="border p-3 w-full mb-4"
onChange={(e)=>setData({...data,deadline:e.target.value})}
/>

<input
  placeholder="Milestone Title"
  className="border p-3 w-full mb-3"
  onChange={(e) =>
    setMilestone({
      ...milestone,
      title: e.target.value,
    })
  }
/>

<input
  type="number"
  placeholder="Milestone Amount"
  className="border p-3 w-full mb-3"
  onChange={(e) =>
    setMilestone({
      ...milestone,
      amount: e.target.value,
    })
  }
/>

<button
className="bg-green-600 text-white w-full p-3 rounded"
>

Create Contract

</button>

</form>

</div>

);

}

export default CreateContract;