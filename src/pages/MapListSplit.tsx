import Container from "../components/Container"
import Navbar from "../components/Navbar"
import FlexSpacer from "../components/FlexSpacer"


const Option = () => {
  return <div className="h-8 w-24 rounded-full bg-neutral-100"></div>
}

const Card = () => {
  return (
    <div className="flex gap-4 p-2 rounded-xl hover:bg-neutral-50"> 
      <div className="w-72 h-48 bg-neutral-200 rounded-xl shrink-0"></div>
      <div className="flex-1 flex flex-col gap-2 py-2 ">
        <div className="h-4 w-32 bg-neutral-200 rounded"></div>
        <div className="h-6 w-3/4 bg-neutral-200 rounded"></div>
        <div className="h-4 w-1/2 bg-neutral-200 rounded"></div>
        <FlexSpacer />
        <div className="h-6 w-32 bg-neutral-300 rounded"></div>
      </div>
    </div>
  )
}

type PillProps = {
  left?: number
  right?: number
  top?: number
  bottom?: number
}

const Pill = ({ left, right, top, bottom }: PillProps) => {
  return (
    <div
      style={{
        left,
        right,
        top,
        bottom,
      }}
      className="absolute px-3 h-8 bg-white rounded-full shadow"
    />
  )
}

const MapListSplit = () => {
  return (
    <Container>
      <Navbar>
        <div className="h-8 w-32 bg-neutral-900 rounded"></div>
        <div className="h-10 flex-1 max-w-2xl bg-neutral-100 rounded-full"></div>
        <FlexSpacer />
        <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
      </Navbar>

      <div className="flex flex-1 overflow-auto">
        <div className="w-1/2 flex flex-col">
          <Navbar>  
            <Option />
            <Option />
            <Option />
          </Navbar>
          <div className="flex-1 p-4 flex flex-col gap-4 overflow-auto">
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          
        </div>
        </div>
        <div className="w-1/2 bg-neutral-200 relative">
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div className="h-10 w-10 bg-white rounded shadow"></div>
            <div className="h-10 w-10 bg-white rounded shadow"></div>
          </div>

          <Pill left={128} top={80} />
          <Pill right={176} top={160} />
          <Pill left={176} bottom={128} />
          <Pill right={128} bottom={80} />
        </div>
        
      </div>

      
    </Container>
  )
}

export default MapListSplit