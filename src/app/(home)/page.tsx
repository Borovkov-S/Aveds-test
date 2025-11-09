"use client";

import { ReactNode } from "react";
import { ServiceList, TopContent } from "./components";
import styled from "styled-components";

interface HomePageProps {
    className: string;
}

const HomeContainer: React.FC<HomePageProps> = ({ className }): ReactNode => {
    return (
        <main className={className}>
            <TopContent />
            <ServiceList />
        </main>
    );
};

const Home: React.FC<HomePageProps> = styled(HomeContainer)`
    max-width: 1046px;
    margin: 0 auto;

    @media (max-width: 1280px) {
        max-width: 100%;
        margin: 0 120px;
    }

    @media (max-width: 1024px) {
        margin: 0 50px;
    }

    @media (max-width: 768px) {
        margin: 0;
    }
`;

export default Home;
