import { createContext, ReactNode, useContext, useState } from "react";


interface ServiceCategoryProviderProps {
    page: number;
    setPage: (page: number) => void;
    activeType: 'personal' | 'business';
    setActiveType: (type: 'personal' | 'business') => void;
}

const ServiceCategoryContext = createContext<ServiceCategoryProviderProps | undefined>(undefined);

export function ServiceCategoryProvider({ children }: { children: ReactNode }) {
    const [page, setPage] = useState(1);
    const [activeType, setActiveType] = useState<'personal' | 'business'>('personal');

    const value = { page, setPage, activeType, setActiveType };
    return (
        <ServiceCategoryContext.Provider value={value}>
            {children}
        </ServiceCategoryContext.Provider>
    );
}
export function useServiceCategoryContext() {
    const context = useContext(ServiceCategoryContext);
    if (!context) {
        throw new Error("useServiceCategoryContext must be used within a ServiceCategoryProvider");
    }
    return context;
}