import { Flex, Layout, Typography, Button } from "antd";
import { usePathname, useRouter } from "next/navigation";
import { LogoutOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react"; 
const { Header } = Layout;

const AppHeader = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState(null); 

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []); 

    let title = "Crear Orden";
    if (pathname === "/shipment/create") title = "Crear Orden";
    else if (pathname === "/shipment/history") title = "Mis Envíos";

    const handleLogout = () => {
        localStorage.removeItem("user");
        document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        router.push("/auth/login");
    };

    return (
        <Header
            style={{
                background: "#FFFFFF",
                borderBottom: "1px solid #F2EEE6",
                display: "flex",
                padding: "12px 24px",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            <Typography.Title level={5} style={{ margin: 0 }}>
                {title}
            </Typography.Title>
            <Flex align="center" justify="center" gap="small">
                {user && (
                    <Typography.Title level={5} style={{ margin: 0 }}>
                        {user.firstName}
                    </Typography.Title>
                )}
                <Button type="default" onClick={handleLogout} icon={<LogoutOutlined />} />
            </Flex>
        </Header>
    );
};

export default AppHeader;