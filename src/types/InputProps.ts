import { ChangeEventHandler } from "react";

export type InputProps = {
    value : string,
    placeholder : string,
    type : string,
    className : string,
    onChange : ChangeEventHandler<HTMLInputElement> ,
} 