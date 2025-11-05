export interface IBackendRes<T> {
    error?: string | string[];
    message: string;
    status: number | string;
    data?: T;
}


export interface IModelPaginate<T> {
    meta: {
        page: number;
        pageSize: number;
        pages: number;
        total: number;
    },
    result: T[]
}


export interface IAccount {
    refresh: string;
    access: string;
    user: {
        id: string;
        email: string;
        full_name: string;
        role: {
            id: string;
            name: string;
            permissions: {
                id: string;
                name: string;
                code: string;
                endpoint: string
                method: string;
            }[]
        }
    }
}

export interface IGetAccount extends Omit<IAccount, "access", "refresh"> { }


// User
export interface IUser {
    id: string;
    email: string;
    full_name: string;
    is_active: boolean;
    is_staff: boolean;
    role: IRole | null;
}


export interface IUserRequest {
    email: string;
    full_name: string;
    password?: string;
    role_id?: number;
    is_active?: boolean;
    is_staff?: boolean;
}


// Permission
export interface IPermission {
    id?: string;
    name?: string;
    code?: string;
    endpoint?: string;
    method?: string;
    module?: string;
}


// Role
export interface IRole {
    id?: string;
    name: string;
    permissions?: IPermission[];
    permission_ids?: string[];
}

export interface IRoleRequest {
    name: string;
    permission_ids: number[];
}


// Class
export interface IClass {
    id: string;
    name: string;
}

export interface IClassRequest {
    name: string;
}


export interface IClassAddStudent {
    class_room: string;
    user_ids: number[];
}

// Student
export interface IStudent {
    id: string,
    user: IUser[],
}

export interface IStudentRequest {
    user_id: number;
    class_room_id: number
}




