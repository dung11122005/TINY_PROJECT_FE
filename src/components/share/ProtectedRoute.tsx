import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/redux/hooks";
import NotPermitted from "./not-permitted";
import Loading from "./loading";

const RoleBaseRoute = (props: any) => {
    const user = useAppSelector(state => state.auth.user);
    const userRole = user?.role?.name;

    if (['Admin', 'Teacher'].includes(userRole || '')) {
        return (<>{props.children}</>)
    } else {
        return (<NotPermitted />)
    }
}

const ProtectedRoute = (props: any) => {
    const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
    const isLoading = useAppSelector(state => state.auth.isLoading || false);

    return (
        <>
            {isLoading === true ?
                <Loading />
                :
                <>
                    {isAuthenticated === true ?
                        <>
                            <RoleBaseRoute>
                                {props.children}
                            </RoleBaseRoute>
                        </>
                        :
                        <Navigate to='/login' replace />
                    }
                </>
            }
        </>
    )
}

export default ProtectedRoute;