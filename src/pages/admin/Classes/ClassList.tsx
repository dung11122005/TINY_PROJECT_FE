import React, { useEffect, useState } from 'react';
import DataTable from '@/components/ui/table/DataTable';
import { HiPencil, HiPlus, HiTrash } from 'react-icons/hi';
import styles from '@/styles/pages/admin/Users/UserList.module.css';
import { Button, message, Modal } from 'antd';
import { IClass } from '@/types/backend';
import { callDeleteClass, callDeleteUser, callFetchClass } from '@/config/api';
import Access from '@/components/share/Access';
import { ALL_PERMISSIONS } from '@/config/permissions';
import ClassForm from '@/components/admin/class/ClassForm';
import ClickableCell from '@/components/share/ClickableCell';
import { Outlet } from 'react-router-dom';

const ClassList = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingClass, setEditingClass] = useState<IClass | null>(null);
    const [classroom, setClassroom] = useState<IClass[]>([]);
    const [loading, setLoading] = useState(false);


    const fetchClass = async () => {
        setLoading(true);
        try {
            const res = await callFetchClass();
            if (res?.data?.data) {
                setClassroom(res.data.data);
            } else {
                setClassroom([]);
            }
        } catch (error) {
            console.error('Error fetching class:', error);
            message.error('Không thể tải danh sách lớp');
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingClass(null);
        setIsFormOpen(true);
    };

    const handleEdit = (record: any) => {
        setEditingClass(record);
        setIsFormOpen(true);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingClass(null);
    };

    const handleFormSuccess = () => {
        fetchClass()
        handleFormClose();
        message.success('Cập nhật danh sách lớp thành công');
    };

    useEffect(() => {
        fetchClass();
    }, []);

    const handleDelete = (record: IClass) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa lớp "${record.name}" không?`,
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    const res = await callDeleteClass(record.id!);
                    if (res?.status === 204) {
                        message.success('Xóa lớp thành công');
                        fetchClass();
                    } else {
                        message.error(res?.data?.message || 'Không thể xóa lớp');
                    }
                } catch (error) {
                    console.error('Error deleting class:', error);
                    message.error('Có lỗi xảy ra khi xóa lớp');
                }
            },
        });
    };

    const columns = [
        { key: 'index', title: 'STT', width: 80, render: (_: any, __: any, index: number) => index + 1 },
        {
            key: 'name', title: 'Name',
            render: (_: any, record: IClass) => (
                <ClickableCell
                    record={record}
                    getPath={(r) => `/admin/classrooms/${r.id}/students`}
                >
                    {record.name}
                </ClickableCell>
            ),
        },
        {
            key: 'actions',
            title: 'Actions',
            width: 120,
            render: (_: any, record: IClass) => (
                <div className={styles.actions}>
                    <Access permission={ALL_PERMISSIONS.CLASSROOMS.UPDATE} hideChildren>
                        <button className={styles.editButton} onClick={() => handleEdit(record)}>
                            <HiPencil size={16} />
                        </button>
                    </Access>
                    <Access permission={ALL_PERMISSIONS.CLASSROOMS.DELETE} hideChildren>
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
                headerTitle="Class Management"
                columns={columns}
                dataSource={classroom}
                loading={false}
                rowKey="id"
                request={async () => {/* mock request */ }}
                pagination={{
                    current: 1,
                    pageSize: 10,
                    total: 3,
                    showSizeChanger: true,
                    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} class`,
                }}
                toolBarRender={() => (
                    <Access permission={ALL_PERMISSIONS.CLASSROOMS.CREATE} hideChildren>
                        <Button key="add" type="primary" icon={<HiPlus />} onClick={handleAdd}>
                            Add New Class
                        </Button>
                    </Access>
                )}
            />

            <ClassForm
                open={isFormOpen}
                onClose={handleFormClose}
                editingClass={editingClass}
                onSuccess={handleFormSuccess}
            />
            <Outlet />
        </>
    );
};

export default ClassList;