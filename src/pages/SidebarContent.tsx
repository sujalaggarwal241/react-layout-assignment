import Navbar from "../components/Navbar"
import FlexSpacer from "../components/FlexSpacer"

const SideBarBox = () => {
	return (
		<div className="h-10 bg-neutral-100 rounded"></div>
	)
}
const NavbarBox = () => {
	return (
		<div className={`h-8 w-8 bg-neutral-200 rounded`}></div>
	)
}

const RightBox = () => {
	return (
		<div className="h-12 border-b border-neutral-100 flex items-center gap-3 px-2"><div className="w-5 h-5 bg-neutral-200 rounded"></div><div className="w-5 h-5 bg-neutral-200 rounded"></div><div className="w-32 h-4 bg-neutral-200 rounded"></div><div className="flex-1 h-4 bg-neutral-100 rounded"></div><div className="w-16 h-4 bg-neutral-100 rounded"></div></div>
	)
}


const SidebarContent = () => {
	return (
		<div className="flex-1 overflow-hidden h-screen">
			<div className="flex h-full">
				<div className="w-64 border-r border-neutral-200 flex flex-col">
					<div className="h-12 bg-neutral-900 rounded m-4" ></div>
					<div className="flex-1 p-4 pt-0 flex flex-col gap-1">
						<SideBarBox />
						<SideBarBox />
						<SideBarBox />
						<SideBarBox />
						<div className="h-px bg-neutral-200 my-2"></div>
						<SideBarBox />
						<SideBarBox />
					</div>
				</div>
				<div className="flex flex-1 flex-col">

					<Navbar >
						<NavbarBox />
						<NavbarBox />
						<FlexSpacer />
						<div className="h-8 w-64 bg-neutral-100 rounded"> </div>
					</Navbar>

					<div className="flex-1 p-4 flex flex-col gap-0 overflow-auto">
						<RightBox />
						<RightBox />
						<RightBox />
						<RightBox />
						<RightBox />
						<RightBox />
						<RightBox />
						<RightBox />
					</div>

				</div>

			</div>
		</div>
	)
}

export default SidebarContent