import React, { useEffect, useState } from 'react';
import DataTable from '@/components/ui/table/DataTable';
import { HiPencil, HiPlus, HiTrash } from 'react-icons/hi';
import styles from '@/styles/pages/admin/Users/UserList.module.css';
import { Button, message, Modal } from 'antd';
import { IStudent } from '@/types/backend';
import { callDeleteStudent, callFetchStudent } from '@/config/api';
import Access from '@/components/share/Access';
import { ALL_PERMISSIONS } from '@/config/permissions';
import ClassForm from '@/components/admin/class/ClassForm';
import StudentForm from '@/components/admin/student/StudentForm';
import { useParams } from 'react-router-dom';



const StudentList: React.FC = () => {
    const { id } = useParams<{ id: string }>(); // lấy :id từ URL
    const classId = id!; // classId dùng trong API
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<IStudent | null>(null);
    const [classroom, setClassroom] = useState<IStudent[]>([]);
    const [loading, setLoading] = useState(false);


    const fetchStudent = async () => {
        setLoading(true);
        try {
            const res = await callFetchStudent(classId);
            if (res?.data?.data) {
                setClassroom(res.data.data);
            } else {
                setClassroom([]);
            }
        } catch (error) {
            console.error('Error fetching class:', error);
            message.error('Không thể tải danh sách học sinh');
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingStudent(null);
        setIsFormOpen(true);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingStudent(null);
    };

    const handleFormSuccess = () => {
        fetchStudent()
        handleFormClose();
        message.success('Cập nhật danh sách học sinh thành công');
    };

    useEffect(() => {
        fetchStudent();
    }, []);

    const handleDelete = (record: IStudent) => {
        const userList = Array.isArray(record.user) ? record.user : [record.user];
        const userNames = userList.map(u => u.full_name).join(', ');

        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa học sinh: "${userNames}" không?`,
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                if (!record.id) return message.error('Student ID missing');
                try {
                    const res = await callDeleteStudent(record.id);
                    if (res?.status === 204) {
                        message.success('Xóa học sinh thành công');
                        fetchStudent();
                    } else {
                        message.error(res?.data?.message || 'Không thể xóa học sinh');
                    }
                } catch (error) {
                    console.error(error);
                    message.error('Có lỗi xảy ra khi xóa học sinh');
                }
            },
        });
    };



    const columns = [
        {
            key: 'index',
            title: 'STT',
            width: 80,
            render: (_: any, __: any, index: number) => index + 1
        },
        {
            key: 'name',
            title: 'Name',
            render: (_: any, record: IStudent) => {
                const userList = Array.isArray(record.user) ? record.user : [record.user];
                return userList.map(u => u.full_name).join(', ');
            }
        },
        {
            key: 'actions',
            title: 'Actions',
            width: 120,
            render: (_: any, record: IStudent) => (
                <div className={styles.actions}>
                    <Access permission={ALL_PERMISSIONS.STUDENTS.DELETE} hideChildren>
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
                headerTitle="Student Management"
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
                    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} student`,
                }}
                toolBarRender={() => (
                    <Access permission={ALL_PERMISSIONS.STUDENTS.CREATE} hideChildren>
                        <Button key="add" type="primary" icon={<HiPlus />} onClick={handleAdd}>
                            Add New Student
                        </Button>
                    </Access>
                )}
            />

            <StudentForm
                open={isFormOpen}
                onClose={handleFormClose}
                editingStudent={editingStudent}
                classId={classId}
                onSuccess={handleFormSuccess}
            />
        </>
    );
};

export default StudentList;