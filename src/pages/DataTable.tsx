import Navbar from "../components/Navbar"
import Container from "../components/Container"
import FlexSpacer from "../components/FlexSpacer"
import type { PropsWithChildren } from "react"

const NavbarBox = (props: { extraClass:  string} ) => {
  return <div className={`h-8 w-32 bg-neutral-100 rounded ${props.extraClass}`}></div>
}

const Navbar2Box = (props?: { extraClass?:  string}) => {
  return <div className={`h-7 rounded-full w-28 bg-neutral-100 ${props?.extraClass}`}></div>
}

const RowContainer = (props? : PropsWithChildren & {extraClass?: string}) => {
  return <div className= {`h-14 border-b border-neutral-100 flex items-center px-4 hover:bg-neutral-50 ${props?.extraClass}`} >
    {props?.children}
  </div>
}

const RowData = (props? : {extraClass? : string}) => {
  return <div className={`w-32 h-5 bg-neutral-100 rounded ml-4 ${props?.extraClass}`} >
  </div>
}

const FooterBox = (props?: {extraClass? : string}) => {
    return <div className={`h-8 w-8 bg-neutral-100 rounded ${props?.extraClass} `}></div>
} 
const Row = () => {
  return <RowContainer>
            <RowData extraClass="m-none !w-12" />
            <RowData extraClass="!w-48" />
            <RowData extraClass="!w-40" />
            <RowData />
            <RowData />
            <RowData extraClass="!w-24 !bg-neutral-200 "/>
            <FlexSpacer />
            <RowData extraClass="!w-6 !h-6 !bg-neutral-200 "  />
            <RowData extraClass="!w-6 !h-6 !bg-neutral-200 !ml-2" />
          </RowContainer>

}


const DataTable = () => {
  return (
    <Container>
      <Navbar>
        <div className="h-6 w-40 bg-neutral-200 rounded"></div>
        <FlexSpacer />
        <NavbarBox {... {extraClass : ""}} />
        <NavbarBox {... {extraClass : "!bg-neutral-900 !w-24" }} />
      </Navbar>
      <div className="h-12 border-b border-neutral-200 px-6 flex items-center gap-2">
        <Navbar2Box  />
        <Navbar2Box />
        <Navbar2Box />
        <FlexSpacer />
        <Navbar2Box extraClass="!rounded w-48"/>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="min-w-full">


          <RowContainer extraClass="!h-10 !bg-neutral-100 sticky top-0 ">
          <RowData extraClass="m-none !w-12 !bg-neutral-200" />
            <RowData extraClass="!w-48 m-none !w-12 !bg-neutral-200" />
            <RowData extraClass="!w-40 m-none !w-12 !bg-neutral-200" />
            <RowData extraClass="!bg-neutral-200" />
            <RowData extraClass="!bg-neutral-200"  />
            <RowData extraClass="!w-24 !bg-neutral-200 m-none !w-12 !bg-neutral-200 "/>
            <FlexSpacer />
            <RowData extraClass="!w-20 !h-6 !bg-neutral-200 "  />
          </RowContainer>

          <Row />
          <Row />
          <Row />
          <Row />
          <Row />
        </div>


      </div>

      <div className="h-12 border-t border-neutral-200 flex items-center justify-between px-6">
        <RowData extraClass="!m-0" />

        <div className="flex gap-2">
          <FooterBox  />
          <FooterBox extraClass="!bg-neutral-200" />
          <FooterBox />
          <FooterBox />
          <FooterBox />
        </div>

      </div>
      

    </Container>

  )
}

export default DataTable