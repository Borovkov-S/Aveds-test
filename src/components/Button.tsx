import styled from "styled-components";

interface ButtonProps {
    variant: "orange" | "transparent";
}

export const Button = styled.button<ButtonProps>`
    border-radius: 5px;
    padding: 15px 40px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.2px;

    background-color: ${({ variant }) =>
        variant === "orange" ? "#FF685B" : "transparent"};
    color: ${({ variant }) => (variant === "orange" ? "#fff" : "#FF685B")};
    border: ${({ variant }) =>
        variant === "transparent" ? "1px solid #FF685B" : "none"};
`;
