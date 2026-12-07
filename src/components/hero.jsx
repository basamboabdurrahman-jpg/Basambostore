import { useState } from "react"
import hero1 from "../assets/image1.png"
import hero2 from "../assets/image2.png"
import hero3 from "../assets/image3.png"
import hero4 from "../assets/image4.png"
import hero5 from "../assets/image5.png"

export const Hero = () =>{
    const [index, setIndex] = useState(0)
    const heros = [hero1, hero2, hero3, hero4, hero5]
    setTimeout(()=>{
        setIndex(index+1);
        if(index==4){
            setIndex(0)
        }
    }, 5000)
    const next= () =>{
        setIndex(index+1);
        if(index==4){
            setIndex(0)
        }
    }
    const previous= () =>{
        setIndex(index-1);
        if(index==0){
            setIndex(4)
        }
    }
    return(
        <section 
        className="bg-cover bg-center min-h-screen flex flex-col justify-center items-start gap-5 px-10"
        style={{ backgroundImage: `url(${heros[index]})` }}
        >
            <h1 className="text-white text-5xl "> Welcome to DammyStore</h1>
            <p className="text-white ">Dream big and build fast on dammystore. The world’s best commerce platform.</p>
            <button className="bg-green-600 text-white px-5 py-3 rounded">Get Started</button>
            <div className="flex gap-4 mt-5">

    <button
        onClick={previous}
        className="group flex items-center gap-2 bg-green-600 text-white px-7 py-3 rounded-full shadow-lg hover:bg-green-700 hover:scale-105 "
    >
        <span className="text-xl group-hover:translate-x-">
            
        </span>
        <span >Previous</span>
    </button>

    <button
        onClick={next}
        className="group flex items-center gap-2 bg-green-600 text-white px-7 py-3 rounded-full shadow-lg hover:bg-green-700 hover:scale-105 "
    >
        <span>Next</span>
        <span className="text-xl group-hover:translate-x-1 ">
            
        </span>
    </button>

</div>
        </section>
    )
}