'use client'
import { Form, Input, Button, Row, Col, Card, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export default function ProductForm({ onAdd }) {
    const [form] = Form.useForm();

    const handleAdd = (values) => {
        onAdd(values);
        form.resetFields();
    };

    return (
        <Card
            style={{ marginBottom: 0, boxShadow: "none", padding: 24, background: "#f7f8fa", borderRadius: 12 }}
        >
            <Space align="center">
                <Form form={form} layout="vertical" style={{ flex: 1 }} onFinish={handleAdd}>
                    <Row gutter={8} style={{ width: "100%" }}>
                        <Col>
                            <Form.Item
                                label="Largo"
                                name="length"
                                rules={[
                                    { required: true, message: "Por favor ingresa el largo" },
                                    { pattern: /^\d+(\.\d{1,2})?$/, message: "Solo valores numéricos" }
                                ]}
                            >
                                <Input
                                    addonAfter="cm"
                                    inputMode="decimal"
                                    pattern="[0-9.]*"
                                    onInput={e => {
                                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                    }}
                                />
                            </Form.Item>
                        </Col>
                        <Col>
                            <Form.Item
                                label="Alto"
                                name="height"
                                rules={[
                                    { required: true, message: "Por favor ingresa el alto" },
                                    { pattern: /^\d+(\.\d{1,2})?$/, message: "Solo valores numéricos" }
                                ]}
                            >
                                <Input
                                    addonAfter="cm"
                                    inputMode="decimal"
                                    pattern="[0-9.]*"
                                    onInput={e => {
                                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                    }}
                                />
                            </Form.Item>
                        </Col>
                        <Col>
                            <Form.Item
                                label="Ancho"
                                name="width"
                                rules={[
                                    { required: true, message: "Por favor ingresa el ancho" },
                                    { pattern: /^\d+(\.\d{1,2})?$/, message: "Solo valores numéricos" }
                                ]}
                            >
                                <Input
                                    addonAfter="cm"
                                    inputMode="decimal"
                                    pattern="[0-9.]*"
                                    onInput={e => {
                                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                    }}
                                />
                            </Form.Item>
                        </Col>
                        <Col>
                            <Form.Item
                                label="Peso"
                                name="weight"
                                rules={[
                                    { required: true, message: "Por favor ingresa el peso" },
                                    { pattern: /^\d+(\.\d{1,2})?$/, message: "Solo valores numéricos" }
                                ]}
                            >
                                <Input
                                    addonAfter="libras"
                                    inputMode="decimal"
                                    pattern="[0-9.]*"
                                    onInput={e => {
                                        e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                    }}
                                />
                            </Form.Item>
                        </Col>
                        <Col flex="auto">
                            <Form.Item
                                label="Contenido"
                                name="content" rules={[{ required: true, message: "Por favor ingresa el contenido" }]} style={{ width: "100%" }}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col flex="none" style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}>
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                htmlType="submit"
                            >
                                Agregar
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Space>
        </Card>
    );
}

