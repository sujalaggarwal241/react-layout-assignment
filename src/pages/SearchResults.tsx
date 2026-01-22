import type { PropsWithChildren } from "react"
import Container from "../components/Container"
import FlexSpacer from "../components/FlexSpacer"

const Header = (props: PropsWithChildren) => {
  return <div className="border-b border-neutral-200 px-6 py-4">
    {props.children}
  </div>
}

const ResultsContainer = (props: PropsWithChildren) => {
  return (
    <div className="flex-1 overflow-auto px-6 py-4">
      <div className="max-w-2xl ml-32">
        <div className="h-4 w-48 bg-neutral-200 rounded mb-6"></div>
          {props.children}
      </div>
    </div>
  )
}
const SearchPill = (props? : {extraClass?: string}) => {
  return ( 
    <div className={`h-5 w-14 bg-neutral-200 rounded ${props?.extraClass}`} ></div>
  )
}

const SearchResult = () => {
  return (
    <div className="mb-8">
      <div className="h-3 w-64 bg-neutral-100 rounded mb-1"></div>
      <div className="h-5 w-96 bg-neutral-300 rounded mb-2"></div>
      <div className="h-4 w-full bg-neutral-100 rounded mb-1"></div>
      <div className="h-4 w-3/4 bg-neutral-100 rounded"></div>
    </div>
  )
}

const SearchResults = () => {
  return (
    <Container>
      <Header>
      <div className="flex items-center gap-6">
        <div className="h-8 w-24 bg-neutral-300 rounded"></div>
        <div className="h-12 flex-1 max-w-2xl bg-neutral-100 rounded-full border border-neutral-300"></div>
        <FlexSpacer />
        <div className="h-8 w-8 bg-neutral-200 rounded"></div>
        <div className="h-8 w-8 bg-neutral-200 rounded-full"></div>
      </div>

      <div className="flex gap-6 mt-4 ml-32">
        <SearchPill extraClass="!bg-neutral-900 !w-12" />
        <SearchPill extraClass="!w-16" />
        <SearchPill extraClass="!w-14" />
        <SearchPill extraClass="!w-12" />
        <SearchPill extraClass="!w-10" />
      </div>
      </Header>

      <ResultsContainer>
        <SearchResult />
        <SearchResult />
        <SearchResult />
        <SearchResult />
      </ResultsContainer>


    </Container>
  )
}

export default SearchResults