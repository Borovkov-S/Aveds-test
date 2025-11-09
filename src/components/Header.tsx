"use client";

import Image from "next/image";
import logo from "../assets/images/logo.svg";
import { ReactNode, useEffect, useState } from "react";
import { useModal } from "../context/modal-context";
import { useRouter, usePathname } from "next/navigation";
import { PAGES } from "../config/pages.config";
import styled from "styled-components";
import Link from "next/link";
import { Button } from "./Button";

interface HeaderProps {
    className?: string;
}

const HeaderContainer: React.FC<HeaderProps> = ({ className }): ReactNode => {
    const { openModal } = useModal();
    const router = useRouter();
    const pathname = usePathname();
    const [isUser, setIsUser] = useState<string | null>(null);


    //Проверка на наличие авторизации для выбора отображения кнопки
    useEffect(() => {
        const userData = localStorage.getItem("userData");
        setIsUser(userData);
    }, [pathname]);

    const onLogout = () => {
        localStorage.removeItem("userData");
        router.push(PAGES.HOME);
    };

    return (
        <header className={className}>
            <Image
                src={logo}
                alt="Logo"
                priority
                onClick={() => router.push(PAGES.HOME)}
            />
            <div>
                <Link href={PAGES.CONTACTS} className="contacts-link">
                    Контакты
                </Link>
                {isUser ? (
                    <button
                        type="button"
                        className="button-login"
                        onClick={onLogout}
                    >
                        Выйти
                    </button>
                ) : (
                    <button
                        type="button"
                        className="button-login"
                        onClick={openModal}
                    >
                        Войти
                    </button>
                )}
            </div>
        </header>
    );
};

export const Header = styled(HeaderContainer)`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 80px;
    border-bottom: 1px solid #000;
    padding-inline: 70px;

    @media (max-width: 768px) {
        padding-inline: 10px;
    }

    img {
        cursor: pointer;
    }

    .button-login {
        font-size: 20px;
        border: 2px solid #ff685b;
        color: #ff685b;
        border-radius: 7px;
        padding: 8px 60px;
        font-weight: 500;
        line-height: 100%;
        letter-spacing: 0%;
        cursor: pointer;

        @media (max-width: 768px) {
            padding: 6px 20px;
        }
    }

    .contacts-link {
        font-family: var(--font-open-sans);
        font-weight: 600;
        font-size: 15px;
        line-height: 24px;
        letter-spacing: 0.2;
        padding: 10px 60px;
        color: #737373;
        cursor: pointer;

        @media (max-width: 768px) {
            padding: 10px;
        }
    }
`;
