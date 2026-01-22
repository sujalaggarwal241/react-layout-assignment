import Navbar from "../components/Navbar" 
import FlexSpacer from "../components/FlexSpacer"
import type { PropsWithChildren } from "react"
const Profile = (props? : {selected? : boolean}) => {
  return (
    <div className={`h-16 flex items-center gap-3 px-4 hover:bg-neutral-50 ${props?.selected ? "bg-neutral-100" : ""}`}>
        <div className="h-10 w-10 bg-neutral-300 rounded-full shrink-0"></div>
        <div className="flex-1 flex flex-col gap-1">
            <div className="flex justify-between">
                <div className="h-4 w-24 bg-neutral-200 rounded"></div>
                <div className="h-3 w-10 bg-neutral-200 rounded"></div>
            </div>
            <div className="h-3 w-full bg-neutral-100 rounded"></div>
        </div>
    </div>
  )
}
const NavbarBox = () => {
  return <div className="h-8 w-8 bg-neutral-100 rounded"></div>
}
const SenderMsgBox = (props: PropsWithChildren) => {
  return (
    <div className="flex gap-3">
        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
        <div className="max-w-md bg-neutral-100 rounded-2xl rounded-tl-none p-4">
            {props.children}
        </div>
    </div>
  )
}
const RecieverMsgBox = (props: PropsWithChildren) => {
  return (
    <div className="flex gap-3 self-end">
      <div className="max-w-md bg-neutral-900 rounded-2xl rounded-tr-none p-4">
        {props.children}
      </div>
    </div>
    
  )
}
const MessageInput = () => {
  return (
    <div className="h-20 border-t border-neutral-200 p-4 flex items-center gap-3">
      <div className="h-10 w-10 bg-neutral-100 rounded"></div>
      <div className="flex-1 h-12 bg-neutral-100 rounded-full"></div>
      <div className="h-10 w-10 bg-neutral-900 rounded-full"></div>
  </div>
  )
}
const Messenger = () => {
  return (
    <div className="flex-1 overflow-hidden h-screen">
        <div className={`flex flex-row h-full`}>
            <div className="w-64 border-r border-neutral-200 flex flex-col">
              <Navbar>
                <div className="h-8 flex-1 bg-neutral-100 rounded"></div>
              </Navbar>
              <div className="flex-1 flex flex-col overflow-auto">
                <Profile selected={true} />
                <Profile />
                <Profile />
                <Profile />
                <Profile />
                <Profile />
              </div>
            </div>
            <div className="flex-1 flex flex-col">
          <Navbar>
            <div className="h-10 w-10 bg-neutral-200 rounded-full"></div>
            <div className="flex flex-col gap-1">
              <div className="h-5 w-32 bg-neutral-200 rounded"></div>
              <div className="h-3 w-20 bg-neutral-100 rounded"></div>
            </div>
            <FlexSpacer />
            <NavbarBox />
            <NavbarBox />
            <NavbarBox />
          </Navbar>
          <div className="flex-1 p-6 flex flex-col gap-4 overflow-auto">
            <SenderMsgBox>
              <div className="h-4 w-64 bg-neutral-200 rounded"></div>
            </SenderMsgBox>
            <RecieverMsgBox>
              <div className="h-4 w-56 bg-neutral-700 rounded"></div>
            </RecieverMsgBox>
            <SenderMsgBox>
              <div className="h-4 w-64 bg-neutral-200 rounded"></div>
            </SenderMsgBox>
            <RecieverMsgBox>
              <div className="h-4 w-56 bg-neutral-700 rounded"></div>
            </RecieverMsgBox>
          </div>
          <MessageInput />
        </div>
        </div>
    </div>
  )
}
export default Messenger