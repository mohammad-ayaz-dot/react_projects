import { Link } from "react-router-dom"
import noImage from "/noImage.jpg"
 
export default function HorizontalCards({trendingData}){

    return(
            <div className="w-[100%] flex overflow-y-hidden p-2 ">
                {trendingData.length>0 ?trendingData.map((data)=>(
                   
                   <Link to={`/${data.media_type}/details/${data.id}`} key={data.id} className="min-w-[15%] h-[28vh] mr-3  bg-zinc-900">
                      
                        <img className="w-full h-[40%] object-center" 
                        src=
                        { data.backdrop_path || data.profile_path ?`https://image.tmdb.org/t/p/original/${data.backdrop_path || data.profile_path}`
                       
                       :noImage
                    } 
                    alt="Movie Image" />
                       
                        <h1 className="font-semibold   text-white">
                         {        
                         data.title ||
                          data.name ||
                          data.orignal_name ||
                          data.original_title
                        }
                        </h1>
             
                         <p className="mt-1 mb-1 text-sm text-white">
                             {
                                 data?.overview?.slice(0,40)
                             }...<span className="text-blue-400">more</span> 
                         </p>
                    </Link>
                )): <h1 className="text-3xl text-white font-bold text-center">NOTHING TO SHOW</h1>}
            </div>
    )
}