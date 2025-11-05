export const ALL_PERMISSIONS = {
    USERS: {
        GET_PAGINATE: { name: "View users", method: "GET", endpoint: "/api/users/", module: "USER" },
        GET_BY_ID: { name: "Get user by ID", method: "GET", endpoint: "/api/users/{id}/", module: "USER" },
        CREATE: { name: "Create user", method: "POST", endpoint: "/api/users/", module: "USER" },
        UPDATE: { name: "Update user", method: "PUT", endpoint: "/api/users/{id}/", module: "USER" },
        DELETE: { name: "Delete user", method: "DELETE", endpoint: "/api/users/{id}/", module: "USER" },
    },
    ROLES: {
        GET_PAGINATE: { name: "View roles", method: "GET", endpoint: "/api/roles/", module: "ROLE" },
        GET_BY_ID: { name: "Get role by ID", method: "GET", endpoint: "/api/roles/{id}/", module: "ROLE" },
        CREATE: { name: "Create role", method: "POST", endpoint: "/api/roles/", module: "ROLE" },
        UPDATE: { name: "Update role", method: "PUT", endpoint: "/api/roles/{id}/", module: "ROLE" },
        DELETE: { name: "Delete role", method: "DELETE", endpoint: "/api/roles/{id}/", module: "ROLE" },
    },
    PERMISSIONS: {
        GET_PAGINATE: { name: "View permissions", method: "GET", endpoint: "/api/permissions/", module: "PERMISSION" },
        GET_BY_ID: { name: "Get permission by ID", method: "GET", endpoint: "/api/permissions/{id}/", module: "PERMISSION" },
        CREATE: { name: "Create permission", method: "POST", endpoint: "/api/permissions/", module: "PERMISSION" },
        UPDATE: { name: "Update permission", method: "PUT", endpoint: "/api/permissions/{id}/", module: "PERMISSION" },
        DELETE: { name: "Delete permission", method: "DELETE", endpoint: "/api/permissions/{id}/", module: "PERMISSION" },
    },
    CLASSROOMS: {
        GET_PAGINATE: { name: "View classrooms", method: "GET", endpoint: "/api/classrooms/", module: "CLASSROOM" },
        GET_BY_ID: { name: "Get classroom by ID", method: "GET", endpoint: "/api/classrooms/{id}/", module: "CLASSROOM" },
        CREATE: { name: "Create classroom", method: "POST", endpoint: "/api/classrooms/", module: "CLASSROOM" },
        UPDATE: { name: "Update classroom", method: "PUT", endpoint: "/api/classrooms/{id}/", module: "CLASSROOM" },
        DELETE: { name: "Delete classroom", method: "DELETE", endpoint: "/api/classrooms/{id}/", module: "CLASSROOM" },
    },
    STUDENTS: {
        GET_PAGINATE: { name: "View students", method: "GET", endpoint: "/api/students/", module: "STUDENT" },
        GET_BY_ID: { name: "Get student by ID", method: "GET", endpoint: "/api/students/{id}/", module: "STUDENT" },
        CREATE: { name: "Create student", method: "POST", endpoint: "/api/students/", module: "STUDENT" },
        UPDATE: { name: "Update student", method: "PUT", endpoint: "/api/students/{id}/", module: "STUDENT" },
        DELETE: { name: "Delete student", method: "DELETE", endpoint: "/api/students/{id}/", module: "STUDENT" },
    },
} as const;

// Permission interface
export interface Permission {
    id: number;
    name: string;
    code: string;
    endpoint: string;
    method: string;
    module?: string;
}
