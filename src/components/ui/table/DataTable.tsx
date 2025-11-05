// src/components/ui/table/DataTable.tsx
import React, { useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import {
    Table as AntTable,
    Input,
    Button,
    Space,
    Card,
    Flex,
    Typography,
    Select,
    Pagination,
    Tooltip
} from 'antd';
import {
    SearchOutlined,
    ReloadOutlined,
    DownloadOutlined,
    SettingOutlined,
    FilterOutlined
} from '@ant-design/icons';
import { ActionType } from '@ant-design/pro-components';
import styles from '@/styles/components/ui/DataTable.module.css';

const { Title } = Typography;
const { Option } = Select;

type ColumnType = any;

interface PaginationProps {
    current: number;
    pageSize: number;
    total: number;
    showSizeChanger?: boolean;
    showTotal?: (total: number, range: [number, number]) => React.ReactNode;
}

interface DataTableProps<T = any> {
    actionRef?: React.RefObject<ActionType>;
    headerTitle?: string;
    rowKey?: string;
    loading?: boolean;
    columns: ColumnType[];
    dataSource: T[];
    request?: (params: any, sort?: any, filter?: any) => Promise<any> | void;
    scroll?: { x?: boolean | number | string; y?: boolean | number | string };
    pagination?: PaginationProps;
    rowSelection?: false | object;
    toolBarRender?: (action?: any, rows?: any[]) => React.ReactNode;
}

const DataTable = <T,>({
    actionRef,
    headerTitle,
    rowKey = 'id',
    loading,
    columns,
    dataSource,
    request,
    scroll,
    pagination,
    rowSelection = false,
    toolBarRender,
}: DataTableProps<T>) => {
    const internalRef = useRef<ActionType | null>(null);
    useImperativeHandle(actionRef as any, () => ({
        reload: () => {
            doRequest({ current: currentPage, pageSize: currentPageSize, search: searchValue });
        },
    }));

    const [searchValue, setSearchValue] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(pagination?.current ?? 1);
    const [currentPageSize, setCurrentPageSize] = useState<number>(pagination?.pageSize ?? 10);

    const lastParamsRef = useRef<any>({});

    const currentParams = useMemo(() => ({
        current: currentPage,
        pageSize: currentPageSize,
        search: searchValue
    }), [currentPage, currentPageSize, searchValue]);

    const doRequest = async (params: any) => {
        lastParamsRef.current = params;
        if (request) {
            try {
                await request(
                    {
                        ...params,
                        current: params.current,
                        pageSize: params.pageSize,
                        name: params.search || undefined,
                    },
                    undefined,
                    undefined
                );
            } catch {
                // parent handles errors
            }
        }
    };

    useEffect(() => {
        doRequest({ ...currentParams });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage, currentPageSize]);

    const handleSearch = () => {
        setCurrentPage(1);
        doRequest({ current: 1, pageSize: currentPageSize, search: searchValue });
    };

    const handleReset = () => {
        setSearchValue('');
        setCurrentPage(1);
        setCurrentPageSize(pagination?.pageSize ?? 10);
        doRequest({ current: 1, pageSize: pagination?.pageSize ?? 10, search: '' });
    };

    const onPageChange = (page: number, size?: number) => {
        setCurrentPage(page);
        if (size && size !== currentPageSize) setCurrentPageSize(size);
        doRequest({ current: page, pageSize: size ?? currentPageSize, search: searchValue });
    };

    const antColumns = columns.map((c: ColumnType) => ({
        title: c.title,
        dataIndex: c.dataIndex ?? c.key,
        key: c.key,
        width: c.width,
        align: c.align,
        render: c.render,
        sorter: !!c.sorter,
        ellipsis: true, // Auto ellipsis for long text
    }));

    return (
        <div className={styles.container}>
            {/* Header với search và actions */}
            <Card
                className={styles.headerCard}
                bodyStyle={{ padding: '20px 24px' }}
            >
                <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
                    {/* Left: Search Section */}
                    <Flex gap={12} align="center" style={{ flex: 1, minWidth: 300 }}>
                        <Input.Search
                            placeholder="Search users, emails, roles..."
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            onSearch={handleSearch}
                            enterButton={
                                <Button type="primary" icon={<SearchOutlined />}>
                                    Search
                                </Button>
                            }
                            style={{ maxWidth: 400 }}
                            size="middle"
                        />

                        <Button
                            icon={<ReloadOutlined />}
                            onClick={handleReset}
                            size="middle"
                        >
                            Reset
                        </Button>
                    </Flex>

                    {/* Right: Action Buttons */}
                    <Flex gap={8} align="center">
                        <Tooltip title="Filter">
                            <Button
                                icon={<FilterOutlined />}
                                size="middle"
                                type="text"
                            />
                        </Tooltip>

                        <Tooltip title="Export Data">
                            <Button
                                icon={<DownloadOutlined />}
                                size="middle"
                                type="text"
                            />
                        </Tooltip>

                        <Tooltip title="Table Settings">
                            <Button
                                icon={<SettingOutlined />}
                                size="middle"
                                type="text"
                            />
                        </Tooltip>

                        {/* Custom toolbar */}
                        {toolBarRender && (
                            <div className={styles.customToolbar}>
                                {toolBarRender(internalRef.current, [])}
                            </div>
                        )}
                    </Flex>
                </Flex>
            </Card>

            {/* Main Table Card */}
            <Card
                className={styles.tableCard}
                title={headerTitle && (
                    <Title level={4} style={{ margin: 0, fontWeight: 600 }}>
                        {headerTitle}
                    </Title>
                )}
                bodyStyle={{ padding: 0 }}
            >
                <AntTable
                    rowKey={rowKey}
                    loading={loading}
                    columns={antColumns}
                    dataSource={dataSource}
                    pagination={false}
                    rowSelection={rowSelection || undefined}
                    size="middle"
                    className={styles.customTable}
                />

                {/* Custom Pagination */}
                {pagination && (
                    <div className={styles.paginationWrapper}>
                        <Flex justify="space-between" align="center" wrap="wrap">
                            {/* Pagination Info */}
                            <div className={styles.paginationInfo}>
                                {pagination.showTotal
                                    ? pagination.showTotal(
                                        pagination.total,
                                        [(currentPage - 1) * currentPageSize + 1,
                                        Math.min(currentPage * currentPageSize, pagination.total)]
                                    )
                                    : `Showing ${(currentPage - 1) * currentPageSize + 1}-${Math.min(currentPage * currentPageSize, pagination.total)} of ${pagination.total} results`
                                }
                            </div>

                            {/* Pagination Controls */}
                            <Flex gap={16} align="center">
                                <Select
                                    value={currentPageSize}
                                    onChange={(size) => onPageChange(1, size)}
                                    size="small"
                                    style={{ width: 100 }}
                                >
                                    <Option value={10}>10 / page</Option>
                                    <Option value={20}>20 / page</Option>
                                    <Option value={50}>50 / page</Option>
                                    <Option value={100}>100 / page</Option>
                                </Select>

                                <Pagination
                                    current={currentPage}
                                    pageSize={currentPageSize}
                                    total={pagination.total}
                                    showSizeChanger={false}
                                    showQuickJumper
                                    onChange={onPageChange}
                                    size="small"
                                />
                            </Flex>
                        </Flex>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default DataTable;