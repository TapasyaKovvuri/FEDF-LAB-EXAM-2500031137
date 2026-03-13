import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Demo4() {

    const [data,setData] = useState([])
    const [error,setError] = useState("")
    const displayData = async () => {
      try
      {
        const responce = await axios.get("https://dummy-json.mock.beeceptor.com/posts")
        setData(responce.data)
      }     
      catch (err) 
        {
           setError(err.message) 
        }
    } 
        
    useEffect(() => {
        displayData()
    },[]);

  return (
    <div>
        <h2><u>API List:</u></h2>   
        {
            error ?<b>{error}</b> : 
            data.length==0 ?
            <b>Loading...</b> :
            <table border={1.5}>
                <tr>
                    <th>user Id</th>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Body</th>
                    <th>Link</th>
                    <th>Comment Count</th>
                </tr>
                    {
                        data.map((product,index) =>(
                            <tr key={index}>
                                <td>{product.userId}</td>
                                <td>{product.id}</td>
                                <td>{product.title}</td>
                                <td>{product.body}</td>
                                <td>{product.link}</td>
                                <td>{product.comment_count}</td>
                            </tr>
                        ))
                    }
            </table>
        }
        <hr/>
    </div>
  )
}