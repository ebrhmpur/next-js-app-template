// --------------- provider ---------------

// "use client";

// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useState } from "react";

// const ClientProviderReactQuery = ({
//   children,
// }: {
//   children: React.ReactNode;
// }) => {
//   const [queryClient] = useState(
//     () =>
//       new QueryClient({
//         defaultOptions: {
//           queries: {
//             staleTime: 60 * 1000,
//           },
//         },
//       }),
//   );

//   return (
//     <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
//   );
// };

// export default ClientProviderReactQuery;

//

//

// --------------- client query usage ---------------

// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// const useGetData = () => {
//   const {
//     data: getDataResult,
//     error,
//     isError,
//     isLoading,
//     isFetching,
//   } = useQuery({
//     queryKey: [],
//     queryFn: http_get_function,
//     retry: 4,
//     retryDelay: 200,
//     staleTime: 200000000 / 0,
//     gcTime: 300000000 / 0,
//   });
//   return { getDataResult, error, isError, isLoading, isFetching };
// };

// const useCreateData = () => {
//   const queryClient = useQueryClient();
//   const {
//     mutate: createData,
//     data: createDataResult,
//     error,
//     isError,
//     isPending,
//     isPaused,
//   } = useMutation({
//     mutationFn: http_function_postORput_,
//     retry: 4,
//     retryDelay: 200,
//     onError: async () => {},
//     onSuccess: async () => {
//       queryClient.invalidateQueries({
//         queryKey: [],
//       });
//     },
//   });
//   return { createData, createDataResult, error, isError, isPending, isPaused };
// };

// export { useGetData, useCreateData };
