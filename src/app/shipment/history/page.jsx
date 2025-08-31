'use client'
import HistoryTable from '@/components/HistoryTable'
import { DownloadOutlined } from '@ant-design/icons';
import { Layout, Input, Button, DatePicker, Space, Modal, Spin } from 'antd'
import axios from 'axios';
import { useEffect, useState } from 'react';

const { Search } = Input;
const { Content } = Layout
const { RangePicker } = DatePicker;


function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

export default function ShippingHistoryPage() {
    const [shipments, setShipments] = useState([])
    const [searchName, setSearchName] = useState('')
    const [dateRange, setDateRange] = useState([null, null])
    const [loading, setLoading] = useState(false)
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const getHistoryShipments = async (filters = {}) => {
        setLoading(true);
        try {
            const token = getCookie('token');
            const params = {};

            if (filters.name) params.name = filters.name;
            if (filters.startDate && filters.endDate) {
                params.startDate = filters.startDate;
                params.endDate = filters.endDate;
            }

            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                params
            });

            if (response.status === 200) {
                setShipments(response.data);
            }
        } catch (error) {
            Modal.error({
                title: 'Error',
                content: `Ha ocurrido un error al obtener el historial de envíos: ${error.message}`,
                centered: true
            });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getHistoryShipments();
    }, []);

    const handleSearch = (value) => {
        setSearchName(value);
        getHistoryShipments({
            name: value,
            startDate: dateRange[0] ? dateRange[0].format('YYYY-MM-DD') : undefined,
            endDate: dateRange[1] ? dateRange[1].format('YYYY-MM-DD') : undefined
        });
    };

    const handleDateChange = (dates) => {
        setDateRange(dates);
        getHistoryShipments({
            name: searchName,
            startDate: dates && dates[0] ? dates[0].format('YYYY-MM-DD') : undefined,
            endDate: dates && dates[1] ? dates[1].format('YYYY-MM-DD') : undefined
        });
    };

    const downloadCSV = () => {
        if (!shipments || shipments.length === 0) return;

        const headers = [
            'No. de orden',
            'Nombre',
            'Apellidos',
            'Departamento',
            'Municipio',
            'Paquetes en orden'
        ];

        const rows = shipments.map(s => [
            s.id,
            s.destinationFirstName,
            s.destinationLastName,
            s.department,
            s.municipality,
            s.productsCount
        ]);

        let csvContent = headers.join(',') + '\n' +
            rows.map(row => row.map(val => `"${val}"`).join(',')).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'envios.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <Layout>
            <Content>
                <Space direction="vertical" style={{ width: '100%' }} size="large">
                    <div style={{ background: '#fff', padding: isMobile ? 12 : 24, borderRadius: 8 }}>
                        <Space
                            style={{ marginBottom: 16, width: "100%" }}
                            direction={isMobile ? "vertical" : "horizontal"}
                            size={isMobile ? "middle" : undefined}
                        >
                            <Search
                                placeholder="Buscar por nombre"
                                enterButton
                                onSearch={handleSearch}
                                allowClear
                                style={{ width: isMobile ? "100%" : 200 }}
                            />
                            <RangePicker
                                style={{ width: isMobile ? "100%" : undefined }}
                                placeholder={['Fecha de inicio', 'Fecha de fin']}
                                onChange={handleDateChange}
                            />
                            <Button
                                onClick={downloadCSV}
                                icon={<DownloadOutlined />}
                                style={{ width: isMobile ? "100%" : undefined }}
                            >
                                Descargar órdenes
                            </Button>
                        </Space>
                        {loading ? (
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    minHeight: "220px",
                                    width: "100%",
                                }}
                            >
                                <Spin size="large" />
                                <div style={{ marginTop: 16, fontSize: 16, color: "#555" }}>
                                    Cargando historial de envíos...
                                </div>
                            </div>
                        ) : (
                            <div style={isMobile ? { overflowX: "auto" } : {}}>
                                <HistoryTable shipments={shipments} scroll={isMobile ? { x: 'max-content' } : undefined} />
                            </div>
                        )}
                    </div>
                </Space>
            </Content>
        </Layout>
    )
}
