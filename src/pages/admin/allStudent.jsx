import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, deleteStudent, fetchStudents } from '../../component/redux/admin/studentSlice';
import { Table, Card, Form, Input, Button, Space, message, Modal } from 'antd';
import { PlusOutlined, DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons';

const { confirm } = Modal;

function AllStudent() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(state => state.students);
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleAdd = async (values) => {
    setIsLoading(true);
    try {
      await dispatch(addStudent(values)).unwrap();
      message.success('Student added successfully');
      form.resetFields();
    } catch (err) {
      message.error(err.message || 'Failed to add student');
    } finally {
      setIsLoading(false);
    }
  };

  const showDeleteConfirm = (id) => {
    confirm({
      title: 'Are you sure you want to delete this student?',
      icon: <ExclamationCircleOutlined />,
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        return dispatch(deleteStudent(id))
          .unwrap()
          .then(() => {
            message.success('Student deleted successfully');
          })
          .catch((err) => {
            message.error(err.message || 'Failed to delete student');
          });
      },
    });
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            danger 
            icon={<DeleteOutlined />} 
            onClick={() => showDeleteConfirm(record._id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Card 
        title="Student Management" 
        bordered={false}
        extra={
          <Button 
            // type="primary" 
            icon={<PlusOutlined />}
            onClick={() => form.submit()}
            loading={isLoading}
            className='bg-black'
          >
            Add Student
          </Button>
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAdd}
          className="mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: 'Please input student name!' }]}
            >
              <Input placeholder="Student name" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please input student email!' },
                { type: 'email', message: 'Please input valid email!' }
              ]}
            >
              <Input placeholder="student@example.com" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please input password!' }]}
            >
              <Input.Password placeholder="Password" />
            </Form.Item>
          </div>
        </Form>

        <Table 
          columns={columns} 
          dataSource={list} 
          rowKey="_id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
}

export default AllStudent;