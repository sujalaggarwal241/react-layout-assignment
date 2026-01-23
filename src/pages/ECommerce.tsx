import type { PropsWithChildren } from "react"
import Container from "../components/Container"
import Navbar from "../components/Navbar"

const NavbarBox = (props? : {extraClass? : string}) => {
  return <div className={`h-8 w-8 bg-neutral-700 rounded ${props?.extraClass}`}></div>
}
const Main = (props : PropsWithChildren) => {
  return <div className="flex-1 flex overflow-auto">{props.children}</div>
}
const LeftBox = (props? : { selected? : boolean }) => {
  return <div className={`h-20 bg-neutral-200 rounded ${props?.selected ? " border-2 !border-neutral-900" : "" }`} ></div>
} 
const RightBox = (props?: {selected? : boolean, extraClass?: string}) => {
  return <div className={`h-10 w-10 rounded bg-neutral-100 ${props?.selected ? " border-2 !border-neutral-900" : "" } ${props?.extraClass}`}></div>
}
const RightBoxContainer = (props? : PropsWithChildren) => {
  return <div className="flex flex-col gap-2">
    {props?.children}
  </div>
}
const ECommerce = () => {
  return (
    <Container>
      <Navbar extraClass="!bg-neutral-900">
        <NavbarBox extraClass="!w-24 mr-2" />
        <div className="flex-1 max-w-2xl h-10 bg-neutral-800 rounded"></div>
        <NavbarBox extraClass="!w-8 ml-2" />
        <NavbarBox extraClass="!w-8 ml-2" />
      </Navbar>
      <Main>
        <div className="w-1/2 p-6 flex gap-4">
          <div className="w-20 flex flex-col gap-2">
            <LeftBox selected={true} />
            <LeftBox />
            <LeftBox />
            <LeftBox />
          </div>
          <div className="flex-1 bg-neutral-100 rounded-lg"></div>
        </div>
        <div className="w-1/2 p-6 flex flex-col gap-4 border-l border-neutral-200">
          <div className="h-4 w-24 bg-neutral-200 rounded"></div>
          <div className="h-8 w-full bg-neutral-200 rounded"></div>
          <div className="h-6 w-48 bg-neutral-100 rounded"></div>
          <div className="h-px bg-neutral-200"></div>
          <div className="h-10 w-32 bg-neutral-300 rounded"></div>
          <div className="h-4 w-40 bg-neutral-100 rounded"></div>
          <div className="h-px bg-neutral-200"></div>
          <RightBoxContainer>
              <div className="h-5 w-16 bg-neutral-200 rounded"></div>
              <div className="flex gap-2">
                <RightBox selected={true} />
                <RightBox />
                <RightBox />
                <RightBox />
              </div>
          </RightBoxContainer>
          <RightBoxContainer>
              <div className="h-5 w-12 bg-neutral-200 rounded"></div>
              <div className="flex gap-2">
                  <RightBox extraClass="!bg-white !w-12 !border !border-neutral-300" />
                  <RightBox extraClass="!bg-white !w-12 !border-2 !border-neutral-900" />
                  <RightBox extraClass="!bg-white !w-12 !border !border-neutral-300" />
                  <RightBox extraClass="!bg-white !w-12 !border !border-neutral-300" />
              </div>
          </RightBoxContainer>
          <div className="flex gap-3 mt-4">
              <div className="h-12 flex-1 bg-neutral-900 rounded"></div>
              <div className="h-12 w-12 bg-neutral-200 rounded"></div>
          </div>
      </div>
      </Main>
    </Container>
  )
}

export default ECommerce