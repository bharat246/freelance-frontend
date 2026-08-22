import {useState} from "react";
import axios from "axios";
import toast from "react-hot-toast";

function AddReview(){

const[data,setData]=useState({

freelancer:"",
client:"",
rating:5,
comment:""

});

const handleSubmit=async(e)=>{

e.preventDefault();

try{

await axios.post(
"http://localhost:5000/api/reviews",
data
);

toast.success("Review Added");

}

catch{

toast.error("Failed");

}

};

return(

<div className="min-h-screen flex justify-center items-center">

<form
onSubmit={handleSubmit}
className="bg-white shadow p-8 w-96 rounded"
>

<h1 className="text-2xl font-bold mb-5">

Add Review

</h1>

<input
placeholder="Freelancer Id"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,freelancer:e.target.value})}
/>

<input
placeholder="Client Id"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,client:e.target.value})}
/>

<input
type="number"
min="1"
max="5"
placeholder="Rating"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,rating:e.target.value})}
/>

<textarea
placeholder="Comment"
className="border p-3 w-full mb-3"
onChange={(e)=>setData({...data,comment:e.target.value})}
/>

<button
className="bg-blue-700 text-white p-3 w-full rounded"
>

Submit

</button>

</form>

</div>

);

}

export default AddReview;