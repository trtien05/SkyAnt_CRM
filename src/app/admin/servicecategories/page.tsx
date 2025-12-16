'use client';

import ServiceCategoryList from "./components/ServiceCategoryList";
import { ServiceCategoryProvider } from "./providers/service-category-provider";


export default function ServicesPage() {

    return (
        <div style={{ padding: 24 }}>
            <ServiceCategoryProvider>
                <ServiceCategoryList />
            </ServiceCategoryProvider>
        </div>
    );
} 