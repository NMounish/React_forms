import { useState } from "react";
import "./App.css"
let App=()=>{
  let [arr,setArr]=useState([])
  let [data,setData]=useState({
    "name":"",
    "age":"",
    "email":"",
    "gender":"",
    "state":"",
    "rt":"0",
    "lang":[]
  })

  let fun=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }
  let fun1=(e)=>{
    if(e.target.checked){
      data.lang.push(e.target.value)
    }
    else{
      data.lang.splice(data.lang.indexOf(data.lang.value),1)
    }
    setData({...data})
  }
  let add=()=>{
    setArr([...arr,data])
    setData({
      "name":"",
    "age":"",
    "addres":"",
    "email":"",
    "gender":"",
    "state":"",
    "rt":"",
    "lang":[]
    })
  }
  return(
    <div className="con">
      <div className="card">
        <label>Name:</label>
        <input type="text" placeholder="Enter the name" name="name"  onChange={fun} value={data.name}/><br/>
        <label>Age:</label>
        <input type="text" placeholder="Enter the Age" name="age"  onChange={fun} value={data.age}/><br/>
        <label>Address:</label>
        <textarea rows={7} cols={30} name="addres" onChange={fun} value={data.addres}></textarea><br/>
        <label>Email:</label>
        <input type="email" placeholder="Enter the Email" name="email"  onChange={fun} value={data.email}/><br/>
        <label>Gender:</label>
        <input type="radio" name="gender" value="male" onChange={fun} checked={data.gender=="male"}/>Male
        <input type="radio" name="gender" value="female" onChange={fun} checked={data.gender=="female"}/>Female<br/>
        <label>State:</label>
        <select name="state" value={data.state} onChange={fun}>
          <option value="" disabled>--select--</option>
          <option value="tn">TamilNadu</option>
          <option value="py">Pondicherry</option>
          <option value="tg">Telagana</option>
        </select><br/>
        <label>Rating</label>
        <input type="range" name="rt"  onChange={fun} value={data.rt} min={1} max={10}/><span>{data.rt}</span>
        <div>
          <label>Skills:</label>
          <input type="checkbox" value="python" onChange={fun1} checked={data.lang.includes("python")}/>Python
          <input type="checkbox" value="java" onChange={fun1} checked={data.lang.includes("java")}/>Java
          <input type="checkbox" value="c" onChange={fun1} checked={data.lang.includes("c")}/>C
        </div>
      <button onClick={add}>Add</button>
      </div>
      {
        arr.length>0&&<table border={2}>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Address</th>
            <th>Email</th>
            <th>Gender</th>
            <th>State</th>
            <th>Rating</th>
            <th>Skils</th>
          </tr>
          {
            arr.map((obj)=>{
              return(<tr>
                <td>{obj.name}</td>
                <td>{obj.age}</td>
                <td>{obj.addres}</td>
                <td>{obj.email}</td>
                <td>{obj.gender}</td>
                <td>{obj.state}</td>
                <td>{obj.rt}</td>
                <td>{obj.lang.toString()}</td>
              </tr>)
            })
          }
        </table>
      }
    </div>
    
  )
}
export default App;