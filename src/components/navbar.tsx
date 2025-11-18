import {ModeToggle} from "@/components/mode-toggle.tsx";
import type {ReactNode} from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {Link} from "react-router-dom";
import {Button} from "@/components/ui/button.tsx";


function Navbar({children}: {children: ReactNode}) {
    return (
        <div className={'flex items-center justify-between w-full bg-secondary p-2 rounded-md shadow-lg mb-2'}>
            <div>{children}</div>
            <div className={'flex items-center'}>
                <Avatar className={'ml-2'}>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <Link to={'/dashboard'} className={'ml-2'}>
                    <Button>Dashboard</Button>
                </Link>
                <ModeToggle/>
            </div>
        </div>
    );
}

export default Navbar;