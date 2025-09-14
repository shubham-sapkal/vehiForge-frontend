'use client'
import { Grid, Box } from '@mui/material';
import {PageContainer} from '@/components';

import { SalesOverview, YearlyBreakup, RecentTransactions, ProductPerformance, Blog, MonthlyEarnings } from '@/components/dashboard'

import { useSelector } from 'react-redux';
import { RootState } from '@/redux';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const Dashboard = () => {

  const {
    isAuthenticated,
    userInfo,
    authToken
  } = useSelector( (state: RootState) => state.auth)

  const router = useRouter();

  console.log("userInfo", userInfo, authToken);


  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/authentication/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    // Show nothing or loader until redirect happens
    return <div>loading</div>;
  }



  return (
    <PageContainer title="Dashboard" description="this is Dashboard">
      <Box>
        <Grid container spacing={3}>
          <Grid
            size={{
              xs: 12,
              lg: 8
            }}>
            <SalesOverview />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4
            }}>
            <Grid container spacing={3}>
              <Grid size={12}>
                <YearlyBreakup />
              </Grid>
              <Grid size={12}>
                <MonthlyEarnings />
              </Grid>
            </Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4
            }}>
            <RecentTransactions />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8
            }}>
            <ProductPerformance />
          </Grid>
          <Grid size={12}>
            <Blog />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
}

export default Dashboard;
