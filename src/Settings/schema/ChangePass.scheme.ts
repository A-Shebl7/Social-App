import * as z from "zod"

export const changePassScheme = z.object({
  password: z.string().nonempty(`This field is Required!`),
  newPassword: z.string().nonempty(`This field is Required!`).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,}$/, `Password must be at least 8 characters long and include an uppercase letter,a lowercase letter , a number , and a special character(@$!%*?&)`),
  rePassword: z.string().nonempty(`This field is Required!`),
}).refine((data) => data.newPassword === data.rePassword, { error: `password & rePassword dont match`, path: [`rePassword`] })

export type ChangePassDataType = z.infer<typeof changePassScheme>
