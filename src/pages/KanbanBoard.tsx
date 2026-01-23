import type { PropsWithChildren } from "react"
import Container from "../components/Container"
import FlexSpacer from "../components/FlexSpacer"
import Navbar from "../components/Navbar"


const ProfileCircle = () => {
  return <div className="h-8 w-8 bg-neutral-300 rounded-full border-2 border-white"></div>
}

const Card = () => {
  return (
    <div className="bg-white rounded-lg p-3 shadow-sm flex flex-col gap-2">
      <div className="h-4 w-full bg-neutral-200 rounded"></div>
        <div className="h-4 w-3/4 bg-neutral-100 rounded"></div>
        <div className="flex justify-between items-center mt-2">
          <div className="flex gap-1">
            <div className="h-5 w-12 bg-neutral-200 rounded"></div>
        </div>
        <div className="h-6 w-6 bg-neutral-200 rounded-full"></div>
      </div>
    </div>
  )
}

const CardContainer = (props : PropsWithChildren) => {
  return (
    <div className="w-72 shrink-0 bg-neutral-200 rounded-xl p-3 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="h-5 w-24 bg-neutral-400 rounded"></div>
        <div className="h-5 w-6 bg-neutral-400 rounded"></div>
      </div>
      <div className="flex-1 flex flex-col gap-2">
        {props.children}
      </div>
      <div className="h-8 w-full bg-neutral-300 rounded mt-2"></div>
    </div>

  )
}

const KanbanBoard = () => {
  return (
    <Container>
      <Navbar>
        <div className="h-6 w-48 bg-neutral-200 rounded"></div>
        <FlexSpacer />
        <div className="flex -space-x-2">
          <ProfileCircle />
          <ProfileCircle />
          <ProfileCircle />
          <ProfileCircle />
        </div>
        <div className="h-8 w-24 bg-neutral-100 rounded"></div>
      </Navbar>

      <div className="flex-1 p-6 flex gap-4 overflow-x-auto bg-neutral-100">
        <CardContainer>
          <Card />
          <Card />
          <Card />
        </CardContainer>
        <CardContainer>
          <Card />
          <Card />
          <Card />
          <Card />
        </CardContainer>
        <CardContainer>
          <Card />
          <Card />
        </CardContainer>
        <CardContainer>
          <Card />
          <Card />
          <Card />
        </CardContainer>
        <CardContainer>
          <Card />
          <Card />
          <Card />
        </CardContainer>
      </div>

    </Container>
  )
}

export default KanbanBoard