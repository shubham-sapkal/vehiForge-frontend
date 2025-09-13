'use client';
import { Typography } from '@mui/material';
import {PageContainer} from '@/components/container';
import {DashboardCard} from '@/components';


const SamplePage = () => {
  return (
    <PageContainer title="Sample Page" description="this is Sample page">
      <DashboardCard title="Sample Page">
        <Typography>This is a sample page</Typography>
      </DashboardCard>
    </PageContainer>
  );
};

export default SamplePage;

