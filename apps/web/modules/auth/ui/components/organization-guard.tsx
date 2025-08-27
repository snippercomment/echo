"use client";

import { useOrganization } from "@clerk/nextjs";
import { AuthLayout } from "../layouts/auth-layout";
import { OrgSelectionView } from "../views/org-selection-view";


export const OrganizationGuard = ({children}:{children: React.ReactNode;})=>{
    const {organization} = useOrganization();
     // Lấy ra thông tin organization từ Clerk. 
    // Nếu user đang trong 1 tổ chức → có object organization. 
    // Nếu chưa tạo/chưa join → organization = null.
    if(!organization){
        // Nếu chưa có organization
        return(
            <AuthLayout>
               <OrgSelectionView/>
            </AuthLayout>
        )
          // Render AuthLayout với thông báo "Create an organization!" 
        // (ép user tạo/join 1 organization trước khi dùng app).
    }
    return(
        <>
            {children}
        </>
    );
};