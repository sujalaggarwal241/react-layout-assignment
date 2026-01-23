import { Link } from "react-router-dom"

export default function Home() {
    return (
        <div className="flex flex-col p-4">
        <Link className="underline" to="/threecolumnfeed">3 Column Feed</Link>
        <Link className="underline" to="/sidebarcontent">Sidebar + Content</Link>
        <Link className="underline" to="/datatable">Data Table</Link>
        <Link className="underline" to="/kanbanboard">Kanban Board</Link>
        <Link className="underline" to="/dashboardkpi">DashBoard KPI</Link>
        <Link className="underline" to="/searchresults">Search Results</Link>
        <Link className="underline" to="/videoplayer">Video Player</Link>
        <Link className="underline" to="/livescore">Live Score</Link>
        <Link className="underline" to="/filtergrid">Filter Grid</Link>
        <Link className="underline" to="/crmrecord">CRM record</Link>
        <Link className="underline" to="/messenger">Messenger</Link>
        <Link className="underline" to="/ecommerce">E-Commerce</Link>
        <Link className="underline" to="/maplistsplit">Map + List Split</Link>
        <Link className="underline" to="/settings">Settings</Link>
        
        </div>
    )
}