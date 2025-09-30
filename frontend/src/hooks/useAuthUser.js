// Since it is custom hook we have to add "use" prefix to the file name
import React from 'react'
import { getAuthUser } from '../lib/api';
import { useQuery } from '@tanstack/react-query';

const useAuthUser = () => {
  const authUser = useQuery({
    queryKey: ["authUser"],
    queryFn: getAuthUser,
    retry: false, // auth check
  });

  return {isLoading: authUser.isLoading, authUser: authUser.data?.user};
}

export default useAuthUser