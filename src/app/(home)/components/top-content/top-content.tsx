import { Button } from "@/src/components";
import { Title } from "@/src/components";
import { ReactNode, useEffect, useState } from "react";
import { useModal } from "../../../../context/modal-context";
import { useRouter } from "next/navigation";
import styled from "styled-components";
import { PAGES } from "@/src/config/pages.config";

interface TopContentProps {
    className?: string;
}

const TopContentContainer: React.FC<TopContentProps> = ({
    className,
}): ReactNode => {
    const { openModal } = useModal();
    const router = useRouter();
    const [isUser, setIsUser] = useState<string | null>(null);

    //Проверка на наличие авторизованного пользователя для отрисовки кнопки
    useEffect(() => {
        const userData = localStorage.getItem("userData");
        setIsUser(userData);
    }, []);

    const onLogout = () => {
        localStorage.removeItem("userData");
        window.location.reload(); //Для изменения отрисовки кнопки в хедере. Не стал создавать контекст
        setIsUser(null);
    };

    return (
        <div className={className}>
            <Title>Место для получения медицинской помощи</Title>
            <div className="btn-box">
                {isUser ? (
                    <Button variant="orange" onClick={onLogout}>
                        Выйти
                    </Button>
                ) : (
                    <Button variant="orange" onClick={openModal}>
                        Войти
                    </Button>
                )}
                <Button
                    variant="transparent"
                    onClick={() => router.push(PAGES.CONTACTS)}
                >
                    Контакты
                </Button>
            </div>
        </div>
    );
};

const TopContent: React.FC<TopContentProps> = styled(TopContentContainer)`
    margin: 96.5px 0;

    h1 {
        margin-bottom: 35px;

        @media (max-width: 768px) {
            height: 89px;
        }
    }

    .btn-box {
        display: flex;
        column-gap: 10px;
    }

    @media (max-width: 768px) {
        padding-block: 18.5px;
        margin: 37px 10px 11px;
    }
`;

export default TopContent;
