import React, { useState } from 'react';
import { Upload, Button, message, Table, Alert, Space, Divider, Card, Typography, Tooltip } from 'antd';
import { UploadOutlined, DownloadOutlined, FileTextOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import type { UploadFile, UploadProps } from 'antd';

const { Title, Paragraph, Text } = Typography;

interface SalesData {
  id: string;
  date: string;
  region: string;
  salesPerson: string;
  product: string;
  amount: number;
  quantity: number;
  status: 'success' | 'error';
  error?: string;
}

const SalesDataImport: React.FC = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [importedData, setImportedData] = useState<SalesData[]>([]);
  const [validData, setValidData] = useState<SalesData[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  // 模拟解析文件的函数
  const parseFile = (file: File): Promise<SalesData[]> => {
    return new Promise((resolve) => {
      // 模拟文件解析延迟
      setTimeout(() => {
        // 模拟解析结果，包含一些错误数据
        const mockData: SalesData[] = [
          {
            id: '1',
            date: '2026-01-01',
            region: '华东',
            salesPerson: '张三',
            product: '产品A',
            amount: 1000,
            quantity: 10,
            status: 'success'
          },
          {
            id: '2',
            date: '2026-01-02',
            region: '华南',
            salesPerson: '李四',
            product: '产品B',
            amount: 2000,
            quantity: 20,
            status: 'success'
          },
          {
            id: '3',
            date: '2026-01-03',
            region: '华北',
            salesPerson: '王五',
            product: '产品C',
            amount: -500, // 错误数据：金额为负数
            quantity: 5,
            status: 'error',
            error: '金额不能为负数'
          },
          {
            id: '4',
            date: '2026-01-04',
            region: '华中',
            salesPerson: '赵六',
            product: '产品D',
            amount: 1500,
            quantity: -2, // 错误数据：数量为负数
            status: 'error',
            error: '数量不能为负数'
          }
        ];
        resolve(mockData);
      }, 1000);
    });
  };

  const handleUpload: UploadProps['onChange'] = async (info) => {
    const { status } = info.file;
    if (status === 'done') {
      message.success(`${info.file.name} 文件上传成功`);
      setFileList([info.file]);
      setIsImporting(true);
      setError(null);
      setSuccess(false);

      try {
        // 模拟解析文件
        const data = await parseFile(info.file.originFileObj as File);
        setImportedData(data);
        
        // 分离有效数据和错误数据
        const validItems = data.filter(item => item.status === 'success');
        const errorItems = data.filter(item => item.status === 'error');
        setValidData(validItems);
        
        if (errorItems.length > 0) {
          // 显示详细错误提示
          const errorDetails = errorItems.map((item, index) => `第${index + 1}行: ${item.error}`).join('\n');
          message.warning(`数据导入完成，但有 ${errorItems.length} 条数据存在错误:\n${errorDetails}`);
          setSuccess(false);
        } else {
          // 模拟更新业务数据
          message.success('数据导入成功，业务数据已更新');
          setSuccess(true);
        }
      } catch (err) {
        setError('文件解析失败，请检查文件格式');
        message.error('文件解析失败');
      } finally {
        setIsImporting(false);
      }
    } else if (status === 'error') {
      message.error(`${info.file.name} 文件上传失败`);
      setError('文件上传失败，请重试');
    }
  };

  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isCSV = file.type === 'text/csv' || file.name.endsWith('.csv');
    const isXLSX = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.name.endsWith('.xlsx');
    const isExcel = file.type === 'application/vnd.ms-excel' || file.name.endsWith('.xls');

    if (!isCSV && !isXLSX && !isExcel) {
      message.error('仅支持 CSV、XLSX 和 XLS 格式的文件');
      return false;
    }

    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('文件大小不能超过 2MB');
      return false;
    }

    return true;
  };

  // 下载模板文件的函数
  const handleDownloadTemplate = () => {
    // 模板内容
    const templateContent = `日期,区域,销售人员,产品,金额,数量
2026-01-01,华东,张三,产品A,1000,10
2026-01-02,华南,李四,产品B,2000,20
2026-01-03,华北,王五,产品C,1500,15
2026-01-04,华中,赵六,产品D,3000,30
2026-01-05,西南,孙七,产品E,2500,25`;
    
    // 添加BOM标记以确保中文正确显示
    const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
    const blob = new Blob([bom, templateContent], { type: 'text/csv;charset=utf-8;' });
    
    // 创建URL对象
    const url = URL.createObjectURL(blob);
    
    // 创建a标签
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', '销售数据导入模板.csv');
    
    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 释放URL对象
    URL.revokeObjectURL(url);
    
    message.success('模板下载成功');
  };

  // 表格列配置
  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '区域',
      dataIndex: 'region',
      key: 'region',
    },
    {
      title: '销售人员',
      dataIndex: 'salesPerson',
      key: 'salesPerson',
    },
    {
      title: '产品',
      dataIndex: 'product',
      key: 'product',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: SalesData) => {
        if (status === 'success') {
          return (
            <span style={{ color: '#52c41a' }}>
              <CheckCircleOutlined /> 成功
            </span>
          );
        } else {
          return (
            <Tooltip title={record.error} placement="top">
              <span style={{ color: '#ff4d4f', fontWeight: 'bold' }}>
                <CloseCircleOutlined /> 错误
              </span>
            </Tooltip>
          );
        }
      },
    },
    {
      title: '错误信息',
      dataIndex: 'error',
      key: 'error',
      render: (error: string) => {
        if (error) {
          return (
            <span style={{ color: '#ff4d4f', fontSize: '12px' }}>
              {error}
            </span>
          );
        }
        return '-';
      },
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Title level={2}>销售数据导入</Title>
      
      <Card style={{ marginBottom: 20 }}>
        <Title level={4}>导入说明</Title>
        <Paragraph>
          <Text strong>支持格式：</Text> CSV、XLSX、XLS<br />
          <Text strong>文件大小：</Text> 不超过 2MB<br />
          <Text strong>数据格式：</Text> 请按照模板格式填写数据，确保字段正确<br />
          <Text strong>必填字段：</Text> 日期、区域、销售人员、产品、金额、数量
        </Paragraph>
        
        <Space style={{ marginTop: 10 }}>
          <Button 
            icon={<DownloadOutlined />} 
            onClick={handleDownloadTemplate}
          >
            下载导入模板
          </Button>
        </Space>
      </Card>
      
      <Card style={{ marginBottom: 20 }}>
        <Title level={4}>上传文件</Title>
        <Upload
          name="file"
          fileList={fileList}
          onChange={handleUpload}
          beforeUpload={beforeUpload}
          maxCount={1}
          showUploadList={true}
          disabled={isImporting}
          action="#"
          customRequest={(options) => {
            // 模拟上传成功
            setTimeout(() => {
              options.onSuccess?.({});
            }, 500);
          }}
        >
          <Button icon={<UploadOutlined />} disabled={isImporting}>
            {isImporting ? '导入中...' : '点击上传'}
          </Button>
        </Upload>
        
        {error && (
          <Alert 
            message="错误" 
            description={error} 
            type="error" 
            showIcon 
            style={{ marginTop: 16 }}
          />
        )}
        
        {success && (
          <Alert 
            message="成功" 
            description="数据导入成功" 
            type="success" 
            showIcon 
            style={{ marginTop: 16 }}
          />
        )}
      </Card>
      
      {validData.length > 0 && (
        <Card style={{ marginBottom: 20 }}>
          <Title level={4}>有效数据</Title>
          <Table 
            columns={columns.filter(col => col.key !== 'error')} 
            dataSource={validData} 
            rowKey="id" 
            pagination={false}
          />
        </Card>
      )}
      
      {importedData.length > 0 && (
        <Card>
          <Title level={4}>导入结果</Title>
          <Table 
            columns={columns} 
            dataSource={importedData} 
            rowKey="id" 
            pagination={false}
          />
        </Card>
      )}
    </div>
  );
};

export default SalesDataImport;