import Container from "../components/Container" 
import Navbar from "../components/Navbar"
import FlexSpacer from "../components/FlexSpacer"
import type { PropsWithChildren } from "react"
const NavbarBox = (props? : {extraClass?: string}) => {
  return (
    <div className={`h-8 w-20 bg-neutral-100 rounded ${props?.extraClass}`}></div>
  )
}

const HeaderBox = () => {
  return (
    <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
  )
}
const Header = () => {
  return (
    <div className="bg-neutral-100 p-6 border-b border-neutral-200">
      <div className="flex gap-6">
          <div className="h-20 w-20 bg-neutral-300 rounded-full"></div>
          <div className="flex-1 flex flex-col gap-2">
              <div className="h-8 w-64 bg-neutral-300 rounded"></div>
              <div className="h-5 w-96 bg-neutral-200 rounded"></div>
              <div className="flex gap-4 mt-2">
                  <HeaderBox />
                  <HeaderBox />
              </div>
          </div>
      </div>
  </div>
  )
}

const Main = (props :PropsWithChildren) => {
  return <div className="flex flex-1">{props.children}</div>
}

const Pill = (props? : {extraClass?: string}) => {
  return <div className={`h-5 w-16 bg-neutral-200 rounded ${props?.extraClass}`}></div>
}


const RecordContainer = (props : PropsWithChildren) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
      {props.children}
    </div>
  )
}

const RecordRow = () => {
  return (
    <div className="flex justify-between py-2 border-b border-neutral-100">
      <div className="h-4 w-24 bg-neutral-200 rounded"></div>
      <div className="h-4 w-40 bg-neutral-100 rounded"></div>
  </div>
  )
}

const RightBox = () => {
  return ( 
    <div className="p-3 bg-neutral-50 rounded-lg flex gap-3">
        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
        <div className="flex-1 flex flex-col gap-1">
            <div className="h-4 w-full bg-neutral-200 rounded"></div>
            <div className="h-3 w-20 bg-neutral-100 rounded"></div>
        </div>
    </div>
  )
}

const CrmRecordDetail = () => {
  
  return (
    <Container>
      <Navbar>
        <div className="h-8 w-8 bg-neutral-200 rounded"></div>
        <div className="h-6 w-48 bg-neutral-200 rounded"></div>

        <FlexSpacer />
        <NavbarBox />
        <NavbarBox extraClass="!bg-neutral-900" />
        
      </Navbar>
      <Header />

      <Main>
        <div className="flex-1 flex flex-col">
          <div className="h-12 border-b border-neutral-200 flex items-center px-6 gap-6">
            <Pill extraClass="!bg-neutral-900"/>
            <Pill />
            <Pill />
            <Pill />
          </div>

          <div className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-2 gap-6">
            <RecordContainer>
              <RecordRow/>
              <RecordRow/>
              <RecordRow/>
              <RecordRow/>
            </RecordContainer>
            <RecordContainer>
              <RecordRow/>
              <RecordRow/>
              <RecordRow/>
              <RecordRow/>
            </RecordContainer>
            </div>
          </div>


        </div>

        <div className="w-80 border-l border-neutral-200 p-4 flex flex-col gap-4">
          <div className="h-6 w-24 bg-neutral-200 rounded"></div>
          <RightBox />
          <RightBox />
          <RightBox />
          <RightBox />
          <RightBox />
        </div>
      </Main>

    </Container>
    
  )
}

export default CrmRecordDetail