import FlexSpacer from "../components/FlexSpacer"
import Navbar from "../components/Navbar"
const LeftBox = () => {
    return (
        <div className="h-10 bg-neutral-100 rounded"></div>
    )
}
const CenterBox = (props : { height : string }) => {
    return (
        <div className={`h-${props.height} bg-neutral-100 rounded border border-neutral-200`}></div>
    )
}

const RightBox = () => {
    return (
        <div className="h-48 bg-neutral-100 rounded-xl" ></div>
    )
}


const ThreeColumnFeed = () => {
  return (
    <div className="flex-1 overflow-hidden h-screen">
        <div className="flex h-full">
            <div className="w-64 border-r border-neutral-200 p-4 flex flex-col gap-2">
                <LeftBox />
                <LeftBox />
                <LeftBox />
                <LeftBox />
                <LeftBox />
                <FlexSpacer />
                <div className="h-12 bg-neutral-900 rounded"></div>

            </div>
            <div className="flex-1 border-r border-neutral-200 flex flex-col">
                <Navbar />
                <div className="flex-1 p-4 flex flex-col gap-4 overflow-auto">
                    <CenterBox {... { height : "40"} }/>
                    <CenterBox {... { height : "40"} }/>
                    <CenterBox {... { height : "40"} }/>
                </div>
            </div>
            <div className="w-80 p-4 flex flex-col gap-4" >
                <div className="h-10 bg-neutral-100 rounded-full"></div>
                <RightBox />
                <RightBox />
            </div>
        </div>
    </div>
  )
}

export default ThreeColumnFeed