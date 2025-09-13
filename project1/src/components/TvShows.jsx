
import {useNavigate } from "react-router-dom"
import Topbar from "./partials/Topbar"
import Dropdown from "./partials/Dropdown"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import  Cards  from "./partials/Cards"
import InfiniteScroll from "react-infinite-scroll-component"
import Loading from "./Loading"

export default function TvShows(){
    document.title = "tvShows APP | Tv Shows "
    const navigate = useNavigate()
    const [category , setCategory] = useState("airing_today");
    const [duration, setDuration]  = useState("day")
    const [tvShows, setTvShows]  = useState([])
    const [page,setPage] = useState(1)
    const [hasMore,setHasMore] = useState(true)



         const GetTvShows = async()=>{
       try{
         const {data} = await axios.get(`/tv/${category}?page=${page}`)
            //  console.log(data)
        if(page<1000 && data.results.length>0){
             setTvShows(prev => [...prev,...data.results])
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
        if(tvShows.length ===0){
            GetTvShows();
        }
        else{
            setPage(1);
            setTvShows([])
            GetTvShows()
        }
    }

    useEffect(()=>{
       refreshHandler()
    },[category,duration])
 
    return tvShows.length>0?(
            <div className=" w-screen h-screen">
            <div className=" px-[2%] w-full flex items-center justify-between">
                <h1 className=" w-[20%] text-2xl text-zinc-400 font-semibold">
                    <i onClick={()=> navigate(-1)} className="hover:text-[#6556CD] ri-arrow-left-line">
                    </i>{" "}
                    Tv Shows <small className="text-sm">{` (${category})`}</small>
                    </h1>

              <div className="flex items-center w-[70%]">
                    <Topbar/>

                    <Dropdown title={"Category"} options={["on_the_air","populat","top_rated","airing_today"]} onChangeCategory={(e)=>{setCategory(e.target.value)}}/>

              </div>
           </div>
            
            
                <InfiniteScroll
                dataLength={tvShows.length}
                next={GetTvShows} 
                hasMore={hasMore}
                loader={<h1>Loading</h1>}
                >
                    <Cards data={tvShows}/>
                </InfiniteScroll>
            

      </div>
    ) : <Loading/>
}