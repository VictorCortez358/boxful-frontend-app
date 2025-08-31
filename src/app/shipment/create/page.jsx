'use client'
import ShipmentForm from "@/components/ShipmentForm";
import { Layout, Card, Typography } from "antd";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function CreateShipmentPage() {
    return (
            <Content style={{ margin: "10px 10px"}}>
                <Title level={4} style={{ marginBottom: 8 }}>Crea una orden</Title>
                <Text>
                    Dale una ventaja competitiva a tu negocio con entregas <b>el mismo día</b> (Área Metropolitana) y <b>el día siguiente</b> a nivel nacional.
                </Text>
                <Card
                    style={{ marginTop: 32, borderRadius: 12,  }}
                >
                    <Title level={5} style={{ marginBottom: 16 }}>
                        Completa los datos
                    </Title>
                    <ShipmentForm />
                </Card>
            </Content>
    );
}
