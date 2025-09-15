
import {useNavigate } from "react-router-dom"
import Topbar from "./partials/Topbar"
import Dropdown from "./partials/Dropdown"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import  Cards  from "./partials/Cards"
import InfiniteScroll from "react-infinite-scroll-component"
import Loading from "./Loading"

export default function Popular(){
    document.title = "MOVIE APP | Popular "
    const navigate = useNavigate()
    const [category , setCategory] = useState("tv");
    const [popular, setPopular]  = useState([])
    const [page,setPage] = useState(1)
    const [hasMore,setHasMore] = useState(true)

         const GetPopular = async()=>{
       try{
         const {data} = await axios.get(`${category}/popular?page=${page}`)
            //  console.log(data)
        if(page<1000 && data.results.length>0){
             setPopular(prev => [...prev,...data.results])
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
        if(popular.length ===0){
            GetPopular();
        }
        else{
            setPage(1);
            setPopular([])
            GetPopular()
        }
    }

    useEffect(()=>{
       refreshHandler()
    },[category])
 
    return popular.length>0?(
            <div className=" w-screen h-screen">
            <div className=" pl-[2%] w-full flex items-center justify-between">
                <h1 className=" w-[20%] text-2xl text-zinc-400 font-semibold">
                    <i onClick={()=> navigate(-1)} className="hover:text-[#6556CD] ri-arrow-left-line">
                    </i>{" "}
                    Popular <small className="text-sm">{` (${category})`}</small>
                    </h1>

              <div className="flex items-center w-[70%]">
                    <Topbar/>

                    <Dropdown title={"Category"} options={["tv","movie"]} onChangeCategory={(e)=>{setCategory(e.target.value)}}/>

              </div>
           </div>
            
            
                <InfiniteScroll
                dataLength={popular.length}
                next={GetPopular}
                hasMore={hasMore}
                loader={<h1>Loading</h1>}
                >
                    <Cards data={popular} />
                </InfiniteScroll>
            

      </div>
    ) : <Loading/>
}