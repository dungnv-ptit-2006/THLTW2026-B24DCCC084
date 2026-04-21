import React, { useState, useEffect } from 'react';
import { Card, Tag as AntTag, Button, Row, Col, Divider, Typography, message, Spin } from 'antd';
import { ArrowLeftOutlined, CalendarOutlined, UserOutlined, EyeOutlined, TagOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { BaiViet, Tag } from '../components/types';
import moment from 'moment';
import { Link, useHistory } from 'umi';

const { Title } = Typography;

interface Props {
  baiViets: BaiViet[];
  tags: Tag[];
  onUpdateLuotXem: (id: string) => void;
  slug: string;
}

const BlogDetail: React.FC<Props> = ({ baiViets, tags, onUpdateLuotXem, slug }) => {
  const history = useHistory();
  const [baiViet, setBaiViet] = useState<BaiViet | null>(null);
  const [baiVietLienQuan, setBaiVietLienQuan] = useState<BaiViet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const post = baiViets.find(bv => bv.slug === slug && bv.trangThai === 'dadang');
    
    if (post) {
      setBaiViet(post);
      // Tăng lượt xem
      onUpdateLuotXem(post.id);
      
      // Lấy bài viết liên quan (cùng thẻ)
      const related = baiViets
        .filter(bv => 
          bv.id !== post.id && 
          bv.trangThai === 'dadang' &&
          bv.tags.some(tagId => post.tags.includes(tagId))
        )
        .slice(0, 3);
      setBaiVietLienQuan(related);
    } else {
      message.error('Không tìm thấy bài viết');
      history.push('/BlogCaNhan');
    }
    setLoading(false);
  }, [slug, baiViets, history, onUpdateLuotXem]);

  const getTagName = (tagId: string) => {
    const tag = tags.find(t => t.id === tagId);
    return tag?.name || tagId;
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 50 }}><Spin size="large" /></div>;
  }

  if (!baiViet) return null;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '24px' }}>
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => history.push('/BlogCaNhan')}
        style={{ marginBottom: 24 }}
      >
        Quay lại danh sách
      </Button>

      <Card>
        {/* Ảnh đại diện */}
        {baiViet.anhDaiDien && (
          <img
            src={baiViet.anhDaiDien}
            alt={baiViet.tieuDe}
            style={{ width: '100%', height: 400, objectFit: 'cover', borderRadius: 8, marginBottom: 24 }}
          />
        )}

        {/* Tiêu đề */}
        <Title level={1}>{baiViet.tieuDe}</Title>

        {/* Thông tin */}
        <div style={{ marginBottom: 24, color: '#666' }}>
          <span><CalendarOutlined /> {moment(baiViet.ngayTao).format('DD/MM/YYYY')}</span>
          <span style={{ marginLeft: 16 }}><UserOutlined /> {baiViet.tacGia.ten}</span>
          <span style={{ marginLeft: 16 }}><EyeOutlined /> {baiViet.luotXem} lượt xem</span>
        </div>

        {/* Tags */}
        {baiViet.tags.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <TagOutlined style={{ marginRight: 8 }} />
            {baiViet.tags.map(tagId => (
              <AntTag key={tagId} color="blue">
                {getTagName(tagId)}
              </AntTag>
            ))}
          </div>
        )}

        <Divider />

        {/* Nội dung Markdown */}
        <div className="markdown-body">
          <ReactMarkdown
            components={{
              code({ node, inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                return !inline && match ? (
                  <SyntaxHighlighter
                    style={vscDarkPlus as any}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              }
            }}
          >
            {baiViet.noiDung}
          </ReactMarkdown>
        </div>
      </Card>

      {/* Bài viết liên quan */}
      {baiVietLienQuan.length > 0 && (
        <>
          <Divider orientation="left">Bài viết liên quan</Divider>
          <Row gutter={[16, 16]}>
            {baiVietLienQuan.map(post => (
              <Col xs={24} sm={12} md={8} key={post.id}>
                <Link to={`/BlogCaNhan/bai-viet/${post.slug}`}>
                  <Card
                    hoverable
                    cover={
                      <img
                        alt={post.tieuDe}
                        src={post.anhDaiDien || 'https://via.placeholder.com/300x150?text=No+Image'}
                        style={{ height: 150, objectFit: 'cover' }}
                      />
                    }
                  >
                    <Card.Meta
                      title={post.tieuDe}
                      description={moment(post.ngayTao).format('DD/MM/YYYY')}
                    />
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </>
      )}

      <style>{`
        .markdown-body {
          font-size: 16px;
          line-height: 1.8;
        }
        .markdown-body h1, .markdown-body h2, .markdown-body h3 {
          margin-top: 24px;
          margin-bottom: 16px;
        }
        .markdown-body p {
          margin-bottom: 16px;
        }
        .markdown-body pre {
          background: #282c34;
          padding: 16px;
          border-radius: 8px;
          overflow-x: auto;
        }
        .markdown-body code {
          background: #f5f5f5;
          padding: 2px 6px;
          border-radius: 4px;
        }
        .markdown-body img {
          max-width: 100%;
        }
      `}</style>
    </div>
  );
};

export default BlogDetail;