import React, { useState, useEffect } from 'react';
import { Form, Input, Select, Button, Upload, Avatar, message } from 'antd';
import { HiUser, HiCamera } from 'react-icons/hi';
import FormDrawer from '@/components/admin/FormDrawer';
import styles from '@/styles/components/admin/FormDrawer.module.css';
import { IClass, IClassRequest, IUser, IUserRequest } from '@/types/backend';
import { callCreateClass, callCreateUser, callUpdateClass, callUpdateUser } from '@/config/api';

const { Option } = Select;

interface ClassFormProps {
    open: boolean;
    onClose: () => void;
    editingClass?: IClass | null;
    onSuccess: () => void;
}

const ClassForm: React.FC<ClassFormProps> = ({ open, onClose, editingClass, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const isEdit = !!editingClass;

    useEffect(() => {
        if (editingClass && open) {
            form.setFieldsValue({
                name: editingClass.name,
            });
        } else {
            form.resetFields();
        }
    }, [editingClass, open, form]);

    const handleSubmit = async (values: IClassRequest) => {
        setLoading(true);
        try {
            const payload: IClassRequest = {
                name: values.name,
            };

            if (isEdit && editingClass) {
                const res = await callUpdateClass(payload, editingClass.id);
                if (res.data.status !== 200) throw new Error("Update failed");
            } else {
                const res = await callCreateClass(payload);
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
                        name="name"
                        label={<span className={styles.label}>Full Name <span className={styles.required}>*</span></span>}
                        rules={[{ required: true, message: 'Please enter name' }]}
                    >
                        <Input placeholder="Enter name" />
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

export default ClassForm;