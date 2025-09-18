import React from 'react';
import { Card, Button, Avatar, Space, Typography, Divider } from 'antd';
import { EditOutlined, DeleteOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons';

const { Text, Title } = Typography;

const UserCard = ({ user, avatarUrl, onEdit, onDelete, onLike, isLiked }) => {
  const actions = [
    <Button 
      type="text" 
      icon={isLiked ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
      onClick={() => onLike(user.id)}
      size="small"
    >
      Like
    </Button>,
    <Button 
      type="text" 
      icon={<EditOutlined />}
      onClick={() => onEdit(user)}
      size="small"
    >
      Edit
    </Button>,
    <Button 
      type="text" 
      icon={<DeleteOutlined />}
      onClick={() => onDelete(user.id)}
      danger
      size="small"
    >
      Delete
    </Button>
  ];

  return (
    <Card
      actions={actions}
      hoverable
      style={{ height: '100%' }}
    >
      {/* Avatar Section */}
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <Avatar size={80} src={avatarUrl} />
      </div>
      
      {/* Name Section */}
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <Title level={4} style={{ margin: 0 }}>{user.name}</Title>
      </div>
      
      <Divider style={{ margin: '12px 0' }} />
      
      {/* Details Section */}
      <Space direction="vertical" size="small" style={{ width: '100%' }}>
        <div>
          <Text strong>Username: </Text>
          <Text>@{user.username}</Text>
        </div>
        <div>
          <Text strong>Email: </Text>
          <Text>{user.email}</Text>
        </div>
        <div>
          <Text strong>Phone: </Text>
          <Text>{user.phone}</Text>
        </div>
        <div>
          <Text strong>Website: </Text>
          <Text>{user.website}</Text>
        </div>
        <div>
          <Text strong>Company: </Text>
          <Text>{user.company.name}</Text>
        </div>
        <div>
          <Text strong>City: </Text>
          <Text>{user.address.city}</Text>
        </div>
      </Space>
    </Card>
  );
};

export default UserCard;