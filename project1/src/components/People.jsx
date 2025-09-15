
import {useNavigate } from "react-router-dom"
import Topbar from "./partials/Topbar"
import Dropdown from "./partials/Dropdown"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import  Cards  from "./partials/Cards"
import InfiniteScroll from "react-infinite-scroll-component"
import Loading from "./Loading"

export default function People(){
    document.title = "Movie APP | People "
    const navigate = useNavigate()
    const [category , setCategory] = useState("popular");
    const [people, setPeople]  = useState([])
    const [page,setPage] = useState(1)
    const [hasMore,setHasMore] = useState(true)



         const GetPeople = async()=>{
       try{
         const {data} = await axios.get(`/person/${category}?page=${page}`)
            //  console.log(data)
        if(page<1000 && data.results.length>0){
             setPeople(prev => [...prev,...data.results])
             setPage((prev)=> prev+1)
        }else{
            setHasMore(false)
        }
            
       }
       catch(e){
        console.log("Error: ",e)
       }
    }

    const refreshHandler = ()=>{
        if(people.length ===0){
            GetPeople();
        }
        else{
            setPage(1);
            setPeople([])
            GetPeople()
        }
    }

    useEffect(()=>{
       refreshHandler()
    },[category])
 
    return people.length>0?(
            <div className=" w-screen h-screen">
            <div className=" px-[2%] w-full flex items-center justify-between">
                <h1 className=" w-[20%] text-2xl text-zinc-400 font-semibold">
                    <i onClick={()=> navigate(-1)} className="hover:text-[#6556CD] ri-arrow-left-line">
                    </i>{" "}
                    People <small className="text-sm">{` (${category})`}</small>
                    </h1>

              <div className="flex items-center w-[70%]">
                    <Topbar/>
              </div>
           </div>
            
            
                <InfiniteScroll
                dataLength={people.length}
                next={GetPeople} 
                hasMore={hasMore}
                loader={<h1>Loading</h1>}
                >
                    <Cards data={people} title={"person"}/>
                </InfiniteScroll>
            

      </div>
    ) : <Loading/>
}