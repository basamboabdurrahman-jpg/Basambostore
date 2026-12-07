import {useRef} from "react"
import {FaArrowUp} from "react-icons/fa"
export const GoToTop = () =>{
    const topRef = useRef(null);
    const toTop =() =>{
        window.scrollTo({top:0, behavior:'smooth', animated:true});
    }
    return(
        <section className={'w-[30px] h-[30px] flex items-center justify-center rounded-full bg-red-500 text-white fixed bottom-10 right-10'} 
        >
            <FaArrowUp onClick={toTop}/>
        </section>
    )
}