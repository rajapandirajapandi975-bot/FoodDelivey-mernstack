import { z } from "zod";
export const foodSchema = z.object({
    name: z.string().min(3, "Food name must contain at least 3 characters"),
    price: z.coerce.number().positive("Food price must be greater than 0"),
    category: z.string().min(3, "Food category is required"),

});