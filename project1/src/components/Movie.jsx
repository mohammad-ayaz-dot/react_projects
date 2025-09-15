import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import axios from "../utils/axios"
import InfiniteScroll from "react-infinite-scroll-component";
import Topbar from "./partials/Topbar";
import Dropdown from "./partials/Dropdown";
import Cards  from "./partials/Cards";
export default function Movie(){
    document.title = "MOVIE APP | Movie"

    const navigate = useNavigate()
    const [category , setCategory] = useState("now_playing");
    const [movie, setmovie]  = useState([])
    const [page,setPage] = useState(1)
    const [hasMore,setHasMore] = useState(true)

         const Getmovie = async()=>{
       try{
         const {data} = await axios.get(`/movie/${category}?page=${page}`)
            //  console.log(data)
        if(page<1000 && data.results.length>0){
             setmovie(prev => [...prev,...data.results])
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
        if(movie.length ===0){
            Getmovie();
        }
        else{
            setPage(1);
            setmovie([])
            Getmovie()
        }
    }

    useEffect(()=>{
       refreshHandler()
    },[category])
 
    return movie.length>0?(
            <div className=" w-screen h-screen">
            <div className=" pl-[2%] w-full flex items-center justify-between">
                <h1 className=" w-[20%] text-2xl text-zinc-400 font-semibold">
                    <i onClick={()=> navigate(-1)} className="hover:text-[#6556CD] ri-arrow-left-line">
                    </i>{" "}
                    Movie <small className="text-sm">{` (${category})`}</small>
                    </h1>

              <div className="flex items-center w-[70%]">
                    <Topbar/>

                    <Dropdown title={"Category"} options={["popular","top_rated","upcoming","now_playing"]} onChangeCategory={(e)=>{setCategory(e.target.value)}}/>

              </div>
           </div>
            
            
                <InfiniteScroll
                dataLength={movie.length}
                next={Getmovie}
                hasMore={hasMore}
                loader={<h1>Loading</h1>}
                >
                    <Cards data={movie} title={"movie"}/>
                </InfiniteScroll>
            

      </div>
    ) : <Loading/>
}