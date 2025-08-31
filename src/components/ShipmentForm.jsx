import { Form, Input, Row, Col, DatePicker, Select, Button, Space } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useOrder } from "../context/OrderContext";
import { useState, useEffect } from "react";

export default function ShipmentForm() {
    const [form] = Form.useForm();
    const router = useRouter();
    const { setOrder } = useOrder();

    const departamentos = [
        { value: "Ahuachapán", label: "Ahuachapán" },
        { value: "Cabañas", label: "Cabañas" },
        { value: "Chalatenango", label: "Chalatenango" },
        { value: "Cuscatlán", label: "Cuscatlán" },
        { value: "La Libertad", label: "La Libertad" },
        { value: "La Paz", label: "La Paz" },
        { value: "La Unión", label: "La Unión" },
        { value: "Morazán", label: "Morazán" },
        { value: "San Miguel", label: "San Miguel" },
        { value: "San Salvador", label: "San Salvador" },
        { value: "San Vicente", label: "San Vicente" },
        { value: "Santa Ana", label: "Santa Ana" },
        { value: "Sonsonate", label: "Sonsonate" },
        { value: "Usulután", label: "Usulután" },
    ];

    const municipiosPorDepartamento = {
        "Ahuachapán": [
            { value: "Ahuachapán", label: "Ahuachapán" },
            { value: "Apaneca", label: "Apaneca" },
            { value: "Atiquizaya", label: "Atiquizaya" },
            { value: "Concepción de Ataco", label: "Concepción de Ataco" },
            { value: "El Refugio", label: "El Refugio" },
            { value: "Guaymango", label: "Guaymango" },
            { value: "Jujutla", label: "Jujutla" },
            { value: "San Francisco Menéndez", label: "San Francisco Menéndez" },
            { value: "San Pedro Puxtla", label: "San Pedro Puxtla" },
            { value: "Tacuba", label: "Tacuba" },
            { value: "Turín", label: "Turín" },
        ],
        "Cabañas": [
            { value: "Cinquera", label: "Cinquera" },
            { value: "Dolores", label: "Dolores" },
            { value: "Guacotecti", label: "Guacotecti" },
            { value: "Ilobasco", label: "Ilobasco" },
            { value: "Jutiapa", label: "Jutiapa" },
            { value: "San Isidro", label: "San Isidro" },
            { value: "Sensuntepeque", label: "Sensuntepeque" },
            { value: "Tejutepeque", label: "Tejutepeque" },
            { value: "Victoria", label: "Victoria" },
        ],
        "Chalatenango": [
            { value: "Agua Caliente", label: "Agua Caliente" },
            { value: "Arcatao", label: "Arcatao" },
            { value: "Azacualpa", label: "Azacualpa" },
            { value: "Citalá", label: "Citalá" },
            { value: "Comalapa", label: "Comalapa" },
            { value: "Concepción Quezaltepeque", label: "Concepción Quezaltepeque" },
            { value: "Dulce Nombre de María", label: "Dulce Nombre de María" },
            { value: "El Carrizal", label: "El Carrizal" },
            { value: "El Paraíso", label: "El Paraíso" },
            { value: "La Laguna", label: "La Laguna" },
            { value: "La Palma", label: "La Palma" },
            { value: "La Reina", label: "La Reina" },
            { value: "Las Vueltas", label: "Las Vueltas" },
            { value: "Nombre de Jesús", label: "Nombre de Jesús" },
            { value: "Nueva Concepción", label: "Nueva Concepción" },
            { value: "Nueva Trinidad", label: "Nueva Trinidad" },
            { value: "Ojos de Agua", label: "Ojos de Agua" },
            { value: "Potonico", label: "Potonico" },
            { value: "San Antonio de la Cruz", label: "San Antonio de la Cruz" },
            { value: "San Antonio Los Ranchos", label: "San Antonio Los Ranchos" },
            { value: "San Fernando", label: "San Fernando" },
            { value: "San Francisco Lempa", label: "San Francisco Lempa" },
            { value: "San Francisco Morazán", label: "San Francisco Morazán" },
            { value: "San Ignacio", label: "San Ignacio" },
            { value: "San Isidro Labrador", label: "San Isidro Labrador" },
            { value: "San José Cancasque", label: "San José Cancasque" },
            { value: "San José Las Flores", label: "San José Las Flores" },
            { value: "San Luis del Carmen", label: "San Luis del Carmen" },
            { value: "San Miguel de Mercedes", label: "San Miguel de Mercedes" },
            { value: "San Rafael", label: "San Rafael" },
            { value: "Santa Rita", label: "Santa Rita" },
            { value: "Tejutla", label: "Tejutla" },
        ],
        "Cuscatlán": [
            { value: "Candelaria", label: "Candelaria" },
            { value: "Cojutepeque", label: "Cojutepeque" },
            { value: "El Carmen", label: "El Carmen" },
            { value: "El Rosario", label: "El Rosario" },
            { value: "Monte San Juan", label: "Monte San Juan" },
            { value: "Oratorio de Concepción", label: "Oratorio de Concepción" },
            { value: "San Bartolomé Perulapía", label: "San Bartolomé Perulapía" },
            { value: "San Cristóbal", label: "San Cristóbal" },
            { value: "San José Guayabal", label: "San José Guayabal" },
            { value: "San Pedro Perulapán", label: "San Pedro Perulapán" },
            { value: "San Rafael Cedros", label: "San Rafael Cedros" },
            { value: "San Ramón", label: "San Ramón" },
            { value: "Santa Cruz Analquito", label: "Santa Cruz Analquito" },
            { value: "Santa Cruz Michapa", label: "Santa Cruz Michapa" },
            { value: "Suchitoto", label: "Suchitoto" },
            { value: "Tenancingo", label: "Tenancingo" },
        ],
        "La Libertad": [
            { value: "Antiguo Cuscatlán", label: "Antiguo Cuscatlán" },
            { value: "Chiltiupán", label: "Chiltiupán" },
            { value: "Ciudad Arce", label: "Ciudad Arce" },
            { value: "Colón", label: "Colón" },
            { value: "Comasagua", label: "Comasagua" },
            { value: "Huizúcar", label: "Huizúcar" },
            { value: "Jayaque", label: "Jayaque" },
            { value: "Jicalapa", label: "Jicalapa" },
            { value: "La Libertad", label: "La Libertad" },
            { value: "Nuevo Cuscatlán", label: "Nuevo Cuscatlán" },
            { value: "San Juan Opico", label: "San Juan Opico" },
            { value: "Quezaltepeque", label: "Quezaltepeque" },
            { value: "Sacacoyo", label: "Sacacoyo" },
            { value: "San José Villanueva", label: "San José Villanueva" },
            { value: "San Matías", label: "San Matías" },
            { value: "San Pablo Tacachico", label: "San Pablo Tacachico" },
            { value: "Santa Tecla", label: "Santa Tecla" },
            { value: "Talnique", label: "Talnique" },
            { value: "Tamanique", label: "Tamanique" },
            { value: "Teotepeque", label: "Teotepeque" },
            { value: "Tepecoyo", label: "Tepecoyo" },
            { value: "Zaragoza", label: "Zaragoza" },
        ],
        "La Paz": [
            { value: "El Rosario", label: "El Rosario" },
            { value: "Jerusalén", label: "Jerusalén" },
            { value: "Mercedes La Ceiba", label: "Mercedes La Ceiba" },
            { value: "Olocuilta", label: "Olocuilta" },
            { value: "Paraíso de Osorio", label: "Paraíso de Osorio" },
            { value: "San Antonio Masahuat", label: "San Antonio Masahuat" },
            { value: "San Emigdio", label: "San Emigdio" },
            { value: "San Francisco Chinameca", label: "San Francisco Chinameca" },
            { value: "San Juan Nonualco", label: "San Juan Nonualco" },
            { value: "San Juan Talpa", label: "San Juan Talpa" },
            { value: "San Juan Tepezontes", label: "San Juan Tepezontes" },
            { value: "San Luis La Herradura", label: "San Luis La Herradura" },
            { value: "San Luis Talpa", label: "San Luis Talpa" },
            { value: "San Miguel Tepezontes", label: "San Miguel Tepezontes" },
            { value: "San Pedro Masahuat", label: "San Pedro Masahuat" },
            { value: "San Pedro Nonualco", label: "San Pedro Nonualco" },
            { value: "San Rafael Obrajuelo", label: "San Rafael Obrajuelo" },
            { value: "Santa María Ostuma", label: "Santa María Ostuma" },
            { value: "Santiago Nonualco", label: "Santiago Nonualco" },
            { value: "Tapalhuaca", label: "Tapalhuaca" },
            { value: "Zacatecoluca", label: "Zacatecoluca" },
        ],
        "La Unión": [
            { value: "Anamorós", label: "Anamorós" },
            { value: "Bolívar", label: "Bolívar" },
            { value: "Concepción de Oriente", label: "Concepción de Oriente" },
            { value: "Conchagua", label: "Conchagua" },
            { value: "El Carmen", label: "El Carmen" },
            { value: "El Sauce", label: "El Sauce" },
            { value: "Intipucá", label: "Intipucá" },
            { value: "La Unión", label: "La Unión" },
            { value: "Meanguera del Golfo", label: "Meanguera del Golfo" },
            { value: "Nueva Esparta", label: "Nueva Esparta" },
            { value: "Pasaquina", label: "Pasaquina" },
            { value: "Polorós", label: "Polorós" },
            { value: "San Alejo", label: "San Alejo" },
            { value: "San José", label: "San José" },
            { value: "Santa Rosa de Lima", label: "Santa Rosa de Lima" },
            { value: "Yayantique", label: "Yayantique" },
            { value: "Yucuaiquín", label: "Yucuaiquín" },
        ],
        "Morazán": [
            { value: "Arambala", label: "Arambala" },
            { value: "Cacaopera", label: "Cacaopera" },
            { value: "Chilanga", label: "Chilanga" },
            { value: "Corinto", label: "Corinto" },
            { value: "Delicias de Concepción", label: "Delicias de Concepción" },
            { value: "El Divisadero", label: "El Divisadero" },
            { value: "El Rosario", label: "El Rosario" },
            { value: "Gualococti", label: "Gualococti" },
            { value: "Guatajiagua", label: "Guatajiagua" },
            { value: "Joateca", label: "Joateca" },
            { value: "Jocoaitique", label: "Jocoaitique" },
            { value: "Jocoro", label: "Jocoro" },
            { value: "Lolotiquillo", label: "Lolotiquillo" },
            { value: "Meanguera", label: "Meanguera" },
            { value: "Perquín", label: "Perquín" },
            { value: "San Carlos", label: "San Carlos" },
            { value: "San Fernando", label: "San Fernando" },
            { value: "San Francisco Gotera", label: "San Francisco Gotera" },
            { value: "San Isidro", label: "San Isidro" },
            { value: "San Simón", label: "San Simón" },
            { value: "Sensembra", label: "Sensembra" },
            { value: "Sociedad", label: "Sociedad" },
            { value: "Torola", label: "Torola" },
            { value: "Yamabal", label: "Yamabal" },
            { value: "Yoloaiquín", label: "Yoloaiquín" },
        ],
        "San Miguel": [
            { value: "Carolina", label: "Carolina" },
            { value: "Chapeltique", label: "Chapeltique" },
            { value: "Chinameca", label: "Chinameca" },
            { value: "Chirilagua", label: "Chirilagua" },
            { value: "Ciudad Barrios", label: "Ciudad Barrios" },
            { value: "Comacarán", label: "Comacarán" },
            { value: "El Tránsito", label: "El Tránsito" },
            { value: "Lolotique", label: "Lolotique" },
            { value: "Moncagua", label: "Moncagua" },
            { value: "Nueva Guadalupe", label: "Nueva Guadalupe" },
            { value: "Nuevo Edén de San Juan", label: "Nuevo Edén de San Juan" },
            { value: "Quelepa", label: "Quelepa" },
            { value: "San Antonio", label: "San Antonio" },
            { value: "San Gerardo", label: "San Gerardo" },
            { value: "San Jorge", label: "San Jorge" },
            { value: "San Miguel", label: "San Miguel" },
            { value: "San Rafael Oriente", label: "San Rafael Oriente" },
            { value: "Sesori", label: "Sesori" },
            { value: "Uluazapa", label: "Uluazapa" },
        ],
        "San Salvador": [
            { value: "Aguilares", label: "Aguilares" },
            { value: "Apopa", label: "Apopa" },
            { value: "Ayutuxtepeque", label: "Ayutuxtepeque" },
            { value: "Cuscatancingo", label: "Cuscatancingo" },
            { value: "El Paisnal", label: "El Paisnal" },
            { value: "Guazapa", label: "Guazapa" },
            { value: "Ilopango", label: "Ilopango" },
            { value: "Mejicanos", label: "Mejicanos" },
            { value: "Nejapa", label: "Nejapa" },
            { value: "Panchimalco", label: "Panchimalco" },
            { value: "Rosario de Mora", label: "Rosario de Mora" },
            { value: "San Marcos", label: "San Marcos" },
            { value: "San Martín", label: "San Martín" },
            { value: "San Salvador", label: "San Salvador" },
            { value: "Santiago Texacuangos", label: "Santiago Texacuangos" },
            { value: "Santo Tomás", label: "Santo Tomás" },
            { value: "Soyapango", label: "Soyapango" },
            { value: "Tonacatepeque", label: "Tonacatepeque" },
        ],
        "San Vicente": [
            { value: "Apastepeque", label: "Apastepeque" },
            { value: "Guadalupe", label: "Guadalupe" },
            { value: "San Cayetano Istepeque", label: "San Cayetano Istepeque" },
            { value: "San Esteban Catarina", label: "San Esteban Catarina" },
            { value: "San Ildefonso", label: "San Ildefonso" },
            { value: "San Lorenzo", label: "San Lorenzo" },
            { value: "San Sebastián", label: "San Sebastián" },
            { value: "San Vicente", label: "San Vicente" },
            { value: "Santa Clara", label: "Santa Clara" },
            { value: "Santo Domingo", label: "Santo Domingo" },
            { value: "Tecoluca", label: "Tecoluca" },
            { value: "Tepecoyo", label: "Tepecoyo" },
            { value: "Verapaz", label: "Verapaz" },
        ],
        "Santa Ana": [
            { value: "Candelaria de la Frontera", label: "Candelaria de la Frontera" },
            { value: "Chalchuapa", label: "Chalchuapa" },
            { value: "Coatepeque", label: "Coatepeque" },
            { value: "El Congo", label: "El Congo" },
            { value: "Masahuat", label: "Masahuat" },
            { value: "Metapán", label: "Metapán" },
            { value: "San Antonio Pajonal", label: "San Antonio Pajonal" },
            { value: "San Sebastián Salitrillo", label: "San Sebastián Salitrillo" },
            { value: "Santa Ana", label: "Santa Ana" },
            { value: "Santa Rosa Guachipilín", label: "Santa Rosa Guachipilín" },
            { value: "Santiago de la Frontera", label: "Santiago de la Frontera" },
            { value: "Texistepeque", label: "Texistepeque" },
        ],
        "Sonsonate": [
            { value: "Acajutla", label: "Acajutla" },
            { value: "Armenia", label: "Armenia" },
            { value: "Caluco", label: "Caluco" },
            { value: "Cuisnahuat", label: "Cuisnahuat" },
            { value: "Izalco", label: "Izalco" },
            { value: "Juayúa", label: "Juayúa" },
            { value: "Nahuizalco", label: "Nahuizalco" },
            { value: "Nahulingo", label: "Nahulingo" },
            { value: "Salcoatitán", label: "Salcoatitán" },
            { value: "San Antonio del Monte", label: "San Antonio del Monte" },
            { value: "San Julián", label: "San Julián" },
            { value: "Santa Catarina Masahuat", label: "Santa Catarina Masahuat" },
            { value: "Santa Isabel Ishuatán", label: "Santa Isabel Ishuatán" },
            { value: "Sonzacate", label: "Sonzacate" },
        ],
        "Usulután": [
            { value: "Alegría", label: "Alegría" },
            { value: "Berlín", label: "Berlín" },
            { value: "California", label: "California" },
            { value: "Concepción Batres", label: "Concepción Batres" },
            { value: "El Triunfo", label: "El Triunfo" },
            { value: "Ereguayquín", label: "Ereguayquín" },
            { value: "Estanzuelas", label: "Estanzuelas" },
            { value: "Jiquilisco", label: "Jiquilisco" },
            { value: "Jucuapa", label: "Jucuapa" },
            { value: "Jucuarán", label: "Jucuarán" },
            { value: "Mercedes Umaña", label: "Mercedes Umaña" },
            { value: "Nueva Granada", label: "Nueva Granada" },
            { value: "Ozatlán", label: "Ozatlán" },
            { value: "Puerto El Triunfo", label: "Puerto El Triunfo" },
            { value: "San Agustín", label: "San Agustín" },
            { value: "San Buenaventura", label: "San Buenaventura" },
            { value: "San Dionisio", label: "San Dionisio" },
            { value: "San Francisco Javier", label: "San Francisco Javier" },
            { value: "Santa Elena", label: "Santa Elena" },
            { value: "Santa María", label: "Santa María" },
            { value: "Santiago de María", label: "Santiago de María" },
            { value: "Tecapán", label: "Tecapán" },
            { value: "Usulután", label: "Usulután" },
        ],
    };

    const [selectedDepartamento, setSelectedDepartamento] = useState("San Salvador");
    const [isMobile, setIsMobile] = useState(false);
    const [loading, setLoading] = useState(false); 

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const onFinish = async (values) => {
        setLoading(true); 
        const orderData = {
            ...values,
            phone: `${values.phonePrefix}${values.phone}`,
        };
        await setOrder(orderData); 
        router.push("/shipment/finish");
    };

    return (
        <Form
            layout="vertical"
            form={form}
            onFinish={onFinish}
            initialValues={{ phonePrefix: "503" }}
        >
            {isMobile ? (
                <>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa la dirección de recolección" }]}
                        label="Dirección de recolección" name="pickupAddress">
                        <Input placeholder="Colonia Las Magnolias, calle militar 1, San Salvador" />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Selecciona la fecha programada" }]}
                        label="Fecha programada" name="scheduledDate">
                        <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Selecciona la fecha" />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa los nombres" }]}
                        label="Nombres" name="firstName">
                        <Input placeholder="Gabriela René" />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa los apellidos" }]}
                        label="Apellidos" name="lastName">
                        <Input placeholder="Díaz López" />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa el correo electrónico" }]}
                        label="Correo electrónico" name="email">
                        <Input placeholder="gabbydiaz@gmail.com" />
                    </Form.Item>
                    <Form.Item label="Teléfono">
                        <Space.Compact style={{ width: "100%" }}>
                            <Form.Item
                                name="phonePrefix"
                                noStyle
                                rules={[{ required: true, message: "Prefijo requerido" }]}
                            >
                                <Select style={{ width: 80 }}>
                                    <Select.Option value="503">503</Select.Option>
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="phone"
                                noStyle
                                rules={[
                                    { required: true, message: "Ingresa el teléfono" },
                                    { pattern: /^\d{8}$/, message: "Debe tener 8 dígitos numéricos" }
                                ]}
                            >
                                <Input
                                    style={{ width: "calc(100% - 80px)" }}
                                    placeholder="7777 7777"
                                    maxLength={8}
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    onInput={e => {
                                        e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 8);
                                    }}
                                />
                            </Form.Item>
                        </Space.Compact>
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa la dirección del destinatario" }]}
                        label="Dirección del destinatario" name="recipientAddress">
                        <Input placeholder="Final 49 Av. Sur y Bulevar Los Próceres, Smartcenter, Bodega #8, San Salvador" />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa el departamento" }]}
                        label="Departamento"
                        name="department"
                    >
                        <Select
                            placeholder="Selecciona departamento"
                            onChange={value => setSelectedDepartamento(value)}
                        >
                            {departamentos.map(dep => (
                                <Select.Option key={dep.value} value={dep.value}>
                                    {dep.label}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa el municipio" }]}
                        label="Municipio"
                        name="municipality"
                    >
                        <Select placeholder="Selecciona municipio">
                            {(municipiosPorDepartamento[selectedDepartamento] || []).map(mun => (
                                <Select.Option key={mun.value} value={mun.value}>
                                    {mun.label}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa el punto de referencia" }]}
                        label="Punto de referencia" name="referencePoint">
                        <Input placeholder="Cerca de redondel Árbol de la Paz" />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa las indicaciones" }]}
                        label="Indicaciones" name="instructions">
                        <Input placeholder="Llamar antes de entregar" />
                    </Form.Item>
                    <div style={{ textAlign: "right", marginTop: 24 }}>
                        <Button
                            type="primary"
                            icon={<ArrowRightOutlined />}
                            size="middle"
                            htmlType="submit"
                            style={{ width: "100%" }}
                            loading={loading} // <-- loading only in button
                            disabled={loading}
                        >
                            Siguiente
                        </Button>
                    </div>
                </>
            ) : (
                <>
                    <Row gutter={16}>
                        <Col span={16}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa la dirección de recolección" }]}
                                label="Dirección de recolección" name="pickupAddress">
                                <Input placeholder="Colonia Las Magnolias, calle militar 1, San Salvador" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Selecciona la fecha programada" }]}
                                label="Fecha programada" name="scheduledDate">
                                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Selecciona la fecha" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa los nombres" }]}
                                label="Nombres" name="firstName">
                                <Input placeholder="Gabriela René" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa los apellidos" }]}
                                label="Apellidos" name="lastName">
                                <Input placeholder="Díaz López" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa el correo electrónico" }]}
                                label="Correo electrónico" name="email">
                                <Input placeholder="gabbydiaz@gmail.com" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={6}>
                            <Form.Item
                                label="Teléfono"
                                style={{ marginBottom: 0 }}
                            >
                                <Space.Compact style={{ width: "100%" }}>
                                    <Form.Item
                                        name="phonePrefix"
                                        noStyle
                                        rules={[{ required: true, message: "Prefijo requerido" }]}
                                    >
                                        <Select style={{ width: 80 }}>
                                            <Select.Option value="503">503</Select.Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item
                                        name="phone"
                                        noStyle
                                        rules={[
                                            { required: true, message: "Ingresa el teléfono" },
                                            { pattern: /^\d{8}$/, message: "Debe tener 8 dígitos numéricos" }
                                        ]}
                                    >
                                        <Input
                                            style={{ width: "calc(100% - 80px)" }}
                                            placeholder="7777 7777"
                                            maxLength={8}
                                            inputMode="numeric"
                                            pattern="[0-9]*"
                                            onInput={e => {
                                                e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 8);
                                            }}
                                        />
                                    </Form.Item>
                                </Space.Compact>
                            </Form.Item>
                        </Col>
                        <Col span={18}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa la dirección del destinatario" }]}
                                label="Dirección del destinatario" name="recipientAddress">
                                <Input placeholder="Final 49 Av. Sur y Bulevar Los Próceres, Smartcenter, Bodega #8, San Salvador" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa el departamento" }]}
                                label="Departamento"
                                name="department"
                            >
                                <Select
                                    placeholder="Selecciona departamento"
                                    onChange={value => setSelectedDepartamento(value)}
                                >
                                    {departamentos.map(dep => (
                                        <Select.Option key={dep.value} value={dep.value}>
                                            {dep.label}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa el municipio" }]}
                                label="Municipio"
                                name="municipality"
                            >
                                <Select placeholder="Selecciona municipio">
                                    {(municipiosPorDepartamento[selectedDepartamento] || []).map(mun => (
                                        <Select.Option key={mun.value} value={mun.value}>
                                            {mun.label}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                rules={[{ required: true, message: "Ingresa el punto de referencia" }]}
                                label="Punto de referencia" name="referencePoint">
                                <Input placeholder="Cerca de redondel Árbol de la Paz" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        rules={[{ required: true, message: "Ingresa las indicaciones" }]}
                        label="Indicaciones" name="instructions">
                        <Input placeholder="Llamar antes de entregar" />
                    </Form.Item>
                    <div style={{ textAlign: "right", marginTop: 24 }}>
                        <Button
                            type="primary"
                            icon={<ArrowRightOutlined />}
                            size="middle"
                            htmlType="submit"
                            loading={loading} // <-- loading only in button
                            disabled={loading}
                        >
                            Siguiente
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
