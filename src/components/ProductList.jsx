import { Card, Row, Col, Input, Button, Typography, Space } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";

const { Text } = Typography;

export default function ProductList({ products, onRemove, editProduct }) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleEdit = (idx, field, value) => {
        editProduct(idx, field, value);
    };

    return (
        <Card
            style={{
                width: "100%",
                borderRadius: 12,
                border: "1px solid #73BD28",
                background: "#fff",
                marginTop: 16,
                boxShadow: "none",
                padding: isMobile ? 4 : 8
            }}
        >
            {products.map((product, idx) => (
                isMobile ? (
                    <div
                        key={idx}
                        style={{
                            padding: 8,
                            marginBottom: 12,
                            borderBottom: idx < products.length - 1 ? "1px solid #eee" : "none",
                            display: "flex",
                            flexDirection: "column",
                            gap: 8
                        }}
                    >
                        <Space direction="vertical" style={{ width: "100%" }}>
                            <Text strong>Peso en libras</Text>
                            <Input
                                value={product.weight}
                                addonAfter="libras"
                                onChange={e => handleEdit(idx, "weight", e.target.value)}
                                style={{ background: "#f7f8fa", fontWeight: 500 }}
                            />
                        </Space>
                        <Space direction="vertical" style={{ width: "100%" }}>
                            <Text strong>Contenido</Text>
                            <Input
                                value={product.content}
                                onChange={e => handleEdit(idx, "content", e.target.value)}
                                style={{ background: "#f7f8fa", fontWeight: 500 }}
                            />
                        </Space>
                        <Space direction="vertical" style={{ width: "100%" }}>
                            <Text strong>Largo</Text>
                            <Input
                                value={product.length}
                                addonAfter="cm"
                                onChange={e => handleEdit(idx, "length", e.target.value)}
                                style={{ background: "#f7f8fa", fontWeight: 500 }}
                            />
                        </Space>
                        <Space direction="vertical" style={{ width: "100%" }}>
                            <Text strong>Alto</Text>
                            <Input
                                value={product.height}
                                addonAfter="cm"
                                onChange={e => handleEdit(idx, "height", e.target.value)}
                                style={{ background: "#f7f8fa", fontWeight: 500 }}
                            />
                        </Space>
                        <Space direction="vertical" style={{ width: "100%" }}>
                            <Text strong>Ancho</Text>
                            <Input
                                value={product.width}
                                addonAfter="cm"
                                onChange={e => handleEdit(idx, "width", e.target.value)}
                                style={{ background: "#f7f8fa", fontWeight: 500 }}
                            />
                        </Space>
                        <Space direction="vertical" align="center" style={{ width: "100%" }}>
                            <Text strong>Eliminar</Text>
                            <Button
                                icon={<DeleteOutlined style={{ color: "#FF3401", fontSize: 22 }} />}
                                onClick={() => onRemove(idx)}
                                style={{
                                    background: "#fff",
                                    border: "none",
                                    boxShadow: "none",
                                }}
                            />
                        </Space>
                    </div>
                ) : (
                    <Row
                        key={idx}
                        gutter={16}
                        wrap={true}
                        style={{
                            padding: 8,
                        }}
                    >
                        <Col>
                            <Space direction="vertical">
                                <Text strong>Peso en libras</Text>
                                <Input
                                    value={product.weight}
                                    addonAfter="libras"
                                    onChange={e => handleEdit(idx, "weight", e.target.value)}
                                    style={{ background: "#f7f8fa", fontWeight: 500 }}
                                />
                            </Space>
                        </Col>
                        <Col>
                            <Space direction="vertical">
                                <Text strong>Contenido</Text>
                                <Input
                                    value={product.content}
                                    onChange={e => handleEdit(idx, "content", e.target.value)}
                                    style={{ background: "#f7f8fa", fontWeight: 500 }}
                                />
                            </Space>
                        </Col>
                        <Col>
                            <Space direction="vertical">
                                <Text strong>Largo</Text>
                                <Input
                                    value={product.length}
                                    addonAfter="cm"
                                    onChange={e => handleEdit(idx, "length", e.target.value)}
                                    style={{ background: "#f7f8fa", fontWeight: 500 }}
                                />
                            </Space>
                        </Col>
                        <Col>
                            <Space direction="vertical">
                                <Text strong>Alto</Text>
                                <Input
                                    value={product.height}
                                    addonAfter="cm"
                                    onChange={e => handleEdit(idx, "height", e.target.value)}
                                    style={{ background: "#f7f8fa", fontWeight: 500 }}
                                />
                            </Space>
                        </Col>
                        <Col>
                            <Space direction="vertical">
                                <Text strong>Ancho</Text>
                                <Input
                                    value={product.width}
                                    addonAfter="cm"
                                    onChange={e => handleEdit(idx, "width", e.target.value)}
                                    style={{ background: "#f7f8fa", fontWeight: 500 }}
                                />
                            </Space>
                        </Col>
                        <Col>
                            <Space direction="vertical" align="center">
                                <Text strong>Eliminar</Text>
                                <Button
                                    icon={<DeleteOutlined style={{ color: "#FF3401", fontSize: 22 }} />}
                                    onClick={() => onRemove(idx)}
                                    style={{
                                        background: "#fff",
                                        border: "none",
                                        boxShadow: "none",
                                    }}
                                />
                            </Space>
                        </Col>
                    </Row>
                )
            ))}
        </Card>
    );
}
