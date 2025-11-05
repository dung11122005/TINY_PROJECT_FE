import { IBackendRes, IAccount, IUser, IGetAccount, IPermission, IRole, IRoleRequest, IUserRequest, IClass, IClassRequest, IClassAddStudent, IStudent, IStudentRequest } from '@/types/backend';
import axios from '@/config/axios-customize';


// Module Auth
export const callRegister = (name: string, email: string, password: string, age: number, gender: string, address: string) => {
    return axios.post<IBackendRes<IUser>>('/api/register/', { name, email, password, age, gender, address })
}

export const callLogin = (email: string, password: string) => {
    return axios.post<IBackendRes<IAccount>>('/api/login/', { email, password })
}

export const callFetchAccount = () => {
    return axios.get<IBackendRes<IGetAccount>>('/api/account')
}

export const callRefreshToken = () => {
    return axios.get<IBackendRes<IAccount>>('/api/refresh')
}

export const callLogout = () => {
    return axios.post<IBackendRes<string>>('/api/logout')
}


// User
export const callFetchUser = () => {
    return axios.get<IBackendRes<IUser[]>>(`/api/users/`);
}

export const callCreateUser = (user: IUserRequest) => {
    return axios.post<IBackendRes<IUser>>('/api/users/', user)
}

export const callUpdateUser = (user: IUserRequest, id: string) => {
    return axios.put<IBackendRes<IUser>>(`/api/users/${id}/`, user)
}

export const callDeleteUser = (id: string) => {
    return axios.delete<IBackendRes<null>>(`/api/users/${id}/`);
}

export const callSearchUser = (q: string) => {
    return axios.get<IBackendRes<IUser[]>>(`/api/users/?q=${q}`);
};


// Permission
export const callFetchPermission = () => {
    return axios.get<IBackendRes<IPermission[]>>(`/api/permissions/`);
}


// Role
export const callFetchRole = () => {
    return axios.get<IBackendRes<IRole[]>>(`/api/roles/`);
}

export const callCreateRole = (role: IRoleRequest) => {
    return axios.post<IBackendRes<IRole>>('/api/roles/', role)
}

export const callUpdateRole = (role: IRoleRequest, id: string) => {
    return axios.put<IBackendRes<IRole>>(`/api/roles/${id}/`, role)
}

export const callDeleteRole = (id: string) => {
    return axios.delete<IBackendRes<null>>(`/api/roles/${id}/`);
}


// Class
export const callFetchClass = () => {
    return axios.get<IBackendRes<IClass[]>>(`/api/classrooms/`);
}

export const callCreateClass = (classrooms: IClassRequest) => {
    return axios.post<IBackendRes<IClass>>('/api/classrooms/', classrooms)
}

export const callUpdateClass = (classrooms: IClassRequest, id: string) => {
    return axios.put<IBackendRes<IClass>>(`/api/classrooms/${id}/`, classrooms)
}

export const callDeleteClass = (id: string) => {
    return axios.delete<IBackendRes<null>>(`/api/classrooms/${id}/`);
}

export const callAddStudentsToClass = (payload: IClassAddStudent) => {
    return axios.post<IBackendRes<IStudent[]>>(`/api/classrooms/${payload.class_room}/add_students/`, payload);
}

// Student
// export const callFetchStudent = () => {
//     return axios.get<IBackendRes<IStudent[]>>(`/api/students/`);
// }

export const callFetchStudent = (classId: string) => {
    return axios.get<IBackendRes<IStudent[]>>(`/api/students/?class_room_id=${classId}`);
}

export const callCreateStudent = (student: IStudentRequest) => {
    return axios.post<IBackendRes<IStudent>>('/api/students/', student)
}

export const callDeleteStudent = (id: string) => {
    return axios.delete<IBackendRes<null>>(`/api/students/${id}/`);
}