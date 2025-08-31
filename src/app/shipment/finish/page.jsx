'use client'
import { Card, Typography, Button, Row, Col, Layout, message, Modal } from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useOrder } from "@/context/OrderContext";
import axios from "axios";

const { Content } = Layout;
const { Title, Text } = Typography;

const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
};

export default function FinishShipmentPage() {
    const router = useRouter();
    const [products, setProducts] = useState([]);
    const { order } = useOrder();
    const [loading, setLoading] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleAddProduct = (product) => {
        setProducts([...products, product]);
    };

    const handleRemoveProduct = (index) => {
        setProducts(products.filter((_, idx) => idx !== index));
    };

    const handleSubmit = async () => {
        if (!order) {
            messageApi.error("No hay información de la orden.");
            return;
        }
        if (products.length === 0) {
            messageApi.error("Agrega al menos un producto.");
            return;
        }

        const parsedProducts = products.map(product => ({
            ...product,
            length: product.length ? Number(product.length) : product.length,
            height: product.height ? Number(product.height) : product.height,
            width: product.width ? Number(product.width) : product.width,
            weight: product.weight ? Number(product.weight) : product.weight,
        }));

        const dto = {
            pickupAddress: order.pickupAddress,
            scheduledDate: order.scheduledDate,
            destinationAddress: order.recipientAddress,
            destinationFirstName: order.firstName,
            destinationLastName: order.lastName,
            destinationEmail: order.email,
            destinationPhoneNumber: order.phone,
            department: order.department,
            municipality: order.municipality,
            referencePoint: order.referencePoint,
            instructions: order.instructions,
            products: parsedProducts,
        };

        setLoading(true);
        try {
            const token = getCookie("token");
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, dto, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (response.status === 201) {
                Modal.success({
                    title: "Éxito",
                    content: "Orden creada exitosamente.",
                    centered: true,
                    onOk: () => {
                        router.push("/shipment/history");
                    },
                });
            } else {
                messageApi.error("Error al crear la orden.");
            }
        } catch (err) {
            messageApi.error("Error de red.");
        } finally {
            setLoading(false);
        }
    };

    const editProduct = (index, field, value) => {
        setProducts(products.map((product, idx) => {
            if (idx !== index) return product;
            return { ...product, [field]: value };
        }));
    };

    return (
        <Content style={{
            margin: isMobile ? "8px 0" : "10px 10px",
            width: "100%",
            maxWidth: "100%",
            marginLeft: "auto",
            marginRight: "auto"
        }}>
            {contextHolder}
            <Title level={4} style={{ marginBottom: 8, textAlign: "left" }}>Crea una orden</Title>
            <Text style={{ display: "block", textAlign: "left"}}>
                Dale una ventaja competitiva a tu negocio con entregas <b>el mismo día</b> (Área Metropolitana) y <b>el día siguiente</b> a nivel nacional.
            </Text>
            <Card
                style={{
                    marginTop: isMobile ? 16 : 32,
                    borderRadius: 12,
                    boxShadow: isMobile ? "none" : undefined,
                }}
            >
                <Text strong style={{
                    display: "block",
                    marginBottom: 16,
                    textAlign: 'left'
                }}>
                    Agrega tus productos
                </Text>
                <ProductForm onAdd={handleAddProduct} />
                {products.length > 0 && (
                    <ProductList products={products} onRemove={handleRemoveProduct} editProduct={editProduct} />
                )}
                {isMobile ? (
                    <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
                        <Button
                            icon={<ArrowLeftOutlined />}
                            size="middle"
                            onClick={() => router.back()}
                            style={{ width: "100%" }}
                        >
                            Regresar
                        </Button>
                        <Button
                            type="primary"
                            icon={<ArrowRightOutlined />}
                            size="middle"
                            onClick={handleSubmit}
                            loading={loading}
                            style={{ width: "100%" }}
                        >
                            Enviar
                        </Button>
                    </div>
                ) : (
                    <Row justify="space-between" style={{ marginTop: 32 }}>
                        <Col>
                            <Button icon={<ArrowLeftOutlined />} size="middle" onClick={() => router.back()}>
                                Regresar
                            </Button>
                        </Col>
                        <Col>
                            <Button
                                type="primary"
                                icon={<ArrowRightOutlined />}
                                size="middle"
                                onClick={handleSubmit}
                                loading={loading}
                            >
                                Enviar
                            </Button>
                        </Col>
                    </Row>
                )}
            </Card>
        </Content>
    );
}

