require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');

const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Kết nối tới MongoDB thành công!');
  })
  .catch((err) => {
    console.error('❌ Lỗi kết nối MongoDB:', err);
  });

// --- API ROUTES ---

app.get('/', (req, res) => {
  res.send('Chào mừng đến với server AppSaleLK!');
});

// CREATE - TẠO SẢN PHẨM MỚI
app.post('/api/products', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Không thể tạo sản phẩm', error });
  }
});

// READ - LẤY TẤT CẢ SẢN PHẨM
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});
// --- CODE MỚI BẮT ĐẦU TỪ ĐÂY ---
// UPDATE - CẬP NHẬT MỘT SẢN PHẨM DỰA VÀO ID
app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params; // Lấy id từ URL
    const updatedData = req.body; // Lấy dữ liệu mới từ body

    // Tìm và cập nhật sản phẩm, { new: true } để trả về sản phẩm sau khi đã cập nhật
    const updatedProduct = await Product.findByIdAndUpdate(id, updatedData, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Lỗi khi cập nhật sản phẩm', error });
  }
});

// DELETE - XÓA MỘT SẢN PHẨM DỰA VÀO ID
app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params; // Lấy id từ URL

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
    res.json({ message: 'Sản phẩm đã được xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});
// --- KẾT THÚC CODE MỚI ---

app.listen(port, () => {
  console.log(`🚀 Server Express đang chạy tại http://localhost:${port}`);
});