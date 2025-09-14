"use client";
import Link from "next/link";
import { Grid, Box, Card, Stack, Typography } from "@mui/material";
// components
import {PageContainer} from "@/components/container";
import Logo from "@/app/(DashboardLayout)/layout/shared/logo/Logo";
import AuthLogin from "../auth/AuthLogin";
import { useDispatch } from "react-redux";
import { loadUserInfo, logoutUser } from "@/redux/reducers";
import { useRouter } from "next/navigation";
import { useUserServiceApi } from "@/hooks";

const Login2 = () => {

  const dispatch = useDispatch();
  const router = useRouter();

  const { callApi: loginUser } = useUserServiceApi('/login', {
    method: 'POST',
    onSuccess: (response) => {
      if(response.status == 200 && response.result ) {

        // Set the Auth Token and other user details

        dispatch(loadUserInfo({
          userInfo: {
            username: response.result.username,
            email: response.result.email,
            firstName: response.result.firstName,
            lastName: response.result.lastName,
            role: response.result.roles
          },
          authToken:response.result.authToken
        }));
        router.push("/")

      }
    },
    onFailure: (response) => {

    }
  })

  const handleLogin = (userLoginData: { username: string, password: string }) => {
    loginUser(userLoginData)
  }

  const handleLogout = () => {
    dispatch(logoutUser());
  }


  return (
    <PageContainer title="Login" description="this is Login page">
      <Box
        sx={{
          position: "relative",
          "&:before": {
            content: '""',
            background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
            backgroundSize: "400% 400%",
            animation: "gradient 15s ease infinite",
            position: "absolute",
            height: "100%",
            width: "100%",
            opacity: "0.3",
          },
        }}
      >
        <Grid
          container
          spacing={0}
          justifyContent="center"
          sx={{ height: "100vh" }}
        >
          <Grid
            display="flex"
            justifyContent="center"
            alignItems="center"
            size={{
              xs: 12,
              sm: 12,
              lg: 4,
              xl: 3
            }}>
            <Card
              elevation={9}
              sx={{ p: 4, zIndex: 1, width: "100%", maxWidth: "500px" }}
            >
              <Box display="flex" alignItems="center" justifyContent="center">
                <Logo />
              </Box>
              <AuthLogin
                subtext={
                  <Typography
                    variant="subtitle1"
                    textAlign="center"
                    color="textSecondary"
                    mb={1}
                  >
                    Your Manufacturing Partner
                  </Typography>
                }
                subtitle={
                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="center"
                    mt={3}
                  >
                    <Typography
                      color="textSecondary"
                      variant="h6"
                      fontWeight="500"
                    >
                      New to Modernize?
                    </Typography>
                    <Typography
                      component={Link}
                      href="/authentication/register"
                      fontWeight="500"
                      sx={{
                        textDecoration: "none",
                        color: "primary.main",
                      }}
                    >
                      Create an account
                    </Typography>
                  </Stack>
                }
                onLogin={handleLogin}
              />
            </Card>
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};
export default Login2;
