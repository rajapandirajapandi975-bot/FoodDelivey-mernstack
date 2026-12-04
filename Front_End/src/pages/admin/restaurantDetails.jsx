import {useState,useEffect} from "react";
import API from "../../components/api";

function AdminRestaurantDetails() {
    const[userdata,setUserdata]=useState([])
            useEffect(()=>{
                const getdata=async()=>{
                    try{
                        const token = localStorage.getItem("adminToken");
                        const response=await API.get("/api/restaurants/getrestaurants",{
                            headers:{
                                Authorization: `Bearer ${token}`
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
        <h1>Admin Restaurant Details</h1>
            <table>
                <thead>
                    <tr>
                        <th>S.No </th>
                        <th>User </th>
                        <th>RestaurantName </th>
                        <th>OwnerName </th>
                        <th>Email </th>
                        <th>Address </th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.restaurantName}</td>
                            <td>{user.ownerName}</td>
                            <td>{user.email}</td>
                            <td>{user.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
     );
}

export default AdminRestaurantDetails;