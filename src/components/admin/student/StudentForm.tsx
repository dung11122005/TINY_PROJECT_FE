import React, { useState, useEffect } from 'react';
import { Form, Input, Select, Button, Upload, Avatar, message } from 'antd';
import { HiUser, HiCamera } from 'react-icons/hi';
import FormDrawer from '@/components/admin/FormDrawer';
import styles from '@/styles/components/admin/FormDrawer.module.css';
import { IClass, IClassAddStudent, IClassRequest, IStudent, IStudentRequest, IUser, IUserRequest } from '@/types/backend';
import { callAddStudentsToClass, callCreateClass, callCreateUser, callSearchUser, callUpdateClass, callUpdateUser } from '@/config/api';

const { Option } = Select;

interface StudentFormProps {
    open: boolean;
    onClose: () => void;
    editingStudent?: IStudent | null;
    classId: string;
    onSuccess: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ open, onClose, editingStudent, classId, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [userOptions, setUserOptions] = useState<IUser[]>([]);

    const isEdit = !!editingStudent;

    const handleSubmit = async (values: any) => {
        setLoading(true);
        try {
            const payload: IClassAddStudent = {
                class_room: classId,
                user_ids: values.user_ids,
            };

            const res = await callAddStudentsToClass(payload);
            if (!res?.data?.data) throw new Error("Add students failed");

            message.success('Added students successfully!');
            onSuccess();
        } catch (error) {
            console.error(error);
            message.error('Operation failed!');
        } finally {
            setLoading(false);
        }
    };




    return (
        <FormDrawer
            title={isEdit ? 'Edit Class' : 'Create New Class'}
            open={open}
            onClose={onClose}
            width={500}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                className={styles.form}
                requiredMark={false}
            >
                <div className={styles.formRow}>
                    <Form.Item
                        name="user_ids"
                        label={<span className={styles.label}>Select Students <span className={styles.required}>*</span></span>}
                        rules={[{ required: true, message: 'Please select at least one student' }]}
                    >
                        <Select
                            mode="multiple"
                            placeholder="Search and select students"
                            showSearch
                            filterOption={false}
                            onSearch={async (value) => {
                                if (!value) return;
                                try {
                                    const res = await callSearchUser(value);
                                    if (res?.data?.data) {
                                        setUserOptions(res.data.data);
                                    }
                                } catch (err) {
                                    console.error(err);
                                    message.error("Error fetching users");
                                }
                            }}
                        >
                            {userOptions.map(u => (
                                <Option key={u.id} value={u.id}>
                                    {u.full_name} ({u.email})
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                </div>


                {/* Form Actions */}
                <div className={styles.formActions}>
                    <Button onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                    >
                        {isEdit ? 'Update User' : 'Create User'}
                    </Button>
                </div>
            </Form>
        </FormDrawer>
    );
};

export default StudentForm;