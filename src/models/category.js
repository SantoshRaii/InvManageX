// import { DataTypes } from "sequelize";
// import { sequelize } from "../config/db.js";

// export const Category = sequelize.define("Category", {
//   name: DataTypes.STRING
// });

import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Category = sequelize.define("Category", {
  name: DataTypes.STRING,
  uniqueId: {
    type: DataTypes.STRING,
    unique: true
  }
});

// Auto-generate uniqueId before create
Category.beforeCreate(async (category) => {
  const lastCategory = await Category.findOne({
    order: [['id', 'DESC']]
  });

  const nextId = lastCategory ? lastCategory.id + 1 : 1;
  category.uniqueId = `CAT-${String(nextId).padStart(3, '0')}`;
});
