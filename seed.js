const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Role = require('./models/Role');
const User = require('./models/User');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

async function seedData() {
  try {
    console.log('--- 🚀 ĐANG KẾT NỐI MONGODB ĐỂ TẠO DỮ LIỆU ---');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Kết nối thành công!');

    // 1. Xóa dữ liệu cũ (để làm mới hoàn toàn) - Optional
    // await Role.deleteMany({});
    // await User.deleteMany({});

    // 2. Tạo Role mẫu
    console.log('1. Đang tạo Role...');
    const adminRole = await Role.findOneAndUpdate(
      { name: 'Admin' },
      { description: 'Quản trị viên hệ thống mẫu' },
      { upsert: true, new: true }
    );
    console.log('✅ Đã tạo Role:', adminRole.name);

    // 3. Tạo User mẫu
    console.log('2. Đang tạo User...');
    const sampleUser = await User.findOneAndUpdate(
      { username: 'truongson_test' },
      { 
        password: 'password123',
        email: 'truongson@example.com',
        fullName: 'Nguyễn Trường Sơn (Mẫu)',
        role: adminRole._id,
        status: true
      },
      { upsert: true, new: true }
    );
    console.log('✅ Đã tạo User:', sampleUser.username);

    console.log('\n--- ✨ HOÀN TẤT! DỮ LIỆU ĐÃ CÓ TRÊN MONGO ATLAS ---');
    process.exit(0);
  } catch (err) {
    console.error('❌ Lỗi khi tạo dữ liệu:', err.message);
    process.exit(1);
  }
}

seedData();
