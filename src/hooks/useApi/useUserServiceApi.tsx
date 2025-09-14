
import { useRef, useState } from 'react';
import axios, { AxiosRequestConfig, AxiosResponse, CancelTokenSource } from 'axios';

import { store } from '@/redux';

interface UseAPIOptions extends AxiosRequestConfig {
  authenticated?: boolean; // If true, include auth token in headers
  onSuccess?: (data: any, status?: number) => void;
  onFailure?: (error: unknown) => void;
}


export const useUserServiceApi = (url: string, options: UseAPIOptions, byPassInterceptor: boolean = false) => {

    const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown | null>(null);
  const cancelTokenRef = useRef<CancelTokenSource | null>(null);

  const axiosInstance = axios.create({
    baseURL: 'http://localhost:8081/users',
  });

  axiosInstance.interceptors.request.use(
    request => {
      return request;
    },
    error => {
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(response => response);

  const cancelApiCall = (reason = 'Cancelled API!') => {
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel(reason);
    }
  };

  const fetchData = async (additionalParams?: any) => {
    const reduxAuthToken = store.getState().auth?.authToken;

    setIsLoading(true);
    // Cancel any previous request
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel('Request cancelled due to a new request.');
    }

    // Create a new CancelToken for the current request
    cancelTokenRef.current = axios.CancelToken.source();

    const requestBody = {
      ...options?.data,
      ...additionalParams, // Merge any additional data
    };
    try {
      const response: AxiosResponse = await axiosInstance(url, {
        ...options,
        headers: options?.authenticated ? {
         Authorization: `Bearer ${reduxAuthToken}`
        } : {},
        data: requestBody,
        cancelToken: cancelTokenRef.current.token, // Attaching the CancelToken
      });
      setData(response.data);
      if (options?.onSuccess) {
        options.onSuccess(response.data, response.status);
      }
    } catch (error: any) {
      if (axios.isCancel(error)) {
        console.log('Request cancelled:', error.message);
      } else {
        setError(error);
        if (options?.onFailure) {
          options.onFailure(error);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const callApi = (item?: any) => {
    fetchData(item);
  };

  return { data, isLoading, error, callApi, cancelApiCall };


}