"use client";
import {
    Form,
    Input,
    Select,
    DatePicker,
    Button,
    Row,
    Col,
    Typography,
    Flex,
    Modal,
    Space,
} from "antd";
import {
    EyeInvisibleOutlined,
    EyeTwoTone,
} from "@ant-design/icons";
import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/navigation";

const { Option } = Select;
const { Title, Paragraph } = Typography;

export default function RegisterPage() {
    const [form] = Form.useForm();
    const router = useRouter();

    const onFinish = (values) => {
        Modal.confirm({
            icon: null,
            closable: true,
            content: (
                <Space direction="vertical" align="center">
                    <Image
                        src="/Warning.svg"
                        alt="Advertencia"
                        width={64}
                        height={64}
                        style={{
                            marginTop: 16,
                        }}
                    />
                    <Typography.Title level={5}>
                        Confirmar número{" "}
                        <span style={{ fontWeight: 700 }}>de teléfono</span>
                    </Typography.Title>
                    <Typography.Paragraph
                        style={{
                            color: "#4E4C4C",
                            textAlign: "center",
                        }}
                    >
                        Está seguro de que desea continuar con el número{" "}
                        <span style={{ fontWeight: 700 }}>+503 {values.phone}</span>?
                    </Typography.Paragraph>
                </Space>
            ),
            centered: true,
            okText: "Aceptar",
            cancelText: "Cancelar",
            onOk: async () => {
                try {
                    const payload = {
                        firstName: values.firstName,
                        lastName: values.lastName,
                        gender: values.gender,
                        birthDate: values.birthDate,
                        email: values.email,
                        phone: values.phone,
                        password: values.password,
                    };

                    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, payload);

                    if (response.status === 201) {
                        Modal.success({
                            title: "Registro exitoso",
                            content: "Tu cuenta ha sido creada correctamente.",
                            centered: true,
                            onOk: () => router.push("/auth/login"),
                        });
                    } else {
                        Modal.error({
                            title: "Error",
                            content: "No se pudo registrar el usuario.",
                            centered: true
                        });
                    }
                } catch (error) {
                    console.error(error);
                    Modal.error({
                        title: "Error",
                        content: error.response?.data?.message || "No se pudo registrar el usuario.",
                        centered: true
                    });
                }
            },
        });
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
                    <Flex gap="small" align="center">
                        <Image
                            src="/arrow_left.svg"
                            alt="Flecha izquierda"
                            width={24}
                            height={24}
                            onClick={() => router.back()}
                            style={{ cursor: "pointer" }}
                        />
                        <Title style={{
                            fontSize: '22px',
                            fontWeight: 'bold',
                            marginBottom: 0
                        }}>
                            Cuéntanos de ti
                        </Title>
                    </Flex>
                    <Paragraph
                        style={{
                            fontSize: '16px',
                            color: '#4E4C4C',
                            marginTop: '8px'
                        }}
                    >
                        Completa la información de registro
                    </Paragraph>

                    <Form
                        name="register"
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        style={{ marginTop: "1.5rem" }}
                    >
                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="firstName"
                                    label="Nombre"
                                    rules={[{ required: true, message: "Ingresa tu nombre" }]}
                                >
                                    <Input size="large" placeholder="Digita tu nombre" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="lastName"
                                    label="Apellido"
                                    rules={[{ required: true, message: "Ingresa tu apellido" }]}
                                >
                                    <Input size="large" placeholder="Digita tu apellido" />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="gender"
                                    label="Sexo"
                                    rules={[
                                        {
                                            required: true,
                                            message: "Selecciona tu sexo",
                                        },
                                    ]}
                                >
                                    <Select placeholder="Seleccionar" size="large">
                                        <Option value="masculino">Masculino</Option>
                                        <Option value="femenino">Femenino</Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="birthDate"
                                    label="Fecha de nacimiento"
                                    rules={[
                                        {
                                            required: true,
                                            message: "Selecciona tu fecha de nacimiento",
                                        },
                                    ]}
                                >
                                    <DatePicker
                                        size="large"
                                        style={{ width: "100%" }}
                                        placeholder="Seleccionar"
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="email"
                                    label="Correo electrónico"
                                    rules={[
                                        {
                                            required: true,
                                            type: "email",
                                            message: "Correo inválido",
                                        },
                                    ]}
                                >
                                    <Input size="large" placeholder="Digitar correo" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="phone"
                                    label="Número de whatsapp"
                                    rules={[
                                        {
                                            required: true,
                                            message: "Ingresa tu número de whatsapp",
                                        },
                                        {
                                            pattern: /^\d{8}$/,
                                            message: "El número debe tener exactamente 8 dígitos numéricos",
                                        },
                                    ]}
                                >
                                    <Input
                                        size="large"
                                        maxLength={8}
                                        addonBefore={
                                            <Select defaultValue="503" style={{ width: 80 }}>
                                                <Option value="503">503</Option>
                                                <Option value="502">502</Option>
                                                <Option value="504">504</Option>
                                            </Select>
                                        }
                                        placeholder="7777 7777"
                                        inputMode="numeric"
                                        pattern="[0-9]*"
                                        onInput={e => {
                                            e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 8);
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="password"
                                    label="Contraseña"
                                    rules={[{ required: true, message: "Ingresa tu contraseña" }]}
                                >
                                    <Input.Password
                                        size="large"
                                        placeholder="Digitar contraseña"
                                        iconRender={(visible) =>
                                            visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                                        }
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="repeatPassword"
                                    label="Repetir contraseña"
                                    dependencies={["password"]}
                                    rules={[
                                        { required: true, message: "Repite la contraseña" },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                if (!value || getFieldValue("password") === value) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(
                                                    new Error("Las contraseñas no coinciden")
                                                );
                                            },
                                        }),
                                    ]}
                                >
                                    <Input.Password
                                        size="large"
                                        placeholder="Digitar contraseña"
                                        iconRender={(visible) =>
                                            visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                                        }
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item>
                            <Button
                                size="large"
                                type="primary"
                                htmlType="submit"
                                block
                                style={{
                                    marginTop: 16,
                                }}
                            >
                                Siguiente
                            </Button>
                        </Form.Item>
                    </Form>
                </div>
            </Col>

            <Col
                xs={0}
                md={12}
                style={{
                    background: "#f0f0f0",
                }}
            />
        </Row>
    );
}
