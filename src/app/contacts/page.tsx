"use client";

import { Title } from "@/src/components";
import { ReactNode } from "react";
import styled from "styled-components";

interface ContactsPageProps {
    className?: string;
}

const ContactsPageContainer: React.FC<ContactsPageProps> = ({
    className,
}): ReactNode => {
    return (
        <div className={className}>
            <Title>Контакты</Title>
        </div>
    );
};

const ContactsPage = styled(ContactsPageContainer)`
    max-width: 1045px;
    margin: 80px auto 0;
    padding-block: 100px;

    @media (max-width: 768px) {
        margin: 30px 0 0 30px;
    }
`;

export default ContactsPage;
