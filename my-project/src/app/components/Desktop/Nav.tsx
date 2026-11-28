"use client";
import { NavigationMenu } from "@primereact/ui/navigationmenu";
import { Menu } from "@primereact/ui/menu";
import { FaArrowUp } from "react-icons/fa";

export default function Nav() {
    return (
        <NavigationMenu>
            <Menu.Root>
                <Menu.Trigger className={"text-grayColorExtra text-base font-Poppins font-normal hover:text-primaryColorMain group hover:bg-grayColorMedium data-[open]:bg-grayColorMedium data-[open]:text-primaryColorMain"}>
                    O Nullbank 
                    <FaArrowUp className={`rotate-45 transition-all delay-75 group-hover:rotate-180 group-data-[open]:rotate-180`} />
                </Menu.Trigger>
                <Menu.Portal>
                    <Menu.Positioner>
                        <Menu.Popup className={`bg-grayColorMedium border-none`}>
                            <Menu.List>
                                <Menu.Group>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Sobre</Menu.Item>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Blog</Menu.Item>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Comunidade</Menu.Item>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Investidores</Menu.Item>
                                </Menu.Group>
                            </Menu.List>
                        </Menu.Popup>
                    </Menu.Positioner>
                </Menu.Portal>
            </Menu.Root>
            <Menu.Root>
                <Menu.Trigger className={"text-grayColorExtra text-base font-Poppins font-normal hover:text-primaryColorMain group hover:bg-grayColorMedium data-[open]:bg-grayColorMedium data-[open]:text-primaryColorMain"}>
                    Para você 
                    <FaArrowUp className={`rotate-45 transition-all delay-75 group-hover:rotate-180 group-data-[open]:rotate-180`} />
                </Menu.Trigger>
                <Menu.Portal>
                    <Menu.Positioner>
                        <Menu.Popup className={`bg-grayColorMedium border-none`}>
                            <Menu.List>
                                <Menu.Group>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Pix</Menu.Item>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Cartões</Menu.Item>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>App</Menu.Item>
                                    <Menu.Item className={`text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain hover:bg-gray-200`}>Seguros</Menu.Item>
                                </Menu.Group>
                            </Menu.List>
                        </Menu.Popup>
                    </Menu.Positioner>
                </Menu.Portal>
            </Menu.Root>
            <Menu.Root>
                <Menu.Trigger className={"text-grayColorExtra text-base font-Poppins font-normal bg-transparent hover:text-primaryColorMain group hover:bg-grayColorMedium"}>Perguntas</Menu.Trigger>
            </Menu.Root>
        </NavigationMenu>
    );
}