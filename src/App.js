import React, { useState, useEffect } from 'react';
import { Layout, Row, Col, Typography, message, Button, Space, Input } from 'antd';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;
const { Search } = Input;

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [likedUsers, setLikedUsers] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    console.log('Users state updated:', users);
    console.log('Users length:', users.length);
    
    if (searchTerm.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [users, searchTerm]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching users...');
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const userData = await response.json();
      console.log('Fetched user data:', userData);
      console.log('Number of users:', userData.length);
      
      setUsers(userData);
      setFilteredUsers(userData);
      message.success(`${userData.length} users loaded successfully!`);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.message);
      message.error(`Error loading users: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const generateAvatarUrl = (username) => {
    return `https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`;
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setEditModalVisible(true);
  };

  const handleSave = async (updatedUser) => {
    try {
      setSaveLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedUsers = users.map(user => 
        user.id === updatedUser.id ? updatedUser : user
      );
      
      setUsers(updatedUsers);
      setEditModalVisible(false);
      setEditingUser(null);
      message.success('User updated successfully!');
    } catch (err) {
      message.error('Failed to update user');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDelete = (userId) => {
    const updatedUsers = users.filter(user => user.id !== userId);
    setUsers(updatedUsers);
    setLikedUsers(prev => {
      const newLiked = new Set(prev);
      newLiked.delete(userId);
      return newLiked;
    });
    message.success('User deleted successfully!');
  };

  const handleLike = (userId) => {
    setLikedUsers(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(userId)) {
        newLiked.delete(userId);
      } else {
        newLiked.add(userId);
      }
      return newLiked;
    });
  };

  // Add debugging info
  console.log('Current state:', {
    loading,
    users: users.length,
    filteredUsers: filteredUsers.length,
    error
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <Layout className="app-layout">
        <Content className="app-content">
          <div className="content-container">
            <div className="no-results">
              <Title level={3}>Error Loading Users</Title>
              <p>{error}</p>
              <Button type="primary" onClick={fetchUsers}>
                Try Again
              </Button>
            </div>
          </div>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="header-content">
          <Title level={2}>User Profiles</Title>
        </div>
      </Header>
      
      <Content className="app-content">
        <div className="content-container">
          <div className="controls-section">
            <Row gutter={[16, 16]} align="middle" justify="space-between">
              {/* Search Box */}
              <Col xs={24} sm={24} md={16} lg={16} xl={18}>
                <Search
                  placeholder="Search users by name, username, email, or company..."
                  allowClear
                  enterButton={<SearchOutlined />}
                  size="large"
                  onSearch={(value) => setSearchTerm(value)}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ width: '100%' }}
                />
              </Col>

              {/* Refresh Button + User Count */}
              <Col xs={24} sm={24} md={8} lg={8} xl={6}>
                <Space direction="vertical" size="small" style={{ width: '100%' }}>
                  <Button 
                    type="primary" 
                    icon={<ReloadOutlined />} 
                    onClick={fetchUsers}
                    size="large"
                    block
                    style={{ width: '100%' }}
                  >
                    Refresh
                  </Button>
                  <div className="user-count-wrapper mobile-only">
                    <span className="user-count">
                      {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''} found
                    </span>
                  </div>
                </Space>
              </Col>
            </Row>
          </div>


          {filteredUsers.length === 0 && searchTerm ? (
            <div className="no-results">
              <Title level={3}>No users found</Title>
              <p>Try adjusting your search terms or clear the search to see all users.</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="no-results">
              <Title level={3}>No users available</Title>
              <p>Click refresh to load users.</p>
              <Button type="primary" onClick={fetchUsers}>
                Load Users
              </Button>
            </div>
          ) : (
            <Row gutter={[16, 16]}>
              {filteredUsers.map(user => {
                console.log('Rendering user:', user);
                return (
                  <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
                    <UserCard 
                      user={user}
                      avatarUrl={generateAvatarUrl(user.username)}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onLike={handleLike}
                      isLiked={likedUsers.has(user.id)}
                    />
                  </Col>
                );
              })}
            </Row>
          )}
        </div>
      </Content>

      <EditUserModal
        visible={editModalVisible}
        user={editingUser}
        onSave={handleSave}
        onCancel={() => {
          setEditModalVisible(false);
          setEditingUser(null);
        }}
        loading={saveLoading}
      />
    </Layout>
  );
}

export default App;