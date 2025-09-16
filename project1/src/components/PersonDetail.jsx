

import {useDispatch, useSelector} from "react-redux"
import { asyncLoadPerson, removeperson } from "../store/actions/personActions"
import {useNavigate, useParams, Link} from "react-router-dom"
import { useEffect } from "react"
import Loading from "./Loading"
import HorizontalCards from "../components/partials/HorizontalCards"
import Dropdown from "./partials/Dropdown"
import { useState } from "react"


export default function PersonDetails(){
    const {id} = useParams();
    const dispatch = useDispatch();
    const {info} = useSelector(state => state.person )
    const navigate = useNavigate()
    const [category,setCategory] = useState("movie")

    useEffect(()=>{
        dispatch(asyncLoadPerson(id));

        return ()=>{
            dispatch(removeperson())
        }
    },[id])

    // console.log(info)
   
    return info ?(
        <div className=" px-[10%] w-screen bg-[#1F1E24] h-[150vh] ">

            {/* Part 1 Navigation */}
                <nav className="w-full h-[10vh] text-zinc-100 flex gap-10 items-center text-xl">
                <Link onClick={()=> navigate(-1)} className="hover:text-[#6556CD]"> 
                      <i className="ri-arrow-left-line">
                    </i>{" "}
                </Link>
            </nav> 


            <div className="w-full flex">
                {/* Part 2 left poster and details */}
                <div className="w-[20%]">
                     <img 
                         className=" shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] w-full h-[30vh] object-center"
                         src={`https://image.tmdb.org/t/p/original/${info?.details?.profile_path ||info?.details?.backdrop_path}     `} 
                         alt="Movie || Series Poster" 
                         />
                
                     <hr  className="mt-5 mb-5 border-none h-[1px] bg-zinc-500" />

                    {/* Social Media Links */}

                    <div className="text-2xl text-white flex gap-x-5">         
                           <a target="_blank"  href={`https://www.wikidata.org/wiki/${info.externalid?.wikidata_id}`} className="hover:text-[#6556CD]">
                             <i className="ri-earth-fill"></i>
                           </a>

                           <a target="_blank"  href={`https://www.facebook.com/${info.externalid?.facebook_id}`} className="hover:text-[#6556CD]">
                             <i className="ri-facebook-circle-fill"></i>
                           </a>

                           <a target="_blank"  href={`https://www.instagram.com/${info.externalid?.instagram_id}`} className="hover:text-[#6556CD]">
                             <i className="ri-instagram-fill"></i>
                           </a>
                          
                            <a target="_blank"  href={`https://www.twitter.com/${info.externalid?.twitter_id}`} className="hover:text-[#6556CD]">
                             <i className="ri-twitter-x-fill"></i>
                           </a>
                
                    </div>

                    {/* Personal Information */}
                    <h1 className="text-2xl text-zinc-400 font-semibold">
                        Person Info
                    </h1>

                    <h1 className="text-lg text-zinc-400 font-semibold">
                        Known For 
                    </h1>
                    
                    <h1 className="text text-zinc-400">
                        {info.details?.known_for_department}
                    </h1>

                     <h1 className="text-lg text-zinc-400 font-semibold mt-2">
                        Gender
                    </h1>
                    
                    <h1 className="text text-zinc-400">
                        {info.details?.gender===2?"Male":"Female"}
                    </h1>

                      <h1 className="text-lg text-zinc-400 font-semibold mt-2">
                        Birthday
                    </h1>
                    
                    <h1 className="text text-zinc-400">
                        {info.details?.birthday}
                    </h1>

                     <h1 className="text-lg text-zinc-400 font-semibold mt-2">
                        Deathday
                    </h1>
                    
                    <h1 className="text text-zinc-400">
                        {info.details?.deathday ? info.details.deathday :"Still Alive"}
                    </h1>

                     <h1 className="text-lg text-zinc-400 font-semibold mt-2">
                        Place of Birth
                    </h1>
                    
                    <h1 className="text text-zinc-400">
                        {info.details?.place_of_birth}
                    </h1>

                      <h1 className="text-lg text-zinc-400 font-semibold mt-2">
                        Also Known
                    </h1>
                    
                    <h1 className="text text-zinc-400">
                        {info.details?.also_known_as?.join(" ")}
                    </h1>

                </div>

                {/* Part 3 details and information */}
                <div className="w-[90%] ml-5">
                      <h1 className="text-6xl text-zinc-400 font-black my-5">
                        {info.details?.name}
                    </h1>

                    <h1 className="text-xl text-zinc-400 font-semibold">
                        Biography
                    </h1> 
                    <p className="text-zinc-400 mt-3">
                        {info.details?.biography}
                    </p>

                    <h1 className="mt-5 text-xl text-zinc-400 font-semibold">
                        Known For
                    </h1> 

                    <HorizontalCards trendingData={info?.combinedCredits?.cast}/>

                    <div className="w-full flex justify-between">
                        <h1 className="mt-5 text-xl text-zinc-400 font-semibold">
                            Acting
                        </h1>

                        <Dropdown title={"Category"} options={["tv","movie"]} onChangeCategory={(e)=>setCategory(e.target.value)} />

                    </div>

                    <div className="list-disc text-zinc-400 mt-2 w-full h-[50vh] overflow-x-hidden overflow-y-auto shadow-2xl shadow-[rgba(255,255,255,.3)] border-zinc-100 p-10 ">

                        {info[category + "Credits"]?.cast?.map((c,i)=>(
                                  <li key={c.id} className="hover:text-white p-5 rounded hover:bg-[#19191d] cursor-pointer duration-300">
                            <Link to={`/${category}/details/${c.id}`} className="">
                                <span>
                                    {" "}
                                    {
                                        c.name ||
                                        c.title ||
                                        c.original_name||
                                        c.original_title
                                    }
                                    </span>
                                <span className="block">
                                    {
                                        c.character && `Character Name: ${c.character}`
                                    }
                                </span>
                            </Link>
                      </li>
                 ))}
                    
                    </div>
                    
                  
                </div>


            </div>

        
        </div>


    ):<Loading/>
}