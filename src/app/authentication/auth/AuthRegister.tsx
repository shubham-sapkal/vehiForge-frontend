import React, { use } from 'react';
import { Box, Typography, Button } from '@mui/material';
import Link from 'next/link';

import { CustomTextField } from '@/components';
import { Stack } from '@mui/system';
import { useUserServiceApi } from '@/hooks';
import { useRouter } from 'next/navigation';

interface registerType {
    title?: string;
    subtitle?: React.ReactNode;
    subtext?: React.ReactNode;
}

const AuthRegister = ({ title, subtitle, subtext }: registerType) => {

    // States
    const [userDetails, setUserDetails] = React.useState({
        username: "",
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        phoneNo: "",
    });

    // Hooks
    const router = useRouter();

    // API Calls
    const { callApi: registerUser } = useUserServiceApi('/create', {
        method: 'POST',
        data: userDetails,
        onSuccess: (response) => {
            if(response.status === 200 && response.result){
                router.push('/authentication/login');
            }
        }
    });


    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        
        setUserDetails({
            ...userDetails,
            [e.target.id]: e.target.value
        })

    }

    const handleOnRegister = () => {

        // TODO: Fields validation

        // Register API call
        registerUser();

    } 


    return (
    <>
        {title ? (
            <Typography fontWeight="700" variant="h2" mb={1}>
                {title}
            </Typography>
        ) : null}

        {subtext}

        <Box>
            <Stack mb={3}>
                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='name' mb="5px">Username</Typography>
                <CustomTextField id="username" value={userDetails.username} onChange={handleOnChange} variant="outlined" fullWidth />

                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='email' mb="5px" mt="25px">Email Address</Typography>
                <CustomTextField id="email" value={userDetails.email} onChange={handleOnChange} variant="outlined" fullWidth />

                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='email' mb="5px" mt="25px">First Name</Typography>
                <CustomTextField id="firstName" value={userDetails.firstName} onChange={handleOnChange} variant="outlined" fullWidth />

                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='email' mb="5px" mt="25px">Last Name</Typography>
                <CustomTextField id="lastName" value={userDetails.lastName} onChange={handleOnChange} variant="outlined" fullWidth />

                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='email' mb="5px" mt="25px">Phone No.</Typography>
                <CustomTextField id="phoneNo" value={userDetails.phoneNo} onChange={handleOnChange} variant="outlined" fullWidth />

                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='password' mb="5px" mt="25px">Password</Typography>
                <CustomTextField id="password" value={userDetails.password} type="password" onChange={handleOnChange} variant="outlined" fullWidth />
            </Stack>
            <Button onClick={handleOnRegister} color="primary" variant="contained" size="large" fullWidth>
                Sign Up
            </Button>
        </Box>
        {subtitle}
    </>
)

};

export default AuthRegister;
