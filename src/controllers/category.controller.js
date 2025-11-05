import { Category } from "../models/category.js";

export const createCategory = async (req, res) => {
  const cat = await Category.create(req.body);
  res.json(cat);
};

export const getCategories = async (_, res) => {
  res.json(await Category.findAll());
};

export const updateCategory = async (req, res) => {
  try {
    await Category.update({ name: req.body.name }, { where: { id: req.params.id } });
    res.json({ msg: "Category updated" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await Category.destroy({ where: { id: req.params.id } });
    res.json({ msg: "Category deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
