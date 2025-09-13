import { useEffect, useState } from "react";
import Sidebar from "./partials/Sidebar";
import Topbar from "./partials/Topbar";
import axios from ".././utils/axios";
import Hero from "./partials/Hero";
import HorizontalCards from "./partials/HorizontalCards";

function Home(){
    document.title ="MOVIE APP | HOME"

    const [heroWallpaper , setHeroWallPaper] = useState(null)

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

    useEffect(()=>{
      !heroWallpaper && GetHeroWallPaper()
    },[])
    return heroWallpaper ?(
       <>
         <Sidebar/>   
         <div className="w-[78%] h-full">
          <Topbar/>
          <Hero data={heroWallpaper}/>
          <HorizontalCards/>
         </div>

       </>
    ):<h1>Loading</h1>
           
}

export default Home;