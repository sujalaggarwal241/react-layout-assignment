import Container from "../components/Container"
import Navbar from "../components/Navbar" 
import FlexSpacer from "../components/FlexSpacer"
import type { PropsWithChildren } from "react"


const Main = (props : PropsWithChildren) => {
  return (
    <div className="flex flex-1">{props.children}</div>
  )
}

const LeftSmallContainer = (props: PropsWithChildren) => {
  return (
    <div className="flex flex-col gap-2">
      {props.children}
    </div>
  )
}
const LeftStrip = (props?: {extraClass?: string}) => {
  return (
    <div className={`h-6 bg-neutral-100 rounded ${props?.extraClass}`}></div>
  )
}
const LeftHeading = (props?: {extraClass?: string}) => { 
  return (
    <div className={`h-5 w-28 bg-neutral-300 rounded ${props?.extraClass}`}> </div>
  )
}
const Card = () => {
  return (
    <div className="bg-neutral-100 rounded-xl overflow-hidden flex flex-col">
      <div className="h-48 bg-neutral-200"></div>
      <div className="p-4 flex flex-col gap-2">
          <div className="h-5 bg-neutral-200 rounded w-3/4"></div>
          <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
          <div className="h-6 bg-neutral-300 rounded w-1/3 mt-2"></div>
      </div>
  </div>
  )
}
const FilterGrid = () => {
  return (
    <Container>
      <Navbar>
      <div className="h-8 w-32 bg-neutral-900 rounded"></div>
      <FlexSpacer />
      <div className="h-10 w-80 bg-neutral-100 rounded-full"></div>
      <FlexSpacer />
      <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
      </Navbar>
      <Main>
        <div className="w-72 border-r border-neutral-200 p-6 flex flex-col gap-6">
          <LeftSmallContainer>
            <LeftHeading />
            <LeftStrip extraClass="!h-10 "  />
          </LeftSmallContainer>
          <LeftSmallContainer>
            <LeftHeading />
            <LeftStrip extraClass="!h-2 !bg-neutral-200" />
          </LeftSmallContainer>
          <LeftSmallContainer>
            <LeftHeading />
            <LeftStrip />
            <LeftStrip />
            <LeftStrip />
          </LeftSmallContainer>
          <LeftSmallContainer>
            <LeftHeading />
            <LeftStrip />
            <LeftStrip />
          </LeftSmallContainer>
        </div>

        <div className="flex-1 p-6 flex flex-col gap-4 overflow-auto">
          <div className="flex justify-between items-center">
            <div className="h-6 w-48 bg-neutral-200 rounded"></div>
            <div className="h-8 w-32 bg-neutral-100 rounded"></div>
          </div>  
          <div className="grid grid-cols-3 gap-4 flex-1">
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
          </div>
        </div>
      </Main>
    </Container>
  )
}

export default FilterGrid