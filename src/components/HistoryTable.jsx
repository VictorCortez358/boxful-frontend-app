import React, { useState } from 'react';
import { Table, Tag } from 'antd';

const columns = [
    {
        title: 'No. de orden',
        dataIndex: 'id',
        key: 'orderNumber'
    },
    {
        title: 'Nombre',
        dataIndex: 'destinationFirstName',
        key: 'name',
    },
    {
        title: 'Apellidos',
        dataIndex: 'destinationLastName',
        key: 'lastname',
    },
    {
        title: 'Departamento',
        dataIndex: 'department',
        key: 'department',
    },
    {
        title: 'Municipio',
        dataIndex: 'municipality',
        key: 'municipality',
    },
    {
        title: 'Paquetes en orden',
        dataIndex: 'productsCount',
        key: 'packages',
        render: count => <Tag color="green">{count}</Tag>,
    },
];


const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
        console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
    },
};

const HistoryTable = ({ shipments }) => {
    const [selectionType, setSelectionType] = useState('checkbox');

    const dataSource = shipments?.map(item => ({
        ...item,
        key: item.id
    })) || [];

    return (
        <Table
            size='small'
            rowSelection={{ type: selectionType, ...rowSelection }}
            columns={columns}
            dataSource={dataSource}
            pagination={false}
        />
    );
};

export default HistoryTable;