import Sidebar from "./partials/Sidebar";
import Topbar from "./partials/Topbar";

function Home(){
    document.title ="MOVIE APP | HOME"
    return(
       <>
         <Sidebar/>   
         <div className="w-[78%] h-full">
          <Topbar/>
         </div>

       </>
    )
      
}

export default Home;