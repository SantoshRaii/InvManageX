import { sequelize } from "../config/db.js";
import { User } from "./user.js";
import {Category} from "./category.js";
import { Product } from "./product.js";
import Order from "./order.js";
import OrderItem from "./orderItem.js";

// Associations
User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });

Order.hasMany(OrderItem, { foreignKey: "orderId", onDelete: "CASCADE" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

Product.hasMany(OrderItem, { foreignKey: "productId" });
OrderItem.belongsTo(Product, { foreignKey: "productId" });

Category.hasMany(Product, { foreignKey: "categoryId" });
Product.belongsTo(Category, { foreignKey: "categoryId" });

export { sequelize, User, Category, Product, Order, OrderItem };
