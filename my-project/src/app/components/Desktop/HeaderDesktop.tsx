import Link from "next/link";
import Nav from "./Nav";

export default function HeaderDesktop() {
    return (
        <header data-aos="fade-down" className="flex justify-around items-stretch w-full">
            <div className="flex justify-center items-center gap-10 bg-backgroundColor py-5 w-1/2">
                <h1 className="text-4xl font-Poppins font-semibold bg-gradient bg-clip-text text-transparent">Nullbank</h1>
                <Nav />
            </div>
            <div className="flex justify-center items-center bg-primaryColorDark py-5 w-1/2">
                <Link className="bg-grayColorLight rounded-lg py-2 px-7 delay-75 transition-all hover:delay-75 hover:ease-in-out hover:scale-[110%]" href={`#`} data-aos="fade-down">
                    <span className="text-base text-transparent uppercase font-Poppins font-medium bg-gradient bg-clip-text">Baixe o app</span>
                </Link>
            </div>
        </header>
    );
}