
import axios from "../../utils/axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import noImage from "/noImage.jpg"
export default function Topbar(){

  
    const [query,setQuery] = useState("")
    const [searches,setSearches] = useState(null)

      const GetSearches = async()=>{
       try{
         const data = await axios.get(`/search/multi?query=${query}`)
            setSearches(data?.data?.results)
       }
       catch(e){
        console.log("Error: ",e)
       }
    }

    useEffect(()=>{
        GetSearches()
    },[query])

    return(
        <div className="w-[80%] h-[10vh] relative flex items-center mx-auto">
            <i className="text-3xl text-zinc-400 ri-search-line"></i>
            
            <input 
            onChange={(e)=>setQuery(e.target.value)}
            value={query}
            className="w-[60%] mx-6 p-5 text-zinc-200 text-xl rounded-2xl outline-none border-none" type="text" placeholder="search anythig" />
            
           {query.length>0 && (
             <i 
             onClick={()=>setQuery("")}
             className="absolute right-[20%] text-3xl text-zinc-400 ri-close-fill"></i>
           )}
            {query?(
            <div className=" z-1 absolute w-[60%] max-h-[50vh] bg-zinc-200 top-[100%] left-[5%] overflow-auto">
                {searches.map((ele)=> (  
              
              <Link to={`/${ele.media_type}/details/${ele.id}`} key={ele.id} className="hover:text-black hover:bg-zinc-300 duration-300 flex text-zinc-600 font-semibold p-8 w-[100%] justify-start items-center border-b-2 border-zinc-100">
                   <img
                   className=" w-[15vh] h-[15vh] object-cover rounded mr-5 shadow-2xl "
                    src={ele.backdrop_path 
                        || ele.profile_path ?`https://image.tmdb.org/t/p/original/${ele.backdrop_path || ele.profile_path}`:noImage
                    } 
                    alt="Movie Poster" />
                  
                   <span>{
                      ele.title ||
                      ele.original_name ||
                      ele.original_title
                    }
                    </span>

                </Link>
                ))}

            </div>):""}
        </div>
    )
}