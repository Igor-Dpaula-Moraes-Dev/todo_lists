import { ButtonProps } from "@/types/buttonProps";

export const Button = ({name,...rest} : ButtonProps) => {
    return (
        <button {...rest} >
            {name} 
        </button>
    );

}