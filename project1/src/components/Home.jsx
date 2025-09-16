import { useEffect, useState } from "react";
import Sidebar from "./partials/Sidebar";
import Topbar from "./partials/Topbar";
import axios from ".././utils/axios";
import Hero from "./partials/Hero";
import HorizontalCards from "./partials/HorizontalCards";
import Dropdown from "./partials/Dropdown"
import Loading from "./Loading";

function Home(){
    document.title ="MOVIE APP | HOME"

    const [heroWallpaper , setHeroWallPaper] = useState(null)
    const [trending,setTrending] = useState([])
    const [category,setCategory] = useState("all")

    const GetHeroWallPaper = async()=>{
       try{
         const {data} = await axios.get(`trending/all/day`)
             
         let randomData = data?.results[Math.floor(Math.random()*data.results.length)]
          setHeroWallPaper(randomData)
            
       }
       catch(e){
        console.log("Error: ",e)
       }
    }


    // For Gettting Terending Movies or Series Data To show In Horontals cards
      const GetTrending = async()=>{
       try{
         const {data} = await axios.get(`trending/${category}/day`)
             console.log(data)
          setTrending(data.results)
            
       }
       catch(e){
        console.log("Error: ",e)
       }
    }

    useEffect(()=>{
      !heroWallpaper && GetHeroWallPaper()
      GetTrending()
    },[category])
    
    // console.log(trending)
    return heroWallpaper && trending ?(
       <>
         <Sidebar/>   
         <div className="w-[78%] h-full overflow-hidden overflow-y-auto">
         
          <Topbar/>
         
          <Hero data={heroWallpaper}/>
         
          <div className="mb-1 pl-2 pt-2 flex justify-between">
              
                <h1 className="text-2xl font-semibold text-zinc-400">
                    Trending
              
                </h1>
              
               
                <Dropdown title={"Filter"} options={["tv","movie","all"]} onChangeCategory={(e)=>{
                  setCategory(e.target.value)
                }}/>
          </div>
          <HorizontalCards trendingData={trending} />
         </div>

       </>
    ):<Loading/>
           
}

export default Home;