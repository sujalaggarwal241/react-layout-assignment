import type { PropsWithChildren } from "react"

export default function Navbar(props? : PropsWithChildren & {extraClass? : string}){
    return (
        <div className={`h-14 border-b border-neutral-200 px-6 flex items-center gap-2 ${props?.extraClass}`}>
            {props?.children}
        </div> 
    )
}