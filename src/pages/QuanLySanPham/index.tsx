import React, { useState, useEffect } from 'react';
import { Button, Input, Space, message, Table, Modal, Form } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface ProductFormValues {
  name: string;
  price: string | number;
  quantity: string | number;
}

const initialProducts: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
  { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
  { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

interface ProductTableProps {
  data: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({ data, onEdit, onDelete }) => {
  const columns: ColumnsType<Product> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giá (VND)',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => price.toLocaleString('vi-VN'),
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: (a, b) => a.quantity - b.quantity,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record: Product) => (
        <Space>
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            onClick={() => onEdit(record)}
            size="small"
          >
            Sửa
          </Button>
          <Button 
            type="primary" 
            danger 
            icon={<DeleteOutlined />} 
            onClick={() => onDelete(record.id)}
            size="small"
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" />;
};

interface ProductFormModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: ProductFormValues) => void;
  initialValues?: Product | null;
  isEditing: boolean;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  initialValues,
  isEditing,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible && initialValues) {
      form.setFieldsValue({
        name: initialValues.name,
        price: initialValues.price,
        quantity: initialValues.quantity,
      });
    } else if (visible && !isEditing) {
      form.resetFields();
    }
  }, [visible, initialValues, form, isEditing]);

  const handleSubmit = () => {
    form
      .validateFields()
      .then((values) => {
        onSubmit(values);
        form.resetFields();
      })
      .catch((error) => {
        console.error('Validation failed:', error);
      });
  };

  return (
    <Modal
      title={isEditing ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      okText={isEditing ? 'Cập nhật' : 'Thêm'}
      cancelText="Hủy"
      afterClose={() => form.resetFields()}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Tên sản phẩm"
          rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
        >
          <Input placeholder="Nhập tên sản phẩm" />
        </Form.Item>

        <Form.Item
          name="price"
          label="Giá (VND)"
          rules={[
            { required: true, message: 'Vui lòng nhập giá sản phẩm!' },
            {
              validator: (_, value) => {
                if (value && Number(value) <= 0) {
                  return Promise.reject(new Error('Giá phải lớn hơn 0!'));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input type="number" placeholder="Nhập giá sản phẩm" min="0" />
        </Form.Item>

        <Form.Item
          name="quantity"
          label="Số lượng"
          rules={[
            { required: true, message: 'Vui lòng nhập số lượng!' },
            {
              validator: (_, value) => {
                if (value && Number(value) < 0) {
                  return Promise.reject(new Error('Số lượng không được âm!'));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input type="number" placeholder="Nhập số lượng" min="0" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

const ProductManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchText, setSearchText] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleAddProduct = (values: ProductFormValues) => {
    const newProduct: Product = {
      id: Date.now(),
      name: values.name,
      price: Number(values.price),
      quantity: Number(values.quantity),
    };
    setProducts([...products, newProduct]);
    message.success('Thêm sản phẩm thành công');
    setIsModalOpen(false);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleUpdateProduct = (values: ProductFormValues) => {
    if (editingProduct) {
      const updatedProducts = products.map((item) =>
        item.id === editingProduct.id
          ? {
              ...item,
              name: values.name,
              price: Number(values.price),
              quantity: Number(values.quantity),
            }
          : item
      );
      setProducts(updatedProducts);
      message.success('Cập nhật sản phẩm thành công');
      setIsModalOpen(false);
      setEditingProduct(null);
      setIsEditing(false);
    }
  };

  const handleDeleteProduct = (id: number) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa sản phẩm này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okType: 'danger',
      onOk: () => {
        setProducts(products.filter((item) => item.id !== id));
        message.success('Xóa sản phẩm thành công');
      },
    });
  };

  const handleFormSubmit = (values: ProductFormValues) => {
    if (isEditing) {
      handleUpdateProduct(values);
    } else {
      handleAddProduct(values);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setIsEditing(false);
  };

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={{ padding: 24 }}>
      <h2>Quản lý sản phẩm</h2>

      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm kiếm theo tên sản phẩm"
          allowClear
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
          enterButton
        />
        <Button type="primary" onClick={() => {
          setIsEditing(false);
          setIsModalOpen(true);
        }}>
          Thêm sản phẩm
        </Button>
      </Space>

      <ProductTable 
        data={filteredProducts} 
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct} 
      />

      <ProductFormModal
        visible={isModalOpen}
        onCancel={handleModalClose}
        onSubmit={handleFormSubmit}
        initialValues={editingProduct}
        isEditing={isEditing}
      />
    </div>
  );
};

export default ProductManagement;