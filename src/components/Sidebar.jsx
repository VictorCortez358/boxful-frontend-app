import React, { useState, useEffect } from "react";
import { Button, Flex, Layout, Typography, Drawer, Menu } from "antd";
import Image from "next/image";
import { FileSearchOutlined, PlusOutlined, MenuOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
const { Sider } = Layout;
const { Title } = Typography;

const Sidebar = ({ selectedKey }) => {
    const router = useRouter();
    const [isMobile, setIsMobile] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const menuItems = [
        {
            key: "create",
            icon: <PlusOutlined />,
            label: "Crear envío",
            onClick: () => {
                setDrawerOpen(false);
                router.push("/shipment/create");
            },
        },
        {
            key: "track",
            icon: <FileSearchOutlined />,
            label: "Rastrear envío",
            onClick: () => {
                setDrawerOpen(false);
                router.push("/shipment/history");
            },
        },
    ];

    if (isMobile) {
        return (
            <div style={{ padding: 16, borderBottom: "1px solid #EDEDED", background: "var(--background)" }}>
                <Flex align="center" justify="space-between">
                    <Flex align="center" gap="small">
                        <Image src="/IconoBoxful.svg" alt="Logo" width={40} height={40} />
                        <Title level={4} style={{ color: "#FF3401", fontWeight: "bold", margin: 0 }}>
                            Boxful
                        </Title>
                    </Flex>
                    <Button
                        icon={<MenuOutlined />}
                        type="text"
                        onClick={() => setDrawerOpen(true)}
                    />
                </Flex>
                <Drawer
                    title="Menú"
                    placement="left"
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                >
                    <Menu
                        mode="inline"
                        selectedKeys={[selectedKey]}
                        items={menuItems}
                        onClick={({ key }) => menuItems.find(i => i.key === key)?.onClick()}
                    />
                </Drawer>
            </div>
        );
    }

    return (
        <Sider
            width="15%"
            style={{
                background: "var(--background)",
                borderRight: "1px solid #EDEDED",
                display: "flex",
                flexDirection: "column",
                padding: "16px 16px",
            }}
        >
            <Flex vertical gap={8}>
                <Flex align="center" justify="center" gap="small">
                    <Image src="/IconoBoxful.svg" alt="Logo" width={40} height={40} />
                    <Title level={3} style={{ color: "#FF3401", fontWeight: "bold" }}>
                        Boxful
                    </Title>
                </Flex>
                <Button
                    type={selectedKey === "create" ? "primary" : "default"}
                    icon={<PlusOutlined />}
                    block
                    style={{ marginBottom: 8, marginTop: 16 }}
                    onClick={() => router.push("/shipment/create")}
                >
                    Crear envío
                </Button>
                <Button
                    type={selectedKey === "track" ? "primary" : "default"}
                    icon={<FileSearchOutlined />}
                    block
                    onClick={() => router.push("/shipment/history")}
                >
                    Rastrear envío
                </Button>
            </Flex>
        </Sider>
    );
};
export default Sidebar;
