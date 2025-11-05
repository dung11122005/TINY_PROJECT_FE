// Cập nhật UserList.tsx
import React, { useEffect, useState } from 'react';
import DataTable from '@/components/ui/table/DataTable';
import UserForm from '@/components/admin/user/UserForm';
import { HiPencil, HiPlus, HiTrash } from 'react-icons/hi';
import styles from '@/styles/pages/admin/Users/UserList.module.css';
import { Button, message, Modal } from 'antd';
import { IUser } from '@/types/backend';
import { callDeleteUser, callFetchUser } from '@/config/api';
import Access from '@/components/share/Access';
import { ALL_PERMISSIONS } from '@/config/permissions';

const UserList = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<IUser | null>(null);
    const [users, setUsers] = useState<IUser[]>([]);
    const [loading, setLoading] = useState(false);


    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await callFetchUser();
            if (res?.data?.data) {
                setUsers(res.data.data);
            } else {
                console.log('rỗng')
                setUsers([]);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            message.error('Không thể tải danh sách người dùng');
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingUser(null);
        setIsFormOpen(true);
    };

    const handleEdit = (record: IUser) => {
        setEditingUser(record);
        setIsFormOpen(true);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingUser(null);
    };

    const handleFormSuccess = () => {
        fetchUsers()
        handleFormClose();
        message.success('Cập nhật danh sách người dùng thành công');
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = (record: IUser) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa người dùng "${record.full_name}" không?`,
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    const res = await callDeleteUser(record.id!);
                    if (res?.status === 204) {
                        message.success('Xóa người dùng thành công');
                        fetchUsers();
                    } else {
                        message.error(res?.data?.message || 'Không thể xóa người dùng');
                    }
                } catch (error) {
                    console.error('Error deleting users:', error);
                    message.error('Có lỗi xảy ra khi xóa người dùng');
                }
            },
        });
    };

    const columns = [
        { key: 'index', title: 'STT', width: 80, render: (_: any, __: any, index: number) => index + 1 },
        { key: 'full_name', title: 'Full Name', dataIndex: 'full_name' },
        { key: 'email', title: 'Email', dataIndex: 'email' },
        {
            key: 'role',
            title: 'Role',
            dataIndex: 'role',
            render: (role: any) => role?.name ?? 'Unknown',
        },
        {
            key: 'status',
            title: 'Status',
            render: (_: any, record: IUser) => {
                const value = record.is_active ? 'Active' : 'Inactive';
                const safeValue = value.toLowerCase();
                return (
                    <span className={`${styles.status} ${styles[safeValue]}`}>
                        {value}
                    </span>
                );
            },
        },
        {
            key: 'actions',
            title: 'Actions',
            width: 120,
            render: (_: any, record: IUser) => (
                <div className={styles.actions}>
                    <Access permission={ALL_PERMISSIONS.USERS.UPDATE} hideChildren>
                        <button className={styles.editButton} onClick={() => handleEdit(record)}>
                            <HiPencil size={16} />
                        </button>
                    </Access>
                    <Access permission={ALL_PERMISSIONS.USERS.DELETE} hideChildren>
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
                headerTitle="Users Management"
                columns={columns}
                dataSource={users}
                loading={false}
                rowKey="id"
                request={async () => {/* mock request */ }}
                pagination={{
                    current: 1,
                    pageSize: 10,
                    total: 3,
                    showSizeChanger: true,
                    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} users`,
                }}
                toolBarRender={() => (
                    <Access permission={ALL_PERMISSIONS.USERS.CREATE} hideChildren>
                        <Button key="add" type="primary" icon={<HiPlus />} onClick={handleAdd}>
                            Add New User
                        </Button>
                    </Access>
                )}
            />

            <UserForm
                open={isFormOpen}
                onClose={handleFormClose}
                editingUser={editingUser}
                onSuccess={handleFormSuccess}
            />
        </>
    );
};

export default UserList;