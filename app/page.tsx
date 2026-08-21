"use client"

import Profile from "./pages/Profile";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter()

  const handleDirectRoute = () => {
    router.push('/directRedirect')
  }
   return (
    <div>
      <Profile/>
      <br />
      <br />
      <button onClick={handleDirectRoute}>GO direct</button>
      Hello GNG
    </div>
  );
}

//so i have 2 things here both works 
//fist like u don't have to import the page that u want to redirect on 
//it handles itself if the naming convection are as i have given
// Yeah but u do have to add export default to the functions 


//The first i called the direct route ( the folder name must be same as in router.push('/directRedirect'))
// and if it is app then use ('/folder-name)
//and if it is a folder complex then use router.push('/something/more-something/folder-name')
//This way you can manipulate the route to don't have to set it mannaully it will be according to the folder structure 
//WEIRD RI8 ??