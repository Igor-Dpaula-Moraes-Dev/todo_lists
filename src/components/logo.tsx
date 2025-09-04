import  Image  from "next/image";
import { ImageAtributes } from "@/types/imageAtributes";

export const Logo = ({src,alt,width,height,className}:ImageAtributes) =>{
    return(
        <Image
       
        src={src}
        alt={alt}
        width={width || 150}
        height={height || 150}
        />
    );
}