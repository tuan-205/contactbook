const express = require("express");
const cors = require("cors");
const contactsRouter = require("./app/routes/contact.route");
const ApiError = require("./app/api-error");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contacts", contactsRouter);

app.get("/", (req, res) => {
    res.json({message: "Welcome to contact book application"});
});

// xu ly phan hoi ma 404
app.use((req, res, next) => {
    // code o day se chay khi khong co route duoc dinh nghia nao
    // khop voi yeu cau. Goi next() de chuyen sang middleware xu ly loi

    //console.log(reqqq.url); // thêm dòng này để cố tình gây lỗi bên phía backend dẫn đến mã lỗi 500

    return next(new ApiError(404, "Resource not found"));
});

// dinh nghia phan mem trung gian xu ly loi cuoi cung, sau cac lenh goi app.use() va cac dinh tuyen khac
app.use((err, req, res, next) => {
    // middleware xu ly loi tap trung
    // trong cac doan code xu ly o cac route, goi next(error) se chuyen ve middleware xu ly loi nay
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;