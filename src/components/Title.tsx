
import { TitleProps } from "@/types/titleprops";


export const Title = ({title}: TitleProps)=>{
    return(
        <h1 className="text-6xl font-extrabold">
            {title}
        </h1>
    );
 }