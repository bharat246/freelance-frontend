import {useEffect,useState} from "react";
import axios from "axios";

function Services(){

 const [services,setServices] =
 useState([]);

 useEffect(()=>{

  axios
  .get("http://localhost:5000/api/services")
  .then((res)=>{
   setServices(res.data);
  });

 },[]);

 return(
  <div className="p-8">

   <h1 className="text-3xl font-bold mb-6">
    All Services
   </h1>

   {
    services.map((item)=>(
     <div
      key={item._id}
      className="border p-4 mb-3"
     >
      <h2>{item.title}</h2>
      <p>{item.description}</p>
      <p>₹ {item.price}</p>
     </div>
    ))
   }

  </div>
 );
}

export default Services;