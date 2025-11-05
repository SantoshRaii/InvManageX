import { sequelize, Order, OrderItem, Product } from "../models/index.js";

export const createOrder = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const userId = req.user?.id;
    const { items } = req.body; // items = [{ productId, quantity }, ...]

    if (!Array.isArray(items) || items.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: "items array required" });
    }

    let total = 0;
    const orderItemsPayload = [];

    // load products to validate and compute price
    for (const it of items) {
      const { productId, quantity } = it;
      if (!productId || !quantity || quantity <= 0) {
        await t.rollback();
        return res.status(400).json({ message: "productId and positive quantity required" });
      }

      const product = await Product.findByPk(productId, { transaction: t });
      if (!product) {
        await t.rollback();
        return res.status(404).json({ message: `Product ${productId} not found` });
      }

      const linePrice = parseFloat(product.price) * quantity;
      total += linePrice;
      orderItemsPayload.push({
        productId,
        quantity,
        priceAtPurchase: product.price
      });
    }

    // create order
    const order = await Order.create({ totalAmount: total, userId, status: "pending" }, { transaction: t });

    // attach orderId to each order item and bulk create
    const orderItemsToCreate = orderItemsPayload.map(oi => ({ ...oi, orderId: order.id }));
    await OrderItem.bulkCreate(orderItemsToCreate, { transaction: t });

    await t.commit();

    // fetch order with items and product details
    const created = await Order.findByPk(order.id, {
      include: [{ model: OrderItem, include: [Product] }]
    });

    return res.status(201).json(created);

  } catch (err) {
    console.error("createOrderWithItems:", err);
    try { await t.rollback(); } catch(e){}
    return res.status(500).json({ message: "Server error" });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user?.id;
    const orders = await Order.findAll({
      where: { userId },
      include: [{ model: OrderItem, include: [Product] }],
      order: [["createdAt", "DESC"]]
    });
    return res.json(orders);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
