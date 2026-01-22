import type { PropsWithChildren } from "react"

const Container = (props? : PropsWithChildren & { direction?: string}) => {
  return (
    <div className="flex-1 overflow-hidden h-screen">
        <div className={`flex flex-col h-full !flex-${props?.direction} `}>
            {props?.children}
        </div>
    </div>
  )
}

export default Container