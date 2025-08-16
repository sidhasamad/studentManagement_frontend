import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCourses, createCourse, deleteCourse, updateCourse } from '../../component/redux/admin/courseSlice';
import { Table, Card, Form, Input, Button, Space, message, Modal, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { confirm } = Modal;

const AllCourses = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(state => state.course);
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    form.resetFields();
    setEditId(null);
    setIsModalVisible(false);
  };

  const handleSubmit = async (values) => {
    setConfirmLoading(true);
    try {
      if (editId) {
        await dispatch(updateCourse({ id: editId, courseData: values })).unwrap();
        message.success('Course updated successfully');
      } else {
        await dispatch(createCourse(values)).unwrap();
        message.success('Course created successfully');
      }
      form.resetFields();
      setEditId(null);
      setIsModalVisible(false);
    } catch (err) {
      message.error(err.message || 'Operation failed');
    } finally {
      setConfirmLoading(false);
    }
  };

  const handleEdit = (course) => {
    form.setFieldsValue({
      name: course.name,
      description: course.description,
      program: course.program
    });
    setEditId(course._id);
    setIsModalVisible(true);
  };

  const showDeleteConfirm = (id) => {
    confirm({
      title: 'Are you sure you want to delete this course?',
      icon: <ExclamationCircleOutlined />,
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        return dispatch(deleteCourse(id))
          .unwrap()
          .then(() => {
            message.success('Course deleted successfully');
          })
          .catch((err) => {
            message.error(err.message || 'Failed to delete course');
          });
      },
    });
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Program',
      dataIndex: 'program',
      key: 'program',
      render: (program) => <Tag color="blue">{program}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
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
        title="Course Management" 
        bordered={false}
        extra={
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={showModal}
          >
            Add Course
          </Button>
        }
      >
        <Table 
          columns={columns} 
          dataSource={list} 
          rowKey="_id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />

        <Modal
          title={editId ? "Edit Course" : "Add New Course"}
          visible={isModalVisible}
          onCancel={handleCancel}
          footer={null}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
          >
            <Form.Item
              name="name"
              label="Course Title"
              rules={[{ required: true, message: 'Please input course title!' }]}
            >
              <Input placeholder="Enter course title" />
            </Form.Item>

            <Form.Item
              name="description"
              label="Description"
              rules={[{ required: true, message: 'Please input course description!' }]}
            >
              <TextArea rows={4} placeholder="Enter course description" />
            </Form.Item>

            <Form.Item
              name="program"
              label="Program"
              rules={[{ required: true, message: 'Please select program!' }]}
            >
              <Input placeholder="Enter program name" />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={confirmLoading}
                className="mr-2"
              >
                {editId ? 'Update' : 'Submit'}
              </Button>
              <Button onClick={handleCancel}>
                Cancel
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </div>
  );
};

export default AllCourses;