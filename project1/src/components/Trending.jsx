import {useNavigate } from "react-router-dom"
import Topbar from "./partials/Topbar"
import Dropdown from "./partials/Dropdown"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import  Cards  from "./partials/Cards"
import InfiniteScroll from "react-infinite-scroll-component"
import Loading from "./Loading"

export default function Trending(){
    document.title = "MOVIE APP | Trending "
    const navigate = useNavigate()
    const [category , setCategory] = useState("all");
    const [duration, setDuration]  = useState("day")
    const [trending, setTrending]  = useState([])
    const [page,setPage] = useState(1)
    const [hasMore,setHasMore] = useState(true)



         const GetTrending = async()=>{
       try{
         const {data} = await axios.get(`trending/${category}/${duration}?page=${page}`)
            //  console.log(data)
        if(page<1000 && data.results.length>0){
             setTrending(prev => [...prev,...data.results])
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
        if(trending.length ===0){
            GetTrending();
        }
        else{
            setPage(1);
            setTrending([])
            GetTrending()
        }
    }

    useEffect(()=>{
       refreshHandler()
    },[category,duration])
 
    return trending.length>0?(
            <div className=" w-screen h-screen">
            <div className=" px-[2%] w-full flex items-center justify-between">
                <h1 className=" w-[20%] text-2xl text-zinc-400 font-semibold">
                    <i onClick={()=> navigate(-1)} className="hover:text-[#6556CD] ri-arrow-left-line">
                    </i>{" "}
                    Trending <small className="text-sm">{` (${category})`}</small>
                    </h1>

              <div className="flex items-center w-[70%]">
                    <Topbar/>

                    <Dropdown title={"Category"} options={["tv","movie","all"]} onChangeCategory={(e)=>{setCategory(e.target.value)}}/>

                    <Dropdown title={"Duration"} options={["week","day"]} onChangeCategory={(e)=>{setDuration(e.target.value)}}/>
              </div>
           </div>
            
            
                <InfiniteScroll
                dataLength={trending.length}
                next={GetTrending}
                hasMore={hasMore}
                loader={<h1>Loading</h1>}
                >
                    <Cards data={trending}/>
                </InfiniteScroll>
            

      </div>
    ) : <Loading/>
}