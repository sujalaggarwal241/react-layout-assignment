import { BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "./Home"
import Navbar from "./components/Navbar"
import Calender from "./pages/Calender"
import ThreeColumnFeed from "./pages/ThreeColumnFeed"
import SidebarContent from "./pages/SidebarContent"
import DataTable from "./pages/DataTable"
import KanbanBoard from "./pages/KanbanBoard"
import DashboardKpi from "./pages/DashboardKpi"
import SearchResults from "./pages/SearchResults"
import { VideoPlayer } from "./pages/VideoPlayer"
import { LiveScore } from "./pages/LiveScore"
import FilterGrid from "./pages/FilterGrid"
import CrmRecordDetail from "./pages/CrmRecordDetail"
import Messenger from "./pages/Messenger"
import ECommerce from "./pages/ECommerce"
import MapListSplit from "./pages/MapListSplit"
import Settings from "./pages/Settings"



function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/navbar" element={<Navbar/>}/>
      <Route path="/calender" element={<Calender/>}/>
      <Route path="/threecolumnfeed" element={<ThreeColumnFeed/>}/>
      <Route path="/sidebarcontent" element={<SidebarContent/>}/>
      <Route path="/datatable" element={<DataTable/>} />
      <Route path="/kanbanboard" element={<KanbanBoard/>} />
      <Route path="/dashboardkpi" element={<DashboardKpi/>}/>
      <Route path="/searchresults" element={<SearchResults/>} />
      <Route path="/videoplayer" element={<VideoPlayer/>} />
      <Route path='/livescore' element={<LiveScore/>} />
      <Route path='/filtergrid' element={<FilterGrid/>} />
      <Route path="/crmrecord" element={<CrmRecordDetail/>} />
      <Route path='/messenger' element={<Messenger/>} />
      <Route path='/ecommerce' element={<ECommerce/>} />
      <Route path="/maplistsplit" element={<MapListSplit/>} />
      <Route path="/settings" element={<Settings/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
