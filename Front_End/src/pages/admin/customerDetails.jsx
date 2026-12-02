import {useState,useEffect} from "react";
import API from "../../components/api";

function AdminCustomerDetails() {
        const[userdata,setUserdata]=useState([])
        useEffect(()=>{
            const getdata=async()=>{
                try{
                    const token=localStorage.getItem("token")
                    console.log("Stored Token:", token);
                    const response=await API.get("/api/customers/getcustomers",{
                        headers:{
                            Authorization:`Bearer ${token}`
                        }
                    })
                    if(response.data.success===true){
                        setUserdata(response.data.data)
                    }else{
                        console.log(response.data.message)
                    }
                }catch(error){
                    console.log(error.response.data)
                }
            }
            getdata()
        },[])
    
    return ( 
        <>
        <h1>Admin customer details</h1>
        <table>
                <thead>
                    <tr>
                        <th>S.No </th>
                        <th>User </th>
                        <th>Name </th>
                        <th>Email </th>
                        <th>Phone </th>
                        <th>Address </th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
     );
}

export default AdminCustomerDetails;