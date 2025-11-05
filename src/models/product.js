// import { DataTypes } from "sequelize";
// import { sequelize } from "../config/db.js";
// import { Category } from "./category.js";

// export const Product = sequelize.define("Product", {
//   name: DataTypes.STRING,
//   price: DataTypes.FLOAT,
//   image: DataTypes.STRING,
//   categoryId: {
//     type: DataTypes.INTEGER,
//     allowNull: true
//   }
// });

// Product.belongsTo(Category, { foreignKey: "categoryId" });
// Category.hasMany(Product, { foreignKey: "categoryId" });

import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { Category } from "./category.js";

export const Product = sequelize.define("Product", {
  name: DataTypes.STRING,
  price: DataTypes.FLOAT,
  image: DataTypes.STRING,
  uniqueId: {
    type: DataTypes.STRING,
    unique: true
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
});

// Auto-generate unique product ID
Product.beforeCreate(async (product) => {
  const lastProduct = await Product.findOne({
    order: [['id', 'DESC']]
  });

  const nextId = lastProduct ? lastProduct.id + 1 : 1;
  product.uniqueId = `PROD-${String(nextId).padStart(3, '0')}`;
});

Product.belongsTo(Category, { foreignKey: "categoryId" });
Category.hasMany(Product, { foreignKey: "categoryId" });
