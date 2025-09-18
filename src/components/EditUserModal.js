import React, { useEffect } from 'react';
import { Modal, Form, Input, Button, Space } from 'antd';

const EditUserModal = ({ visible, user, onSave, onCancel, loading }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        website: user.website,
        companyName: user.company.name,
        city: user.address.city,
        street: user.address.street,
      });
    }
  }, [user, form]);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const updatedUser = {
        ...user,
        ...values,
        company: { ...user.company, name: values.companyName },
        address: { ...user.address, city: values.city, street: values.street }
      };
      onSave(updatedUser);
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  return (
    <Modal
      title="Edit User"
      open={visible}
      onCancel={onCancel}
      width={600}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="save" type="primary" loading={loading} onClick={handleSave}>
          Save Changes
        </Button>
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        name="editUser"
      >
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please input the name!' }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: 'Please input the username!' }]}
          >
            <Input placeholder="Enter username" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please input the email!' },
              { type: 'email', message: 'Please enter a valid email!' }
            ]}
          >
            <Input placeholder="Enter email address" />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone"
            rules={[{ required: true, message: 'Please input the phone number!' }]}
          >
            <Input placeholder="Enter phone number" />
          </Form.Item>

          <Form.Item
            name="website"
            label="Website"
            rules={[{ required: true, message: 'Please input the website!' }]}
          >
            <Input placeholder="Enter website" />
          </Form.Item>

          <Form.Item
            name="companyName"
            label="Company Name"
            rules={[{ required: true, message: 'Please input the company name!' }]}
          >
            <Input placeholder="Enter company name" />
          </Form.Item>

          <Form.Item
            name="city"
            label="City"
            rules={[{ required: true, message: 'Please input the city!' }]}
          >
            <Input placeholder="Enter city" />
          </Form.Item>

          <Form.Item
            name="street"
            label="Street"
            rules={[{ required: true, message: 'Please input the street!' }]}
          >
            <Input placeholder="Enter street address" />
          </Form.Item>
        </Space>
      </Form>
    </Modal>
  );
};

export default EditUserModal;