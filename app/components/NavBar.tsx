import Link from "next/link"
import { Logo } from "./Logo"

export const NavBar = () => {
    return (
        <nav className="bg-gray-900 opacity-85 z-100 p-4 fixed w-full">
            <div className="container mx-auto flex justify-between items-center">
                <Link href={"/"} className="text-yellow-400 hover:text-yellow-600 duration-300 ease-in-out flex items-center space-x-2">
                    <Logo />
                    <span className="font-bold">Minha Prefeitura Bahia</span>
                </Link>
            </div>
        </nav>
    )
}