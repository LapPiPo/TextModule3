// ProductDetailPage.js
import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ProductDetailPage() {
    const navigate = useNavigate();

    // Dữ liệu mẫu — bạn có thể lấy từ props hoặc API
    const product = {
        name: "Phone 12",
        description: "Iphone 12 mới 100%",
        price: 19000000,
    };

    return (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Paper elevation={3} sx={{ p: 4, maxWidth: 500, width: "100%" }}>
                <Typography variant="h5" gutterBottom>
                    Chi tiết sản phẩm
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                    <strong>Tên sản phẩm:</strong> {product.name}
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                    <strong>Mô tả:</strong> {product.description}
                </Typography>

                <Typography variant="body1" sx={{ mb: 4 }}>
                    <strong>Giá:</strong>{" "}
                    {product.price.toLocaleString("vi-VN")} VND
                </Typography>

                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(-1)}
                >
                    Trở lại
                </Button>
            </Paper>
        </Box>
    );
}