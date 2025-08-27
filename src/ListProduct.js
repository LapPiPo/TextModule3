import React, { useEffect, useState } from "react";
import {
    Box, Button, IconButton, Typography, Table,
    TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, DialogTitle, DialogActions, Dialog,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";



export default function ProductTable() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState(null);
    useEffect(() => {
        axios.get('http://localhost:3000/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error('Lỗi gọi API:', err));
    }, []);

    const handleDelete = () => {
        axios
            .delete(`http://localhost:3000/products/${selectedProductId}`)
            .then(() => {
                setProducts((prev) => prev.filter((p) => p.id !== selectedProductId));
                setOpen(false);
                setSelectedProductId(null);
            })
            .catch((err) => {
                console.error("Lỗi khi xoá sản phẩm:", err);
                alert("Có lỗi xảy ra khi xóa sản phẩm.");
                setOpen(false);
                setSelectedProductId(null);
            });
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
                Danh sách sản phẩm
            </Typography>

            <Button
                variant="contained"
                color="success"
                startIcon={<AddIcon />}
                sx={{ mb: 2 }}
                onClick={() => navigate("/add-product")}
            >
                Thêm mới
            </Button>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                        <TableRow>
                            <TableCell>#</TableCell>
                            <TableCell>Tên sản phẩm</TableCell>
                            <TableCell>Mô tả</TableCell>
                            <TableCell>Giá</TableCell>
                            <TableCell align="center">Thao tác</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map((product, index) => (
                            <TableRow key={product.id}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>
                                    <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "#1976d2" }}>{product.title}</Link>
                                </TableCell>
                                <TableCell>{product.description}</TableCell>
                                <TableCell>
                                    {Number(product.price).toLocaleString("vi-VN")} đ
                                </TableCell>
                                <TableCell align="center">
                                    <IconButton
                                        color="error"
                                        onClick={() => {
                                            setSelectedProductId(product.id);
                                            setOpen(true);
                                        }}
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                    <IconButton
                                        color="primary"
                                        onClick={() => navigate(`/edit-product/${product.id}`)}
                                    >
                                        <EditIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>
                    Bạn có chắc chắn muốn xóa sản phẩm này không?
                </DialogTitle>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} variant="outlined">
                        Hủy
                    </Button>
                    <Button onClick={handleDelete} variant="contained" color="error">
                        Xóa
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>
    );
}
