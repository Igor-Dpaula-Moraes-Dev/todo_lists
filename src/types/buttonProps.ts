// import { ButtonHTMLAttributes } from "react"
// export type ButtonProps =  ButtonHTMLAttributes<HTMLButtonElement> & {
//     name:string,
//     onclick : 
// }
// //ButtonHTMLAtributes extende as propriedades nativas do  botão para o type de  buttonProps
// //com isso  ao chamar e construi  o botão  podemos  chamar os atributos nativos como onclicl etc..
export type ButtonProps ={
    name :string,
    type :'button' | 'submit' | 'reset',
    className : string,
    onClick ?: () => void,
}