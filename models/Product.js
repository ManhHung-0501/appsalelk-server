const mongoose = require('mongoose');

// 1. ĐỊNH NGHĨA KHUÔN MẪU (SCHEMA)
// Định nghĩa cấu trúc cho dữ liệu "Product"
const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true // Tên sản phẩm là bắt buộc
  },
  price: { 
    type: Number, 
    required: true // Giá là bắt buộc
  },
  description: String, // Mô tả không bắt buộc
  imageUrl: String,
  category: String, // Loại linh kiện (VD: RAM, CPU, GPU)
  stock: { 
    type: Number, 
    default: 0 // Số lượng tồn kho, mặc định là 0
  }
});

// 2. TẠO RA MODEL TỪ SCHEMA
// Mongoose sẽ tự động tạo một collection trong MongoDB tên là "products" (viết thường, số nhiều)
const Product = mongoose.model('Product', productSchema);

// 3. EXPORT MODEL
// Xuất khẩu Model này để các file khác trong dự án có thể sử dụng nó
module.exports = Product;