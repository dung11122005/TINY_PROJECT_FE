import React, { useEffect, useState } from 'react';
import DataTable from '@/components/ui/table/DataTable';
import RoleForm from '@/components/admin/role/RoleForm';
import { HiPencil, HiPlus, HiTrash } from 'react-icons/hi';
import styles from '@/styles/pages/admin/Users/UserList.module.css';
import { Button, message, Modal } from 'antd';
import { callDeleteRole, callFetchRole } from '@/config/api';
import { IRole } from '@/types/backend';
import Access from '@/components/share/Access';
import { ALL_PERMISSIONS } from '@/config/permissions';


const RoleList = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingRole, setEditingRole] = useState<IRole | null>(null);
    const [roles, setRoles] = useState<IRole[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchRoles = async () => {
        setLoading(true);
        try {
            const res = await callFetchRole();
            if (res?.data?.data) {
                setRoles(res.data.data);
            } else {
                setRoles([]);
            }
        } catch (error) {
            console.error('Error fetching roles:', error);
            message.error('Không thể tải danh sách vai trò');
        } finally {
            setLoading(false);
        }
    };

    const handleFormSuccess = () => {
        fetchRoles();
        handleFormClose();
        message.success('Cập nhật danh sách vai trò thành công');
    };

    useEffect(() => {
        fetchRoles();
    }, []);


    const handleAdd = () => {
        setEditingRole(null);
        setIsFormOpen(true);
    };

    const handleEdit = (record: any) => {
        setEditingRole(record);
        setIsFormOpen(true);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingRole(null);
    };

    const handleDelete = (record: IRole) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa vai trò "${record.name}" không?`,
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    const res = await callDeleteRole(record.id!);
                    if (res?.status === 204) {
                        message.success('Xóa vai trò thành công');
                        fetchRoles();
                    } else {
                        message.error(res?.data?.message || 'Không thể xóa vai trò');
                    }
                } catch (error) {
                    console.error('Error deleting role:', error);
                    message.error('Có lỗi xảy ra khi xóa vai trò');
                }
            },
        });
    };



    const columns = [
        { key: 'index', title: 'STT', width: 80, render: (_: any, __: any, index: number) => index + 1 },
        { key: 'name', title: 'Role Name', dataIndex: 'name' },
        {
            key: 'permissions',
            title: 'Số quyền',
            render: (role: IRole) => role.permissions?.length || 0
        },
        {
            key: 'actions',
            title: 'Actions',
            width: 120,
            render: (_: any, record: IRole) => (
                <div className={styles.actions}>
                    <Access permission={ALL_PERMISSIONS.ROLES.UPDATE} hideChildren>
                        <button className={styles.editButton} onClick={() => handleEdit(record)}>
                            <HiPencil size={16} />
                        </button>
                    </Access>

                    <Access permission={ALL_PERMISSIONS.ROLES.DELETE} hideChildren>
                        <button className={styles.deleteButton} onClick={() => handleDelete(record)}>
                            <HiTrash size={16} />
                        </button>
                    </Access>
                </div>
            ),
        },
    ];

    return (
        <>
            <DataTable
                headerTitle="Roles Management"
                columns={columns}
                dataSource={roles}
                loading={false}
                rowKey="id"
                request={fetchRoles}
                scroll={{ x: true }}
                pagination={{
                    current: 1,
                    pageSize: 10,
                    total: 2,
                    showSizeChanger: true,
                    showTotal: (total, range) => `${range[0]}-${range[1]} trên ${total} rows`,
                }}
                toolBarRender={() => (
                    <Access permission={ALL_PERMISSIONS.ROLES.CREATE} hideChildren>
                        <Button key="add" type="primary" icon={<HiPlus />} onClick={handleAdd}>
                            Add New Role
                        </Button>
                    </Access>
                )}
            />

            <RoleForm
                open={isFormOpen}
                onClose={handleFormClose}
                editingRole={editingRole || undefined}
                onSuccess={handleFormSuccess}
            />
        </>
    );
};

export default RoleList;