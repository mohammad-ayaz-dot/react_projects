
import Dropdown from "./Dropdown"
export default function HorizontalCards({trendingData}){

    return(
        <div className="w-full p-3 ">

            <div className="mb-3">
                <h1 className="text-2xl font-semibold text-zinc-400">
                    Trending
                </h1>
                <Dropdown/>
            </div>
           
           {/* // Display All Trending Movies or series Cards */}

            <div className="w-[100%] flex overflow-y-hidden ">
                {trendingData.map((data)=>(
                   
                   <div key={data.id} className="min-w-[15%] mr-3 bg-zinc-900">
                      
                        <img className="w-full h-[40%] object-cover" src={`https://image.tmdb.org/t/p/original/${data.backdrop_path || data.profile_path}`} alt="Movie Image" />
                       
                        <h1 className="font-   text-white">
                         {        
                         data.title ||
                          data.name ||
                          data.orignal_name ||
                          data.original_title
                        }
                        </h1>
             
                         <p className="mt-1 mb-1 text-sm text-white">
                             {
                                 data?.overview.slice(0,40)
                             }...<span className="text-blue-400">more</span> 
                         </p>
                    </div>
                ))}
            </div>
        </div>
    )
}