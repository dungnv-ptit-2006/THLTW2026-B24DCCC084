import React, { useState, useEffect, useMemo } from 'react';
import { Card, Input, Pagination, Tag as AntTag, Row, Col, Empty, Spin } from 'antd';
import { SearchOutlined, CalendarOutlined, UserOutlined, EyeOutlined } from '@ant-design/icons';
import { BaiViet, Tag } from './types';
import moment from 'moment';
import { Link } from 'react-router-dom';

const { Search } = Input;

interface Props {
  baiViets: BaiViet[];
  tags: Tag[];
}

const BlogHome: React.FC<Props> = ({ baiViets, tags }) => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const pageSize = 9;

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchKeyword, selectedTag]);

  const filteredPosts = useMemo(() => {
    let posts = baiViets.filter(bv => bv.trangThai === 'dadang');
    
    if (selectedTag) {
      posts = posts.filter(bv => bv.tags.includes(selectedTag));
    }
    
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase();
      posts = posts.filter(bv => 
        bv.tieuDe.toLowerCase().includes(keyword) ||
        bv.tomTat.toLowerCase().includes(keyword) ||
        bv.tags.some(tagId => {
          const tag = tags.find(t => t.id === tagId);
          return tag?.name.toLowerCase().includes(keyword);
        })
      );
    }
    
    return posts;
  }, [baiViets, selectedTag, searchKeyword, tags]);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, currentPage]);

  const getTagName = (tagId: string) => {
    const tag = tags.find(t => t.id === tagId);
    return tag?.name || tagId;
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, marginBottom: 16 }}>Blog Cá Nhân</h1>
        <p style={{ color: '#666', fontSize: 18 }}>Chia sẻ kiến thức và trải nghiệm</p>
      </div>

      <div style={{ marginBottom: 24 }}>
        <Search
          placeholder="Tìm kiếm bài viết..."
          allowClear
          enterButton={<SearchOutlined />}
          size="large"
          onChange={(e) => setSearchKeyword(e.target.value)}
          style={{ maxWidth: 500, margin: '0 auto', display: 'block' }}
        />
      </div>

      <div style={{ marginBottom: 24, textAlign: 'center' }}>
        <AntTag
          style={{ cursor: 'pointer', marginBottom: 8 }}
          color={selectedTag === null ? 'blue' : 'default'}
          onClick={() => setSelectedTag(null)}
        >
          Tất cả
        </AntTag>
        {tags.map(tag => (
          <AntTag
            key={tag.id}
            style={{ cursor: 'pointer', marginBottom: 8 }}
            color={selectedTag === tag.id ? 'blue' : 'default'}
            onClick={() => setSelectedTag(tag.id)}
          >
            {tag.name}
          </AntTag>
        ))}
      </div>

      <Spin spinning={loading}>
        {filteredPosts.length === 0 ? (
          <Empty description="Không tìm thấy bài viết nào" />
        ) : (
          <>
            <Row gutter={[24, 24]}>
              {paginatedPosts.map(post => (
                <Col xs={24} sm={12} md={8} key={post.id}>
                  <Link to={`/bai-viet/${post.slug}`}>
                    <Card
                      hoverable
                      cover={
                        <img
                          alt={post.tieuDe}
                          src={post.anhDaiDien || 'https://via.placeholder.com/300x200?text=No+Image'}
                          style={{ height: 200, objectFit: 'cover' }}
                        />
                      }
                      style={{ height: '100%' }}
                    >
                      <Card.Meta
                        title={post.tieuDe}
                        description={
                          <div>
                            <p style={{ color: '#666', marginBottom: 12, lineHeight: 1.5 }}>
                              {post.tomTat?.substring(0, 100)}...
                            </p>
                            <div style={{ marginBottom: 8 }}>
                              {post.tags.map(tagId => (
                                <AntTag key={tagId} style={{ marginRight: 4 }}>
                                  {getTagName(tagId)}
                                </AntTag>
                              ))}
                            </div>
                            <div style={{ fontSize: 12, color: '#999' }}>
                              <span><CalendarOutlined /> {moment(post.ngayTao).format('DD/MM/YYYY')}</span>
                              <span style={{ marginLeft: 12 }}><UserOutlined /> {post.tacGia.ten}</span>
                              <span style={{ marginLeft: 12 }}><EyeOutlined /> {post.luotXem}</span>
                            </div>
                          </div>
                        }
                      />
                    </Card>
                  </Link>
                </Col>
              ))}
            </Row>
            
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Pagination
                current={currentPage}
                total={filteredPosts.length}
                pageSize={pageSize}
                onChange={setCurrentPage}
                showSizeChanger={false}
              />
            </div>
          </>
        )}
      </Spin>
    </div>
  );
};

export default BlogHome;