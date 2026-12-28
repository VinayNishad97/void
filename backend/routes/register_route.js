import express from "express";
import Register from "../controller/Register.js";
const Router = express.Router();

Router.post("/register", (req, res) => {
    Register(req, res);
});

export default Router;
