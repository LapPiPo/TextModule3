import React, { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AddProductPage() {
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        title: "",
        price: "",
        description: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = () => {
        const { title, price, description } = product;

        // Kiểm tra dữ liệu
        if (!title || !price || !description) {
            alert("Vui lòng nhập đầy đủ thông tin sản phẩm.");
            return;
        }

        if (Number(price) <= 0) {
            alert("Giá sản phẩm phải lớn hơn 0.");
            return;
        }

        // Gửi dữ liệu lên BE
        axios
            .post("http://localhost:3000/products", {
                title,
                price: Number(price),
                description,
            })
            .then(() => {
                alert("Thêm sản phẩm thành công!");
                navigate("/");
            })
            .catch((err) => {
                console.error("Lỗi khi thêm sản phẩm:", err);
                alert("Có lỗi xảy ra khi thêm sản phẩm.");
            });
    };

    return (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Paper elevation={3} sx={{ p: 4, maxWidth: 500, width: "100%" }}>
                <Typography variant="h5" gutterBottom>
                    Thêm sản phẩm vào danh sách
                </Typography>

                <Stack spacing={2}>
                    <TextField
                        label="Tên sản phẩm"
                        name="title"
                        value={product.title}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Giá"
                        name="price"
                        type="number"
                        value={product.price}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Mô tả"
                        name="description"
                        value={product.description}
                        onChange={handleChange}
                        multiline
                        rows={3}
                        fullWidth
                    />

                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button variant="contained" color="primary" onClick={handleSubmit}>
                            Thêm
                        </Button>
                        <Button variant="outlined" onClick={() => navigate(-1)}>
                            Trở lại
                        </Button>
                    </Stack>
                </Stack>
            </Paper>
        </Box>
    );
}