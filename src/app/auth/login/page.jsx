"use client";
import { Form, Input, Button, Row, Col, Typography, Flex, Modal } from "antd";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useState } from "react";

const { Title, Paragraph } = Typography;

export default function RegisterPage() {
    const [form] = Form.useForm();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
                {
                    email: values.email,
                    password: values.password,
                }
            );

            if (response.status === 200) {
                Cookies.set('token', response.data.token, { expires: 1 / 24 }); 
                localStorage.setItem("user", JSON.stringify(response.data.user));
                router.push("/shipment/create");
            } else {
                Modal.error({
                    title: "Error",
                    content: "Credenciales incorrectas.",
                    centered: true,
                });
                setLoading(false);
            }
        } catch (error) {
            Modal.error({
                title: "Error",
                content: error.response?.data?.message || "No se pudo iniciar sesión.",
                centered: true,
            });
            setLoading(false);
        }
    };

    return (
        <Row style={{ minHeight: "100vh" }}>
            <Col
                xs={24}
                md={12}
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#fff",
                }}
            >
                <div style={{ width: "100%", padding: "2rem" }}>
                    <Flex vertical>
                        <Title style={{ fontSize: "22px", fontWeight: "bold" }}>
                            Bienvenido
                        </Title>
                        <Paragraph style={{ fontSize: "16px", color: "#4E4C4C" }}>
                            Por favor ingresa tus credenciales
                        </Paragraph>
                    </Flex>
                    <Form
                        name="login"
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        style={{ marginTop: "1.5rem" }}
                    >
                        <Form.Item
                            name="email"
                            label="Correo electrónico"
                            rules={[{ required: true, message: "Ingresa tu correo electrónico" }]}
                        >
                            <Input size="large" placeholder="Digita tu correo electrónico" />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            label="Contraseña"
                            rules={[{ required: true, message: "Ingresa tu contraseña" }]}
                        >
                            <Input.Password size="large" placeholder="Digita tu contraseña" />
                        </Form.Item>
                        <Form.Item>
                            <Button
                                size="large"
                                type="primary"
                                htmlType="submit"
                                block
                                loading={loading}
                                style={{ marginTop: 16 }}
                            >
                                Iniciar sesión
                            </Button>
                            <Paragraph
                                style={{ marginTop: 12, textAlign: "center", color: "#4E4C4C" }}
                            >
                                ¿Necesitas una cuenta?{" "}
                                <a
                                    style={{ color: "#000", fontWeight: "bold" }}
                                    href="/auth/register"
                                >
                                    Regístrate aquí
                                </a>
                            </Paragraph>
                        </Form.Item>
                    </Form>
                </div>
            </Col>

            <Col xs={0} md={12} style={{ background: "#f0f0f0" }} />
        </Row>
    );
}

