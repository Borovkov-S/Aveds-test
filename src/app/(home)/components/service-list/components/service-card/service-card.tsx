import { ReactNode } from "react";
import Image from "next/image";
import styled from "styled-components";

interface ServiceCardProps {
    className?: string;
    icon: string;
    title: string;
}

const ServiceCardContainer: React.FC<ServiceCardProps> = ({
    className,
    icon,
    title,
}): ReactNode => {
    return (
        <li className={className}>
            <Image src={icon} alt="" />
            <h5>{title}</h5>
            <div className="redline"></div>
            <p>Рыба текст</p>
        </li>
    );
};

const ServiceCard: React.FC<ServiceCardProps> = styled(ServiceCardContainer)`
    padding: 35px 40px;
    box-shadow: 0 13px 19px rgba(0, 0, 0, 0.07);
    width: 100%;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    row-gap: 20px;

    &:hover {
        scale: 1.01;
    }

    h5 {
        font-weight: 700;
    }

    .redline {
        width: 50px;
        height: 2px;
        background-color: #e74040;
    }

    p {
        line-height: 20px;
        color: #737373;
    }
`;

export default ServiceCard;
