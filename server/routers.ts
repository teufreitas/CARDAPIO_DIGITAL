import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { createOrderSchema } from "@shared/schemas";
import { getActiveProducts, getActiveComplements, getActiveBeverages, createOrder, createOrderItems, getAllOrders, getOrdersByUserId } from "./db";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user?.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  menu: router({
    products: publicProcedure.query(async () => {
      return await getActiveProducts();
    }),
    complements: publicProcedure.query(async () => {
      return await getActiveComplements();
    }),
    beverages: publicProcedure.query(async () => {
      return await getActiveBeverages();
    }),
  }),

  orders: router({
    create: protectedProcedure
      .input(createOrderSchema)
      .mutation(async ({ input, ctx }) => {
        const totalPrice = input.items.reduce((sum, item) => sum + item.itemPrice * item.quantity, 0);
        
        const order = await createOrder({
          userId: ctx.user?.id,
          customerName: input.customerName,
          customerPhone: input.customerPhone,
          totalPrice: totalPrice.toString(),
          observations: input.observations,
          deliveryMethod: input.deliveryMethod,
          status: 'pending',
        });

        const orderId = (order as any).insertId || (order as any)[0]?.id;
        
        const items = input.items.map(item => ({
          orderId: orderId,
          productId: item.productId,
          itemName: item.itemName,
          itemPrice: item.itemPrice.toString(),
          quantity: item.quantity,
          observations: item.observations,
        }));

        await createOrderItems(items);

        return { success: true, orderId, totalPrice };
      }),
    
    list: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role === 'admin') {
        return await getAllOrders();
      }
      return await getOrdersByUserId(ctx.user?.id || 0);
    }),
  }),
});

export type AppRouter = typeof appRouter;
