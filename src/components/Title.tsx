import styled from "styled-components";

interface TitleProps {
    variant?: "orange" | "transparent";
}

export const Title = styled.h1<TitleProps>`
    font-size: 58px;
    font-weight: 700;
    line-height: 80px;
    letter-spacing: 0.2;

    @media (max-width: 1024px) {
        font-size: 42px;
        line-height: 48px;
    }
    @media (max-width: 768px) {
        font-size: 28px;
        line-height: 39px;
    }
`;
