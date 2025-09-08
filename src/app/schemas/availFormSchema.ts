import dayjs, { Dayjs } from "dayjs";
import { z } from "zod";

export const availFormSchema = z.object({
  checkIn: z.string().refine((val) => dayjs(val), 'Invalid date'),
  checkOut: z.string().refine((val) => dayjs(val), 'Invalid date'),
  guests: z.object({
    age: z.number().min(0),
    ageType: z.number().min(0).max(1),
    count: z.number().positive()
  }).refine((data) => data.ageType === 0 && data.age > 17, {
    message: `Idade inválida para criança`
  }).array()
}).refine((data) => dayjs(data.checkOut).isBefore(data.checkIn), {
  message: `o checkOut deve ser após a data de checkIn`
}).refine((data) => dayjs(data.checkIn).isAfter(dayjs().add(2, 'days')), {
  message: `A data de checkIn deve ser após ${dayjs().add(1, 'days')}`
})

export type IAvailForm = z.infer<typeof availFormSchema>

const zodDay = z.custom<Dayjs>();
