'use client';
import {PageContainer} from '@/components/container';
import {DashboardCard, VirtualizedTable } from '@/components';
import {  userMgmtTableHeaders } from './const';
import { useEffect, useState } from 'react';
import { useUserServiceApi } from '@/hooks';


export default function UserList () {

  const [ userList, setUserList ] = useState([]);

  const { callApi: getUsersList } = useUserServiceApi('/all', {
    method: 'GET',
    authenticated: true,
    onSuccess: (response) => {
      if(response.status == 200 && response.result ) {
        setUserList(response.result)
      }
    }
  })

  useEffect( () => {
    getUsersList();
  }, [] )


  return (
    <PageContainer title="User Management" description="User management page">
      <DashboardCard title="User Management">
        <VirtualizedTable headers={userMgmtTableHeaders} data={userList} />
      </DashboardCard>
    </PageContainer>
  );
};
