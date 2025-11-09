import { ReactNode } from "react";
import { ServiceCard } from "./components";
import onlineReception from "../../../../assets/images/online-reception.svg";
import Emergency from "../../../../assets/images/emergency.svg";
import CancerTreatment from "../../../../assets/images/cancer-treatment.svg";
import styled from "styled-components";

interface ServiceListProps {
    className?: string;
}

const ServiceListContainer: React.FC<ServiceListProps> = ({
    className,
}): ReactNode => {
    return (
        <ul className={className}>
            <ServiceCard icon={onlineReception} title="Онлайн приём" />
            <ServiceCard icon={Emergency} title="Экстренный случай" />
            <ServiceCard icon={CancerTreatment} title="Лечение рака" />
        </ul>
    );
};

const ServiceList: React.FC<ServiceListProps> = styled(ServiceListContainer)`
    display: flex;
    gap: 30px;

    @media (max-width: 768px) {
        flex-direction: column;
        margin: 0 24px 62px;
    }
`;

export default ServiceList;
