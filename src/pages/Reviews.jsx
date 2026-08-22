import {useEffect,useState} from "react";
import axios from "axios";

function Reviews(){

const[reviews,setReviews]=useState([]);

useEffect(()=>{

axios
.get("http://localhost:5000/api/reviews")
.then((res)=>{

setReviews(res.data);

});

},[]);

return(

<div className="p-8">

<h1 className="text-3xl font-bold mb-6">

Reviews

</h1>

{

reviews.map((item)=>(

<div
key={item._id}
className="border rounded p-4 mb-4 bg-white shadow"
>

<h2 className="font-bold">

Client :

{item.client?.name}

</h2>

<p>

Rating :

⭐ {item.rating}

</p>

<p>

{item.comment}

</p>

</div>

))

}

</div>

);

}

export default Reviews;