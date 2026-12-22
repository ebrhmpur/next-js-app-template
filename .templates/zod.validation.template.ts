// import { z } from "zod";
// import type {createRecordParamsTypes, updateRecordParamsTypes, getRecordParamsTypes, deleteRecordParamsTypes} from "";

// ----------------------------------- section -----------------------------------

// const validationSchema : z.ZodType<createRecordParams> = zod-schema;

// type TValidationInput = z.input<typeof validationSchema>;

// type TValidationOutput = z.output<typeof validationSchema>;

// const validate = (params: TValidationInput ) => {
//   const result = validationSchema.safeParse(params); // or safeParseAsync if schema has async function

//   if (!result.success)
//     return {
//       ...result,
//       error: z.treeifyError(result.error),
//     };

//   return result;
// };

// export type { TValidationInput, TValidationOutput };
// export { validate };
