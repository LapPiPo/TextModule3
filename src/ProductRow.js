import React, { useState } from "react";
import {
    IconButton,
    Dialog,
    DialogTitle,
    DialogActions,
    Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";

export default function ProductRow({ product, onDeleted }) {
    const [open, setOpen] = useState(false);

    const handleDelete = () => {
        axios
            .delete(`http://localhost:3000/products/${product.id}`)
            .then(() => {
                onDeleted(product.id); // gọi callback để cập nhật danh sách
                setOpen(false);
            })
            .catch((err) => {
                console.error("Lỗi khi xóa sản phẩm:", err);
                alert("Có lỗi xảy ra khi xóa sản phẩm.");
                setOpen(false);
            });
    };

    return (
        <>
            <IconButton color="error" onClick={() => setOpen(true)}>
                <DeleteIcon />
            </IconButton>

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
        </>
    );
}