import React from 'react';
import {
    Card,
    Row,
    Col,
    Table,
    Button,
    Typography,
    Space,
    Statistic,
    Tag
} from 'antd';
import {
    UserOutlined,
    BookOutlined,
    TeamOutlined,
    ArrowUpOutlined,
    EyeOutlined
} from '@ant-design/icons';

const { Title } = Typography;

const Dashboard = () => {
    // Sample data for the table
    const studentData = [
        {
            key: '1',
            name: 'Nguyễn Văn A',
            class: 'React JS',
            phone: '0123456789',
            email: 'nguyenvana@email.com',
            status: 'active'
        },
        {
            key: '2',
            name: 'Trần Thị B',
            class: 'Node.js',
            phone: '0987654321',
            email: 'tranthib@email.com',
            status: 'active'
        },
        {
            key: '3',
            name: 'Lê Văn C',
            class: 'TypeScript',
            phone: '0111222333',
            email: 'levanc@email.com',
            status: 'inactive'
        }
    ];

    const columns = [
        {
            title: 'Student Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Class',
            dataIndex: 'class',
            key: 'class',
        },
        {
            title: 'Phone Number',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'active' ? 'green' : 'red'}>
                    {status.toUpperCase()}
                </Tag>
            ),
        },
    ];

    return (
        <div style={{ padding: '24px' }}>
            {/* Stats Cards */}
            <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
                <Col xs={24} sm={12} lg={8}>
                    <Card>
                        <Statistic
                            title="Total Students"
                            value={5423}
                            prefix={<UserOutlined style={{ color: '#3b82f6' }} />}
                            suffix={
                                <Space>
                                    <ArrowUpOutlined style={{ color: '#10b981' }} />
                                    <span style={{ color: '#10b981', fontSize: '14px' }}>
                                        16% this month
                                    </span>
                                </Space>
                            }
                            valueStyle={{ color: '#1a202c' }}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} lg={8}>
                    <Card>
                        <Statistic
                            title="Active Classes"
                            value={1893}
                            prefix={<BookOutlined style={{ color: '#3b82f6' }} />}
                            suffix={
                                <Space>
                                    <ArrowUpOutlined style={{ color: '#10b981' }} />
                                    <span style={{ color: '#10b981', fontSize: '14px' }}>
                                        8% this month
                                    </span>
                                </Space>
                            }
                            valueStyle={{ color: '#1a202c' }}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} lg={8}>
                    <Card>
                        <Statistic
                            title="Teachers"
                            value={189}
                            prefix={<TeamOutlined style={{ color: '#3b82f6' }} />}
                            suffix={
                                <Space>
                                    <ArrowUpOutlined style={{ color: '#10b981' }} />
                                    <span style={{ color: '#10b981', fontSize: '14px' }}>
                                        12% this month
                                    </span>
                                </Space>
                            }
                            valueStyle={{ color: '#1a202c' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Recent Students Table */}
            <Card
                title={
                    <Title level={4} style={{ margin: 0 }}>
                        Recent Students
                    </Title>
                }
                extra={
                    <Button
                        type="primary"
                        icon={<EyeOutlined />}
                        onClick={() => {
                            // Handle view all action
                            console.log('View all students');
                        }}
                    >
                        View All
                    </Button>
                }
            >
                <Table
                    columns={columns}
                    dataSource={studentData}
                    pagination={false}
                    size="middle"
                />
            </Card>
        </div>
    );
};

export default Dashboard;