import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { navLinks } from "../constants"
import { Link } from "react-router-dom"
import Button from "../ui/Button"

const Navbar = () => {
  useGSAP(()=>{
    const navTween = gsap.timeline({
      scrollTrigger:{
        trigger:"nav",
        start: "bottom top"
      }
    });

    navTween.fromTo('nav',{
      backgroundColor: 'transparent'
    },{
      backgroundColor:'#00000050',
      backgroundFilter: 'blur(10px)',
      duration:1,
      ease:'power1.inOut'
    })
  })

  return (
    <nav>
        <div>
            <a href="/" className="flex items-center gap-2 ">
                <img src="/images/fav.jpg" className="h-15 w-15 rounded-full" alt="logo" />
                <p>MchudsonEnt</p>
            </a>
            <ul>
               {
                navLinks.map((link)=>(
                  <li key={link.id} className="hover:text-green-400">
                    <Link to={`${link.id}`}>{link.title}</Link>
                  </li>
                ))
                } 
                <Button variant="outline" size="sm">Book</Button>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar