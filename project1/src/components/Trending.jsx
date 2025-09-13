import {useNavigate } from "react-router-dom"
import Topbar from "./partials/Topbar"
import Dropdown from "./partials/Dropdown"
import { useEffect, useState } from "react"
import axios from "../utils/axios"

export default function Trending(){
    const navigate = useNavigate()
    const [category , setCategory] = useState("all");
    const [duration,setDuration]  = useState("day")
    const [trending, setTrending]  = useState(null)

         const GetTrending = async()=>{
       try{
         const {data} = await axios.get(`trending/${category}/${duration}`)
            //  console.log(data)
          setTrending(data.results)
            
       }
       catch(e){
        console.log("Error: ",e)
       }
    }

    useEffect(()=>{
        GetTrending();
    },[category,duration])
 
    return(
        <div className="px-[2%] w-screen h-screen">
            <div className=" w-full flex items-cente justify-between">
                <h1 className=" w-[20%] text-2xl text-zinc-400 font-semibold">
                    <i onClick={()=> navigate(-1)} className="hover:text-[#6556CD] ri-arrow-left-line">
                    </i>{" "}
                    Trending
                    </h1>

              <div className="flex items-center w-[70%]">
                    <Topbar/>

                    <Dropdown title={"Category"} options={["tv","movie","all"]} onChangeCategory={()=>{}}/>

                    <Dropdown title={"Duration"} options={["week","day"]} onChangeCategory={()=>{}}/>
              </div>
           </div>
            


      </div>
    )
}