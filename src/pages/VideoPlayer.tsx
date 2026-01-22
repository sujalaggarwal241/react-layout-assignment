import type { PropsWithChildren } from "react"
import Container from "../components/Container"  
import Navbar from "../components/Navbar"


const SearchBar = () => {
  return <div className="flex-1 max-w-xl h-10 bg-neutral-100 rounded-full mx-auto">
  </div>
}
const NavbarBox = (props?: {extraClass?: string}) => {
  return <div className={`h-8 w-8 bg-neutral-200 rounded ${props?.extraClass}`}></div>
}
const Main = (props: PropsWithChildren) => {
  return <div className="flex-1 flex p-6 gap-6 overflow-auto">
    {props.children}
  </div>
}

const VideoScreen = () => {
  return <div className="aspect-video bg-neutral-900 rounded-xl"></div>
}

const Button = (props? : {extraClass?: string}) => {
  return (
    <div className={`h-9 w-24 bg-neutral-200 rounded-full ${props?.extraClass}`}>

    </div>
  )
}

const RecommendVideoSection = (props: PropsWithChildren) => {
  return ( 
    <div className="w-96 flex flex-col gap-3">
      {props.children}
    </div>
  )
}
const RecommendVideo = () => {
  return (
    <div className="flex gap-2">
      <div className="w-40 h-24 bg-neutral-300 rounded-lg shrink-0"></div>
      <div className="flex-1 flex flex-col gap-1">
        <div className="h-4 w-full bg-neutral-200 rounded"></div>
        <div className="h-4 w-3/4 bg-neutral-200 rounded"></div>
        <div className="h-3 w-1/2 bg-neutral-100 rounded mt-1"></div>
        <div className="h-3 w-1/3 bg-neutral-100 rounded"></div>
      </div>
    </div>
  )
  
}
export const VideoPlayer = () => {
  return (
    <Container>
      <Navbar>
        <div className="h-6 w-24 bg-neutral-900 rounded"></div>
        <SearchBar />
        <NavbarBox />
        <NavbarBox extraClass="mx-2"/>
        <NavbarBox extraClass="!rounded-full" />
      </Navbar>
      <Main>
        <div className="flex-1 flex flex-col">
          <VideoScreen />
          <div className="py-4 flex flex-col gap-3">
            <div className="h-6 w-3/4 bg-neutral-300 rounded"></div>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-neutral-300 rounded-full"></div>
              <div className="flex flex-col gap-1">
                <div className="h-4 w-32 bg-neutral-200 rounded"></div>
                <div className="h-3 w-24 bg-neutral-100 rounded"></div>
              </div>
              <Button extraClass="bg-neutral-900 ml-4" />
              <div className="flex-1"></div>
              <div className="flex gap-2">
                <Button />
                <Button extraClass="!w-20" />
                <Button extraClass="!w-9"/>
              </div>
            </div>
          </div>

          <div className="bg-neutral-200 rounded-xl p-4">
            <div className="h-4 w-48 bg-neutral-300 rounded mb-2"></div>
            <div className="h-4 w-full bg-neutral-300 rounded"></div>
          </div>
          
          
        </div>

        <RecommendVideoSection>
          <RecommendVideo />
          <RecommendVideo />
          <RecommendVideo />
          <RecommendVideo />
        </RecommendVideoSection>
        
    

      </Main>
    </Container>
  )
}
