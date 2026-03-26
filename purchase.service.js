import { TicketModel } from "../dao/dao/ticket.model.js";

export const purchaseCart = async (cart, user) => {
  let total = 0;
  let notProcessed = [];

  for (const item of cart.products) {
    if (item.product.stock >= item.quantity) {
      item.product.stock -= item.quantity;
      total += item.product.price * item.quantity;
      await item.product.save();
    } else {
      notProcessed.push(item);
    }
  }

  const ticket = await TicketModel.create({
    code: crypto.randomUUID(),
    purchase_datetime: new Date(),
    amount: total,
    purchaser: user.email
  });

  return { ticket, notProcessed };
};