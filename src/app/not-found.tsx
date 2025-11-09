"use client";

import { ReactNode } from "react";
import { Title } from "../components";
import Link from "next/link";
import styled from "styled-components";

interface NotFoundProps {
    className?: string;
}

const NotFoundContainer: React.FC<NotFoundProps> = ({
    className,
}): ReactNode => {
    return (
        <div className={className}>
            <Title>404</Title>
            <p>Page not found</p>
            <Link href="/">← Back to home</Link>
        </div>
    );
};

const NotFound: React.FC<NotFoundProps> = styled(NotFoundContainer)`
    position: absolute;
    top: 0;
    left: 0;
    background-color: #fff;
    width: 100vw;
    text-align: center;
    padding-top: 30vh;
`;

export default NotFound;
