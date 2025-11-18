import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Navbar from "@/components/navbar.tsx";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className={'p-2 w-full'}>
                <Navbar>
                    <SidebarTrigger />
                </Navbar>
                <Outlet />   {/* اینجا صفحات inject می‌شوند */}
            </main>
        </SidebarProvider>
    )
}