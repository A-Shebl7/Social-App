import * as z from "zod"

export const LogScheme = z.object({
  email:z.string().nonempty(`This field is Required!`).email(),
  password:z.string().nonempty(`This field is Required!`).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,}$/,`Password must be at least 8 characters long and include an uppercase letter,a lowercase letter , a number , and a special character(@$!%*?&)`),
})



export type LogDataType = z.infer<typeof LogScheme>