"use client";
import { useModal } from "../context/modal-context";
import { Button } from "./Button";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import users from "../USERS.json";
import { PAGES } from "../config/pages.config";
import styled from "styled-components";

interface modalProps {
    className?: string;
}

interface FormProps {
    login: string;
    password: string;
}

const ModalContainer: React.FC<modalProps> = ({ className }) => {
    const { isOpen, closeModal } = useModal();
    const [formData, setFormData] = useState<FormProps>({
        login: "",
        password: "",
    });
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const router = useRouter();
    const overlayRef = useRef(null);

    //При клике на фон - закрывается модалка
    useEffect(() => {
        document.addEventListener("click", ({ target }) => {
            if (target === overlayRef.current) {
                closeModal();
            }
        });
    }, [overlayRef, closeModal]);

    //Обновление данных формы при вводе
    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
        setErrorMessage(null);
    };

    //Валидация формы АВТОРИЗАЦИИ 
    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        const { login, password } = formData;

        if (!login) {
            setErrorMessage("Заполните Логин");
            return;
        }

        if (!password) {
            setErrorMessage("Заполните Пароль");
            return;
        }

        if (!users.some((user) => user.login === login)) {
            setErrorMessage("Пользователя с данным логином не существует");
            return;
        }

        const user = users.find(
            (user) => user.login === login && user.password === password
        );

        if (!user) {
            setErrorMessage("Неверный пароль");
        } else {
            localStorage.setItem(
                "userData",
                JSON.stringify({
                    login: user.login,
                    name: user.name,
                    id: user.id,
                })
            );
            setFormData({ login: "", password: "" });
            router.push(PAGES.PROFILE(login));
            closeModal();
        }
    };

    if (!isOpen) return null;

    return (
        <div className={className} ref={overlayRef}>
            <div className="modal">
                <form onSubmit={handleSubmit}>
                    <div className="input-box">
                        <input
                            type="text"
                            name="login"
                            value={formData.login}
                            onChange={handleChange}
                            placeholder="Login"
                        />
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                        />
                    </div>
                    {errorMessage && (
                        <p className="error-message">{errorMessage}</p>
                    )}
                    <div className="btn-box">
                        <Button variant="transparent" onClick={closeModal}>
                            Назад
                        </Button>
                        <Button variant="orange">Войти</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const Modal: React.FC<modalProps> = styled(ModalContainer)`
    position: absolute;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(48, 48, 48, 0.6);
    backdrop-filter: blur(10px);

    .modal {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        margin-top: 200px;
        padding: 50px 100px;
        width: 100%;
        max-width: 600px;
        background-color: #fff;
        border-radius: 10px;

        @media (max-width: 768px) {
            margin-top: 100px;
            padding: 50px 10px;
        }

        form {
            display: flex;
            flex-direction: column;
            align-items: center;
            row-gap: 30px;

            @media (max-width: 768px) {
                max-width: 400px;
                margin: 0 auto;
            }

            .input-box {
                display: flex;
                flex-direction: column;
                row-gap: 20px;
                width: 100%;

                input {
                    border: 1px solid #000;
                    padding: 10px 5px;
                    border-radius: 7px;
                }
            }

            .error-message {
                color: red;
            }

            .btn-box {
                width: 100%;
                display: flex;
                justify-content: space-around;
            }
        }
    }
`;
