"use client";

import { Button, Title } from "@/src/components";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PAGES } from "@/src/config/pages.config";
import styled from "styled-components";

interface ProfileProps {
    className?: string;
}

interface User {
    id: string;
    name: string;
}

const ProfilePageContainer: React.FC<ProfileProps> = ({
    className,
}): ReactNode => {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    //Сбор данных об авторизованном пользователе
    useEffect(() => {
        const storedData = localStorage.getItem("userData");
        if (storedData) {
            setUser(JSON.parse(storedData));
        }
        setIsLoading(false);
    }, []);

    //При переходе на страницу через прямой ввод URL без авторизации кидает на главную
    useEffect(() => {
        if (!isLoading && (!user || !user.id)) {
            router.push(PAGES.NOT_FOUND);
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return <div>Загрузка...</div>;
    }

    const onLogout = () => {
        localStorage.removeItem("userData");
        router.push(PAGES.HOME);
    };

    return (
        <div className={className}>
            <Title>Привет, {user.name.split(" ")[0]}</Title>
            <div className="btn-box">
                <Button variant="orange" onClick={onLogout}>
                    Выйти из аккаунта
                </Button>
                <Button
                    variant="transparent"
                    onClick={() => router.push(PAGES.CONTACTS)}
                >
                    Перейти в контакты
                </Button>
            </div>
        </div>
    );
};

const ProfilePage = styled(ProfilePageContainer)`
    max-width: 1045px;
    margin: 80px auto 0;
    padding-block: 61px;

    @media (max-width: 1280px) {
        margin: 80px 20px 0;
    }

    .btn-box {
        margin-top: 26px;
        display: flex;
        column-gap: 10px;
    }
`;

export default ProfilePage;
