import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup, SidebarGroupContent,
    SidebarHeader,SidebarGroupLabel,SidebarMenu,SidebarMenuItem,SidebarMenuButton
} from "@/components/ui/sidebar"
import { Calendar, Home, User, Search, Settings,Star } from "lucide-react"
import {Link} from "react-router-dom";
const items = [
    {
        title: "Home",
        url: "",
        icon: Home,
    },
    {
        title: "Users",
        url: "users",
        icon: User,
    },
    {
        title: "Posts",
        url: "posts",
        icon: Star,
    },
    {
        title: "Calendar",
        url: "#",
        icon: Calendar,
    },
    {
        title: "Search",
        url: "#",
        icon: Search,
    },
    {
        title: "Settings",
        url: "#",
        icon: Settings,
    },
]

export function AppSidebar() {
    return (
        <Sidebar  side="right">
            <SidebarHeader>My SideBar</SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link to={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}