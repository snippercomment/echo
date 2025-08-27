"use client";


import { Authenticated,Unauthenticated,AuthLoading } from "convex/react";
import { AuthLayout } from "../layouts/auth-layout";
import {SignInView} from "../views/sign-in-view";

export const AuthGuard = ({children}:{children:React.ReactNode}) =>{
    return(
        <>
            {/* Khi đang kiểm tra đăng nhập (loading) thì hiển thị layout với chữ "Loading..." */}
            <AuthLoading>
                <AuthLayout>
                    <p>Loading...</p>
                </AuthLayout>
            </AuthLoading>
           {/* Nếu user đã đăng nhập, render children (các trang/app bên trong) */}
            <Authenticated>
               {children}
            </Authenticated>
            {/* Nếu user chưa đăng nhập, hiển thị layout kèm giao diện SignInView */}
              <Unauthenticated>
                <AuthLayout>
                    <SignInView/>
                </AuthLayout>
            </Unauthenticated>
        </>
    );
}