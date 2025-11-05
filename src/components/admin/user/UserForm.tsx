import React, { useState, useEffect } from 'react';
import { Form, Input, Select, Button, Upload, Avatar, message } from 'antd';
import { HiUser, HiCamera } from 'react-icons/hi';
import FormDrawer from '@/components/admin/FormDrawer';
import styles from '@/styles/components/admin/FormDrawer.module.css';
import { IUser, IUserRequest } from '@/types/backend';
import { callCreateUser, callUpdateUser } from '@/config/api';

const { Option } = Select;

interface UserFormProps {
    open: boolean;
    onClose: () => void;
    editingUser?: IUser | null;
    onSuccess: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ open, onClose, editingUser, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState<string>('');

    const isEdit = !!editingUser;

    useEffect(() => {
        if (editingUser && open) {
            form.setFieldsValue({
                full_name: editingUser.full_name,
                email: editingUser.email,
                role_id: editingUser.role?.id,
                is_active: editingUser.is_active,
                is_staff: editingUser.is_staff,
            });
            //setAvatarUrl(editingUser.avatar || '');
        } else {
            form.resetFields();
            setAvatarUrl('');
        }
    }, [editingUser, open, form]);

    const handleSubmit = async (values: IUserRequest) => {
        setLoading(true);
        try {
            const payload: IUserRequest = {
                email: values.email,
                full_name: values.full_name,
                password: values.password,
                role_id: values.role_id,
                is_active: values.is_active,
                is_staff: values.is_staff ?? false,
            };

            if (isEdit && editingUser) {
                console.log("Update user:", payload);
                const res = await callUpdateUser(payload, editingUser.id);
                if (res.data.status !== 200) throw new Error("Update failed");
            } else {
                console.log("Create user:", payload);
                const res = await callCreateUser(payload);
                if (res.data.status !== 200 && res.data.status !== 201)
                    throw new Error("Create failed");
            }

            message.success(`User ${isEdit ? 'updated' : 'created'} successfully!`);
            onSuccess();
        } catch (error) {
            console.error(error);
            message.error('Operation failed!');
        } finally {
            setLoading(false);
        }
    };



    const handleAvatarChange = (info: any) => {
        // Handle avatar upload logic here
        if (info.file.status === 'done') {
            setAvatarUrl(info.file.response?.url || '');
        }
    };

    return (
        <FormDrawer
            title={isEdit ? 'Edit User' : 'Create New User'}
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
                {/* Avatar Upload */}
                <div className={styles.formGroup}>
                    <label className={styles.label}>Profile Photo</label>
                    <div className={styles.avatarUpload}>
                        <div className={styles.avatarPreview}>
                            {avatarUrl ? (
                                <img src={avatarUrl} alt="Avatar" />
                            ) : (
                                <HiUser size={32} color="#9ca3af" />
                            )}
                        </div>
                        <div className={styles.avatarUploadBtn}>
                            <Upload
                                showUploadList={false}
                                onChange={handleAvatarChange}
                                accept="image/*"
                            >
                                <Button icon={<HiCamera />} size="small">
                                    {avatarUrl ? 'Change' : 'Upload'}
                                </Button>
                            </Upload>
                        </div>
                    </div>
                </div>

                {/* Name & Email Row */}
                <div className={styles.formRow}>
                    <Form.Item
                        name="full_name"
                        label={<span className={styles.label}>Full Name <span className={styles.required}>*</span></span>}
                        rules={[{ required: true, message: 'Please enter full name' }]}
                    >
                        <Input placeholder="Enter full name" />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        label={<span className={styles.label}>Email <span className={styles.required}>*</span></span>}
                        rules={[
                            { required: true, message: 'Please enter email' },
                            { type: 'email', message: 'Invalid email format' }
                        ]}
                    >
                        <Input placeholder="Enter email address" />
                    </Form.Item>
                </div>

                {/* Phone & Password Row */}
                <div className={styles.formRow}>

                    {!isEdit && (
                        <Form.Item
                            name="password"
                            label={<span className={styles.label}>Password <span className={styles.required}>*</span></span>}
                            rules={[
                                { required: true, message: 'Please enter password' },
                                { min: 6, message: 'Password must be at least 6 characters' }
                            ]}
                        >
                            <Input.Password placeholder="Enter password" />
                        </Form.Item>
                    )}
                </div>

                {/* Role & Status Row */}
                <div className={styles.formRow}>
                    <Form.Item
                        name="role_id"
                        label={<span className={styles.label}>Role <span className={styles.required}>*</span></span>}
                        rules={[{ required: true, message: 'Please select role' }]}
                    >
                        <Select placeholder="Select role">
                            <Option value={1}>Administrator</Option>
                            <Option value={2}>Teacher</Option>
                            <Option value={3}>Student</Option>
                        </Select>
                    </Form.Item>


                    <Form.Item
                        name="is_active"
                        label={<span className={styles.label}>Status</span>}
                        initialValue={true}
                    >
                        <Select>
                            <Option value={true}>Active</Option>
                            <Option value={false}>Inactive</Option>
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

export default UserForm;