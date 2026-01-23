import type { PropsWithChildren } from "react"
import Navbar from "../components/Navbar"
const LeftBox = (props? : {selected? : boolean}) => {
  return (
    <div className={`h-10 rounded flex items-center px-3 ${ props?.selected ? "": "hover:bg-neutral-100" }${props?.selected ? "bg-neutral-200" : ""}`}>
      <div className={`h-4 w-24 rounded ${props?.selected ? "bg-neutral-400" : "bg-neutral-200"}`}></div>
    </div>
  )
} 
const Section = (props? : PropsWithChildren) => {
  return (
    <div className="flex flex-col gap-4 pb-6 border-b border-neutral-200">
      <div className="h-5 w-32 bg-neutral-300 rounded"></div>
      {props?.children}
    </div>
  )
}

const Button = (props? : {extraClass? : string}) => {
  return <div className={`h-6 w-12 bg-neutral-300 rounded-full ${props?.extraClass}`}></div>
}

const Box = () => {
  return <div className="h-10 w-64 bg-neutral-100 rounded"></div>
}

const Option = (props? : PropsWithChildren) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <div className="h-4 w-24 bg-neutral-200 rounded"></div>
        <div className="h-3 w-48 bg-neutral-100 rounded"></div>
      </div>
      {props?.children}
    </div>
  )
}
const Settings = () => {
  return (
    <div className="flex-1 overflow-hidden h-screen"> 
      <div className="flex h-full">
        <div className="w-64 border-r border-neutral-200 p-4 flex flex-col gap-1">
          <div className="h-10 w-full bg-neutral-100 rounded flex items-center px-3 mb-4">
            <div className="h-4 flex-1 bg-neutral-200 rounded"></div>
          </div>
          <LeftBox selected={true}  />
          <LeftBox />
          <LeftBox />
          <LeftBox />
          <LeftBox />
          <LeftBox />
          <LeftBox />
        </div>

        <div className="flex-1 flex flex-col">
        <Navbar>
          <div className="h-6 w-24 bg-neutral-300 rounded"></div>
        </Navbar>

        <div className="flex-1 p-6 overflow-auto">
          <div className="max-w-2xl flex flex-col gap-6">
            <Section>
              <Option>
                <Box />
              </Option>
              <Option>
                <Box />
              </Option>
            </Section>
            <Section>
              <Option>
                <Button />
              </Option>
              <Option>
                <Button extraClass={"!bg-black"} />
              </Option>
            </Section>
            <div className="flex justify-end gap-3">
              <div className="h-10 w-24 bg-neutral-200 rounded"></div>
              <div className="h-10 w-24 bg-neutral-900 rounded"></div>
            </div>
          </div>
          
        </div>
      </div>
      </div>  

      
    </div>
  )
}

export default Settings