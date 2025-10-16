import React, { useState } from 'react'


function Call() {
    const [data,setData]=useState([]);
    const fetchApi=async()=>{
        const url='https://jsonplaceholder.typicode.com/albums';



    
    const option1={
        method:'GET'
    }
   
    try{
        const response=await fetch(url,option1);
        const data1= await response.json();
        setData(data1);
        

    }
    catch(err){
        console.log(err);
    }
    

    }


  return (
   <>
    <div>
        <h1>API</h1>
        <button onClick={fetchApi}>Fetch </button>
        <div>
            {data.map((item)=>(
                <li key={item.id }>
                    <div className='p-2 m-2'>
                        <p>{item.userId}</p>
                        <p>{item.title}</p>
                    </div>
                    
                </li>
            ))}
        </div>
    </div>
   </>
  )
}

export default Call;
