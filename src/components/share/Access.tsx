import React from 'react';
import { Permission } from '@/config/permissions';
import { useAppSelector } from '@/redux/hooks';

interface AccessProps {
    permission: Partial<Permission>;
    hideChildren?: boolean;
    children: React.ReactNode;
}

const Access: React.FC<AccessProps> = ({ permission, hideChildren = false, children }) => {
    // Lấy user từ auth slice
    const user = useAppSelector(state => state.auth.user);

    // Lấy danh sách permissions user, có thể là undefined nếu user chưa login
    const userPermissions = user?.role?.permissions || [];

    const hasAccess = userPermissions.some(
        (p) => p.endpoint === permission.endpoint && p.method === permission.method
    );

    if (!hasAccess && hideChildren) return null; // ẩn children nếu không có quyền
    return <>{children}</>;
};

export default Access;
