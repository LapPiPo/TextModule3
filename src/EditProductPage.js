import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Stack,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function EditProductPage() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [product, setProduct] = useState({
        title: "",
        price: "",
        description: "",
    });

    useEffect(() => {
        axios
            .get(`http://localhost:3000/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch((err) => {
                console.error("Lỗi khi lấy dữ liệu sản phẩm:", err);
                alert("Không thể tải thông tin sản phẩm.");
                navigate("/");
            });
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleUpdate = () => {
        const { title, price, description } = product;

        if (!title || !price || !description) {
            alert("Vui lòng nhập đầy đủ thông tin.");
            return;
        }

        if (Number(price) <= 0) {
            alert("Giá sản phẩm phải lớn hơn 0.");
            return;
        }

        axios
            .put(`http://localhost:3000/products/${id}`, {
                title,
                price: Number(price),
                description,
            })
            .then(() => {
                alert("Cập nhật sản phẩm thành công!");
                navigate("/");
            })
            .catch((err) => {
                console.error("Lỗi khi cập nhật sản phẩm:", err);
                alert("Có lỗi xảy ra khi cập nhật.");
            });
    };

    return (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Paper elevation={3} sx={{ p: 4, maxWidth: 500, width: "100%" }}>
                <Typography variant="h5" gutterBottom>
                    Màn hình Cập nhật một sản phẩm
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
                        <Button variant="contained" color="primary" onClick={handleUpdate}>
                            Sửa
                        </Button>
                        <Button variant="outlined" onClick={() => navigate(-1)}>
                            Trở về
                        </Button>
                    </Stack>
                </Stack>
            </Paper>
        </Box>
    );
}