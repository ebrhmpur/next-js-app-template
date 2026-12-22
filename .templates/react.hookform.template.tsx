// import { set, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// const ComponentForm = () => {
//   const {
//     register,
//     handleSubmit,
//     setError,
//     formState: { isLoading, errors },
//   } = useForm<TZodSchema>({ resolver: zodResolver(zod_schema) });

//   const handleSubmit = async (data: TZodSchema) => {
//     // reach only if validation was true
//     // mutate / validate / check logic

//     setError("field-name / root", { message: "error message" });
//   };

//   return (
//     <div>
//       <form onSubmit={handleSubmit(handleSubmit)}>
//         <input type="text" {...register("field-name")} />
//         <button disabled={isLoading}>sumbit</button>
//       </form>
//     </div>
//   );
// };
