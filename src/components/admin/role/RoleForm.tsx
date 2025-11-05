import React, { useState, useEffect } from 'react';
import {
    Form,
    Input,
    Button,
    Typography,
    Divider,
    Collapse,
    Row,
    Col,
    message,
    Card,
    Switch,
    Spin
} from 'antd';
import {
    CaretRightOutlined,
    UserOutlined,
    SafetyOutlined,
    ApiOutlined,
    HomeOutlined,
    TeamOutlined,
    SettingOutlined
} from '@ant-design/icons';
import FormDrawer from '@/components/admin/FormDrawer';
import { callFetchPermission, callCreateRole, callUpdateRole } from '@/config/api';
import { IPermission, IRole, IRoleRequest } from '@/types/backend';

const { Title, Text } = Typography;
const { Panel } = Collapse;

interface RoleFormProps {
    open: boolean;
    onClose: () => void;
    editingRole?: IRole;
    onSuccess: () => void;
}

const RoleForm: React.FC<RoleFormProps> = ({ open, onClose, editingRole, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [permissionLoading, setPermissionLoading] = useState(false);
    const [allPermissions, setAllPermissions] = useState<IPermission[]>([]);
    const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);

    const isEdit = !!editingRole;

    // Group permissions by module từ data BE
    const getGroupedPermissions = () => {
        const moduleIcons: Record<string, { color: string; title: string }> = {
            'USER': { color: '#1890ff', title: 'Users' },
            'ROLE': { color: '#52c41a', title: 'Roles' },
            'PERMISSION': { color: '#fa8c16', title: 'Permissions' },
            'CLASSROOM': { color: '#722ed1', title: 'Classrooms' },
            'STUDENT': { color: '#eb2f96', title: 'Students' }
        };

        const getModuleIcon = (moduleKey: string) => {
            const config = moduleIcons[moduleKey];
            const color = config?.color || '#666';

            switch (moduleKey) {
                case 'USER':
                    return <UserOutlined style={{ color }} />;
                case 'ROLE':
                    return <SafetyOutlined style={{ color }} />;
                case 'PERMISSION':
                    return <ApiOutlined style={{ color }} />;
                case 'CLASSROOM':
                    return <HomeOutlined style={{ color }} />;
                case 'STUDENT':
                    return <TeamOutlined style={{ color }} />;
                default:
                    return <SettingOutlined style={{ color }} />;
            }
        };

        // Group permissions by module
        const grouped = allPermissions.reduce((acc, permission) => {
            const module = permission.module || 'OTHER';
            if (!acc[module]) {
                acc[module] = [];
            }
            acc[module].push(permission);
            return acc;
        }, {} as Record<string, IPermission[]>);

        // Convert to array with icon and title
        return Object.entries(grouped).map(([moduleKey, permissions]) => ({
            key: moduleKey,
            title: moduleIcons[moduleKey]?.title || moduleKey,
            icon: getModuleIcon(moduleKey),
            permissions
        }));
    };

    // Load permissions from BE
    const fetchPermissions = async () => {
        setPermissionLoading(true);
        try {
            const response = await callFetchPermission();
            if (response?.data?.data) {
                const permissions = Array.isArray(response.data.data) ? response.data.data : [];
                setAllPermissions(permissions);
            }
        } catch (error) {
            console.error('Error fetching permissions:', error);
            message.error('Không thể tải danh sách quyền');
        } finally {
            setPermissionLoading(false);
        }
    };

    useEffect(() => {
        if (open) {
            fetchPermissions();
        }
    }, [open]);

    useEffect(() => {
        if (editingRole && open) {
            form.setFieldsValue({
                name: editingRole.name
            });

            // Set selected permissions from editing role
            if (editingRole.permissions && Array.isArray(editingRole.permissions)) {
                const permissionIds = editingRole.permissions
                    .map(perm => {
                        if (typeof perm === 'object' && perm.id) {
                            return parseInt(perm.id);
                        }
                        return null;
                    })
                    .filter((id): id is number => id !== null);
                setSelectedPermissions(permissionIds);
            }
        } else {
            form.resetFields();
            setSelectedPermissions([]);
        }
    }, [editingRole, open, form]);

    const handlePermissionChange = (permissionId: number, checked: boolean) => {
        setSelectedPermissions(prev => {
            if (checked) {
                return [...prev, permissionId];
            } else {
                return prev.filter(id => id !== permissionId);
            }
        });
    };

    const handleModuleToggle = (modulePermissions: IPermission[], checked: boolean) => {
        const modulePermissionIds = modulePermissions
            .map(perm => perm.id ? parseInt(perm.id) : null)
            .filter((id): id is number => id !== null);

        setSelectedPermissions(prev => {
            if (checked) {
                // Add all module permissions
                const newIds = modulePermissionIds.filter(id => !prev.includes(id));
                return [...prev, ...newIds];
            } else {
                // Remove all module permissions
                return prev.filter(id => !modulePermissionIds.includes(id));
            }
        });
    };

    const isModuleFullySelected = (modulePermissions: IPermission[]) => {
        const modulePermissionIds = modulePermissions
            .map(perm => perm.id ? parseInt(perm.id) : null)
            .filter((id): id is number => id !== null);
        return modulePermissionIds.length > 0 && modulePermissionIds.every(id => selectedPermissions.includes(id));
    };

    const isModulePartiallySelected = (modulePermissions: IPermission[]) => {
        const modulePermissionIds = modulePermissions
            .map(perm => perm.id ? parseInt(perm.id) : null)
            .filter((id): id is number => id !== null);
        return modulePermissionIds.some(id => selectedPermissions.includes(id)) &&
            !modulePermissionIds.every(id => selectedPermissions.includes(id));
    };

    const handleSubmit = async (values: any) => {
        if (selectedPermissions.length === 0) {
            message.warning('Vui lòng chọn ít nhất một quyền cho role');
            return;
        }

        setLoading(true);
        try {
            const roleData: IRoleRequest = {
                name: values.name,
                permission_ids: selectedPermissions
            };

            let response;
            if (isEdit && editingRole?.id) {
                response = await callUpdateRole(roleData, editingRole.id);
            } else {
                response = await callCreateRole(roleData);
            }

            if (response?.data?.data) {
                message.success(`Role ${isEdit ? 'cập nhật' : 'tạo mới'} thành công!`);
                onSuccess();
                onClose();
            } else {
                throw new Error(response?.data?.message || 'Operation failed');
            }
        } catch (error: any) {
            console.error('Error:', error);
            const errorMessage = error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                `${isEdit ? 'Cập nhật' : 'Tạo mới'} role thất bại!`;
            message.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const getMethodColor = (method?: string) => {
        const colors: Record<string, string> = {
            'GET': '#52c41a',
            'POST': '#1890ff',
            'PUT': '#fa8c16',
            'DELETE': '#ff4d4f'
        };
        return colors[method || ''] || '#666';
    };

    return (
        <FormDrawer
            title={isEdit ? 'Chỉnh sửa Role' : 'Tạo mới Role'}
            open={open}
            onClose={onClose}
            width={700}
        >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Basic Info Card */}
                <Card
                    title="Thông tin cơ bản"
                    size="small"
                    headStyle={{ background: '#f8fafc', fontWeight: 600 }}
                >
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleSubmit}
                        requiredMark={false}
                    >
                        <Form.Item
                            name="name"
                            label="Tên role"
                            rules={[{ required: true, message: 'Vui lòng nhập tên role' }]}
                        >
                            <Input placeholder="Nhập tên role" />
                        </Form.Item>
                    </Form>
                </Card>

                {/* Permissions Card */}
                <Card
                    title="Quyền hạn"
                    size="small"
                    headStyle={{ background: '#f8fafc', fontWeight: 600 }}
                    extra={
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                            Đã chọn: {selectedPermissions.length}/{allPermissions.length} quyền
                        </Text>
                    }
                >
                    {permissionLoading ? (
                        <div style={{ textAlign: 'center', padding: '40px' }}>
                            <Spin size="large" />
                            <div style={{ marginTop: '16px' }}>
                                <Text type="secondary">Đang tải danh sách quyền...</Text>
                            </div>
                        </div>
                    ) : (
                        <Collapse
                            bordered={false}
                            expandIcon={({ isActive }) =>
                                <CaretRightOutlined
                                    rotate={isActive ? 90 : 0}
                                    style={{ fontSize: '12px' }}
                                />
                            }
                            style={{ background: 'transparent' }}
                            size="small"
                        >
                            {getGroupedPermissions().map(module => (
                                <Panel
                                    key={module.key}
                                    header={
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {module.icon}
                                            <Text strong style={{ fontSize: '14px' }}>
                                                {module.title}
                                            </Text>
                                            <Text type="secondary" style={{ fontSize: '12px' }}>
                                                ({module.permissions.length} quyền)
                                            </Text>
                                        </div>
                                    }
                                    extra={
                                        <Switch
                                            size="small"
                                            checked={isModuleFullySelected(module.permissions)}
                                            onChange={(checked) => {
                                                handleModuleToggle(module.permissions, checked);
                                            }}
                                            onClick={(checked, e) => e.stopPropagation()}
                                            style={{
                                                backgroundColor: isModulePartiallySelected(module.permissions) ? '#faad14' : undefined
                                            }}
                                        />
                                    }
                                    style={{
                                        border: 'none',
                                        marginBottom: '8px',
                                        background: isModuleFullySelected(module.permissions) ? '#f6ffed' : '#fafafa'
                                    }}
                                >
                                    {module.permissions.length > 0 ? (
                                        <div style={{ paddingLeft: '20px' }}>
                                            {module.permissions.map(permission => {
                                                const permissionId = permission.id ? parseInt(permission.id) : 0;
                                                return (
                                                    <div
                                                        key={permission.id}
                                                        style={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            padding: '8px 0',
                                                            borderBottom: '1px solid #f0f0f0'
                                                        }}
                                                    >
                                                        <div style={{ width: '60px' }}>
                                                            <Switch
                                                                size="small"
                                                                checked={selectedPermissions.includes(permissionId)}
                                                                onChange={(checked) => handlePermissionChange(permissionId, checked)}
                                                            />
                                                        </div>

                                                        <div style={{ flex: 1, minWidth: 0 }}>
                                                            <Text style={{ fontSize: '13px' }}>{permission.name}</Text>
                                                            <br />
                                                            <Text type="secondary" style={{ fontSize: '11px' }}>
                                                                {permission.code}
                                                            </Text>
                                                        </div>

                                                        <div style={{ marginLeft: '12px' }}>
                                                            <span
                                                                style={{
                                                                    padding: '2px 6px',
                                                                    borderRadius: '3px',
                                                                    fontSize: '10px',
                                                                    fontWeight: 'bold',
                                                                    color: 'white',
                                                                    backgroundColor: getMethodColor(permission.method),
                                                                    minWidth: '45px',
                                                                    textAlign: 'center',
                                                                    display: 'inline-block'
                                                                }}
                                                            >
                                                                {permission.method}
                                                            </span>
                                                        </div>

                                                        <div style={{ marginLeft: '12px', minWidth: '150px' }}>
                                                            <Text
                                                                type="secondary"
                                                                style={{
                                                                    fontSize: '11px',
                                                                    fontFamily: 'monospace'
                                                                }}
                                                            >
                                                                {permission.endpoint}
                                                            </Text>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div style={{ padding: '12px 20px' }}>
                                            <Text type="secondary" style={{ fontSize: '13px', fontStyle: 'italic' }}>
                                                Không có quyền nào trong module này
                                            </Text>
                                        </div>
                                    )}
                                </Panel>
                            ))}
                        </Collapse>
                    )}
                </Card>

                {/* Form Actions */}
                <div style={{
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'flex-end',
                    paddingTop: '12px',
                    borderTop: '1px solid #f0f0f0'
                }}>
                    <Button onClick={onClose} disabled={loading}>
                        Hủy
                    </Button>
                    <Button
                        type="primary"
                        onClick={() => form.submit()}
                        loading={loading}
                    >
                        {isEdit ? 'Cập nhật' : 'Tạo mới'}
                    </Button>
                </div>
            </div>
        </FormDrawer>
    );
};

export default RoleForm;