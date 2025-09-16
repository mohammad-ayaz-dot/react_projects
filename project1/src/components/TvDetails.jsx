


import {useDispatch, useSelector} from "react-redux"
import { asyncLoadtv, removetv } from "../store/actions/tvActions"
import {useNavigate, useParams, Link, Outlet} from "react-router-dom"
import { useEffect } from "react"
import Loading from "./Loading"
import HorizontalCards from "../components/partials/HorizontalCards"
import noImage from "/noImage.jpg"


export default function TvDetails(){
    const {id} = useParams();
    const dispatch = useDispatch();
    const {info} = useSelector(state => state.tv )
    const navigate = useNavigate()

    useEffect(()=>{
        dispatch(asyncLoadtv(id));

        return ()=>{
            dispatch(removetv())
        }
    },[id])
    // console.log(typeof info)
    console.log(info)

    return info ? (
         <div 
         style={{
            
            backgroundImage:`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.7),rgba(0,0,0,.9)),url(https://image.tmdb.org/t/p/original/${info?.details?.backdrop_path})`,

            backgroundPosition:"center",
            backgroundSize:"cover",
            backgroundRepeat:"no-repeat"

        }} className="w-screen h-[190vh] px-[10%] relative ">

            {/* Part 1 navigation */}
            <nav className="w-full h-[10vh] text-zinc-100 flex gap-10 items-center text-xl">
                <Link onClick={()=> navigate(-1)} className="hover:text-[#6556CD]"> 
                      <i className="ri-arrow-left-line">
                    </i>{" "}
                </Link>

                <a target="_blank" href={info?.details?.homepage}className="hover:text-[#6556CD]">
                     <i className="ri-external-link-fill"></i>
                </a>
                
                 <a target="_blank"  href={`https://www.wikidata.org/wiki/${info.externalid?.wikidata_id}`} className="hover:text-[#6556CD]">
                     <i className="ri-earth-fill"></i>
                </a>
                
                 <a target="_blank"   href={`https://www.imdb.com/title/${info?.externalid?.imdb_id}`}className="hover:text-[#6556CD]">
                    imdb
                </a>
            </nav>

            {/* Part 2 Poster and details */}
           
           <div className="w-full flex">
                      <img 
                      
                         className="h-[50vh] shadow[(8px_17px_38px_2px_rgba(0,     0,0,.5)]"
                         src={`https://image.tmdb.org/t/p/original/${info?.     details?.poster_path ||info?.details?.backdrop_path}     `} 
                         alt="Movie || Series Poster" 
                         />

                         <div className=" content ml-[5%] text-white">
                            
                            <h1 className="text-5xl font-bold text-white">
                                {
                                    info.details?.name ||
                                    info.details?.title ||
                                    info.details?.original_name ||
                                    info.details?.original_title
                                }

                                <small className="text-2xl font-bold text-zinc-200">
                                    ({info.details?.first_air_date?.split("-")[0]})
                                </small>
                            </h1>

                  
                   
                            <div className="mt-3 mb-5 flex text-white         items-center gap-x-3">

                          {/* Rating Circle */}
                        <span className=" text-white bg-yellow-600 w-[9vh] h-[9vh] flex justify-center items-center   rounded-[50%]">
                           {(info?.details?.vote_average *10).toFixed()}   <sup>%</sup>
                       </span> 

                       <h1 className="font-semibold text-2xl w-[60px] leading-6">User Scorre</h1>
                     
                       <h1>{info.details?.first_air_date}</h1>

                       <h1>{info?.details?.genres?.map(gen=> gen.name)?.join(",")}</h1>

                       <h1>{info?.details?.runtime}min</h1>

                            </div>


                            <h1 className=" text-xl font-semibold italic text-zinc-200"> {info?.details?.tagline}</h1>

                            
                            <h1 className=" text-2xl mt-5 mb-3"> Overview</h1>                
                            <p>{info?.details?.overview}</p>

                            <h1 className=" text-2xl mt-5 mb-3"> Movie Translated</h1>
                            <p className="mb-10">{info?.translation.join(", ")}</p>

                            <Link className="p-3 bg-[#6556cd] rounded-lg" to={`trailer`}>
                            <i className="text-xl mr-1 ri-play-fill"></i>
                            Play Trailer</Link>

                        </div>

                   
           </div>


            {/*Part 3 Available on platform  */}
            <div className="w-[80%] flex flex-col gap-y-5 mt-10">
                
                             {info.watchproviders && 
                             info.watchproviders.flatrate && (
                            <div className="flex gap-x-10 items-center text-white">
                                <h1>
                                    Available On Platform
                                </h1>
                                 {info.watchproviders.flatrate.map((providers) =>(
                                 <img key={providers.provider_name}  title={providers.provider_name}  className="w-[8vh] h-[8vh] object-cover rounded-md" src={`https://image.tmdb.org/t/p/original/${providers?.logo_path}`} alt="" />
                             ))}
                             </div>
                             )}

                               {info.watchproviders && 
                             info.watchproviders.buy && (
                            <div className="flex gap-x-10 items-center text-white">
                                <h1 className="inline-block w-[9.5em]">
                                    Available To Buy
                                </h1>
                                 {info.watchproviders.buy.map(providers =>(
                                 <img key={providers.provider_name}  title={providers.provider_name}  className="w-[8vh] h-[8vh] object-cover rounded-md" src={`https://image.tmdb.org/t/p/original/${providers?.logo_path}`} alt="" />
                             ))}
                             </div>
                            )}

                   {info.watchproviders && 
                             info.watchproviders.rent && (
                            <div className="flex gap-x-10 items-center text-white">
                                <h1 className="inline-block w-[9.5rem]">
                                    Available On Rent
                                </h1>
                                 {info.watchproviders.rent.map(providers =>(
                                 <img key={providers.provider_name} title={providers.provider_name} className="w-[8vh] h-[8vh] object-cover rounded-md" src={`https://image.tmdb.org/t/p/original/${providers?.logo_path}`} alt="" />
                             ))}
                             </div>
                            )}

            </div>

              {/* Part 4 Available Seasons  */}
             <hr  className="mt-5 mb-5 border-none h-[1px] bg-zinc-500" />
             <h1 className="text-2xl font-semibold text-white ">Seasons </h1>
             <div className="w-[100%] flex overflow-y-hidden mb-5 p-5">
              
               {info.details?.seasons?.length > 0 ?info.details?.seasons.map(s=> (
                <div className="mr-[2%]">  
                    <img key={s.id} className="shadow-[8px_17px_38px_2pxrgba(0,0,0,.5)] object-cover min-w-[10vw] h-[25vh]" 
                     src={
                        s.poster_path?
                        `https://image.tmdb.org/t/p/original/${s.poster_path}`
                        : noImage
                    }  
                    alt="Season Poster" />

                    <h1 className="text-2xl text-zinc-300 mt-3 font-semibold">
                     {
                          s?.name 
                     }
                    </h1>
                </div>
              
              )):(
                <h1 className="text-3xl mt-5 text-white font-black text-center"> Nothing To Show</h1>
              )}
             </div>

           
            {/* Part 5 Recomendatons and similar stuf */}
             <hr  className="mt-5 mb-5 border-none h-[1px] bg-zinc-500" />
            <h1 className="text-2xl font-semibold text-white ">
                Recommendations and Similar Stuff
            </h1>
            <HorizontalCards trendingData ={
                info?.recomendations.length > 0 ?info.recomendations:info.similar
            }/>

            <Outlet/>
        </div> 
    
    ):<Loading/>
}