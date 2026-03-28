import { json } from "express";
import userModel from "../models/userModel.js";

const signin = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email, password });
  res.json({ name: user.name, email: user.email, role: user.role });
};

const signup = async (req, res) => {
  const user = await userModel.create(req.body);
  res.json(user)
};

const getUserInfo = async (req, res) => {
  try {

    const userId = req.params.id;

    const user = await userModel.findById(userId);

    res.render("users/Users", { user });

  } catch (error) {
    console.log(error);
    res.send("Error loading user");
  }
};

export { signin,signup ,getUserInfo};
