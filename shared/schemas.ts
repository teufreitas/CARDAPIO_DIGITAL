import { z } from "zod";

export const createProductSchema = z.object({
  categoryId: z.number().int().positive(),
  name: z.string().min(3).max(255),
  description: z.string().max(1000).optional(),
  emoji: z.string().max(10).optional(),
  price: z.number().positive().max(99999.99),
  originalPrice: z.number().positive().optional(),
  imageUrl: z.string().url().max(500).optional(),
  tags: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
});

export const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

export const createComplementSchema = z.object({
  name: z.string().min(2).max(255),
  emoji: z.string().max(10).optional(),
  price: z.number().positive().max(99999.99),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
});

export const updateComplementSchema = createComplementSchema.partial();

export type CreateComplementInput = z.infer<typeof createComplementSchema>;
export type UpdateComplementInput = z.infer<typeof updateComplementSchema>;

export const createBeverageSchema = z.object({
  name: z.string().min(2).max(255),
  emoji: z.string().max(10).optional(),
  type: z.enum(["coca", "fanta", "sprite", "pepsi", "guarana", "agua"]),
  size350Price: z.number().positive().optional(),
  size600Price: z.number().positive().optional(),
  size500Price: z.number().positive().optional(),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
});

export const updateBeverageSchema = createBeverageSchema.partial();

export type CreateBeverageInput = z.infer<typeof createBeverageSchema>;
export type UpdateBeverageInput = z.infer<typeof updateBeverageSchema>;

export const orderItemSchema = z.object({
  productId: z.number().int().positive().optional(),
  itemName: z.string().min(1).max(255),
  itemPrice: z.number().positive().max(99999.99),
  quantity: z.number().int().positive().max(100),
  observations: z.string().max(500).optional(),
});

export const createOrderSchema = z.object({
  customerName: z.string().min(2).max(255),
  customerPhone: z.string().regex(/^\d{10,20}$/),
  items: z.array(orderItemSchema).min(1),
  observations: z.string().max(1000).optional(),
  deliveryMethod: z.enum(["whatsapp", "database", "email"]).default("whatsapp"),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type OrderItemInput = z.infer<typeof orderItemSchema>;

export const createCategorySchema = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
  displayOrder: z.number().int().default(0),
});

export const updateCategorySchema = createCategorySchema.partial();

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
