"use client";
import { Layout } from "antd";
import Sidebar from "@/components/Sidebar";
import AppHeader from "@/components/Header";
import { OrderProvider } from "@/context/OrderContext"; 
import { usePathname } from "next/navigation"; 

const { Content } = Layout;

export default function ShipmentLayout({ children }) {
    const pathname = usePathname(); 

    let selectedKey = "create";
    if (pathname === "/shipment/create") selectedKey = "create";
    else if (pathname === "/shipment/history") selectedKey = "track";

    return (
        <OrderProvider>
            <Layout style={{
                minHeight: "100vh"
            }}>
                <Sidebar selectedKey={selectedKey} /> 
                <Layout>
                    <AppHeader />
                    <Content style={{ padding: "24px", background: "var(--background)" }}>
                        {children}
                    </Content>
                </Layout>
            </Layout>
        </OrderProvider>
    );
}
