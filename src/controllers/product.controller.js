import { Op, Sequelize } from "sequelize";
import { Product } from "../models/product.js";
import { Category } from "../models/category.js";
import fs from "fs";
import csv from "csv-parser";
import ExcelJS from "exceljs";

export const createProduct = async (req, res) => {
  const product = await Product.create({
    name: req.body.name,
    price: req.body.price,
    image: req.file?.filename,
    CategoryId: req.body.categoryId
  });
  res.json(product);
};

// export const listProducts = async (req, res) => {
//   const { page=1, limit=10, sort, search } = req.query;

//   const result = await Product.findAndCountAll({
//     where: search ? { name: search } : {},
//     order: sort ? [["price", sort]] : [],
//     offset: (page - 1) * limit,
//     limit: +limit,
//     include: Category
//   });

//   res.json(result);
// };

// Get Products with Pagination, Search, Sort, Filter
// export const getProducts = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;
//     const offset = (page - 1) * limit;

//     const search = req.query.search || "";
//     const category = req.query.category || "";
//     const sort = req.query.sort || "asc"; // asc or desc

//     const whereCondition = {};

//     if (search) {
//       whereCondition.name = { [Op.like]: `%${search}%` };
//     }

//     if (category) {
//       whereCondition.categoryId = category;
//     }

//     const products = await Product.findAndCountAll({
//       where: whereCondition,
//       include: [
//         {
//           model: Category,
//           attributes: ["name"],
//         },
//       ],
//       order: [["price", sort.toLowerCase() === "desc" ? "DESC" : "ASC"]],
//       limit,
//       offset,
//     });

//     return res.json({
//       total: products.count,
//       page,
//       totalPages: Math.ceil(products.count / limit),
//       data: products.rows,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Something went wrong" });
//   }
// };

export const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const search = req.query.search || "";        // search by product name
    const category = req.query.category || "";    // search by category name or filter by ID
    const sort = req.query.sort || "asc";         // asc or desc

    const whereCondition = {};

    // Product name search
    if (search) {
      whereCondition.name = { [Op.like]: `%${search}%` };
    }

    // Category filter (by ID)
    if (category && !isNaN(category)) {
      whereCondition.categoryId = category;
    }

    const products = await Product.findAndCountAll({
      where: whereCondition,
      include: [
        {
          model: Category,
          attributes: ["name"],
          // Search category by its name
          ...(category && isNaN(category)
            ? {
                where: {
                  name: { [Op.like]: `%${category}%` }
                }
              }
            : {})
        },
      ],
      order: [["price", sort.toLowerCase() === "desc" ? "DESC" : "ASC"]],
      limit,
      offset,
    });

    return res.json({
      total: products.count,
      page,
      totalPages: Math.ceil(products.count / limit),
      data: products.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { name, price, categoryId } = req.body;
    const image = req.file?.path;

    await Product.update(
      { name, price, categoryId, ...(image && { image }) },
      { where: { id: req.params.id } }
    );

    res.json({ msg: "Product updated" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await Product.destroy({ where: { id: req.params.id } });
    res.json({ msg: "Product deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const bulkUploadProducts = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "CSV file is required" });
    }

    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", async () => {
        for (let row of results) {
          await Product.create({
            name: row.name,
            price: row.price,
            categoryId: row.categoryId,
          });
        }

        fs.unlinkSync(req.file.path); // delete temp file

        res.json({
          message: "Bulk upload complete",
          total: results.length,
        });
      });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Bulk upload failed" });
  }
};

export const exportProductsCSV = async (req, res) => {
  try {
    const products = await Product.findAll({ include: Category });

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=products.csv");

    res.write("Name,Price,Category\n");

    for (let p of products) {
      res.write(`${p.name},${p.price},${p.Category?.name}\n`);
    }

    res.end();
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "CSV export failed" });
  }
};

// ✅ XLSX Export (Excel)
export const exportProductsXLSX = async (req, res) => {
  try {
    const products = await Product.findAll({ include: Category });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Products");

    worksheet.columns = [
      { header: "Name", key: "name", width: 30 },
      { header: "Price", key: "price", width: 15 },
      { header: "Category", key: "category", width: 25 }
    ];

    products.forEach(p => {
      worksheet.addRow({
        name: p.name,
        price: p.price,
        category: p.Category?.name
      });
    });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=products.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Excel export failed" });
  }
};