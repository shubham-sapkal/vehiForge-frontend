'use client';
import { Typography } from '@mui/material';
import {PageContainer} from '@/components/container';
import {DashboardCard, DemoTable} from '@/components';


export default function UserList () {
  return (
    <PageContainer title="User Management" description="User management page">
      <DashboardCard title="User Management">
        {/* <Typography>User Management</Typography> */}
      </DashboardCard>
    <DashboardCard>
        <DemoTable /> 
    </DashboardCard>
    </PageContainer>
  );
};
