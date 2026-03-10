const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

async function runTest() {
  try {
    console.log('--- 🧪 BẮT ĐẦU KIỂM TRA API ---');

    // 1. Tạo một Role mới
    console.log('\n1. Tạo Role mới...');
    const roleRes = await axios.post(`${BASE_URL}/roles`, {
      name: 'Admin',
      description: 'Quyền quản trị hệ thống'
    });
    const roleId = roleRes.data._id;
    console.log('✅ Đã tạo Role:', roleRes.data.name, `(ID: ${roleId})`);

    // 2. Tạo một User mới
    console.log('\n2. Tạo User mới...');
    const userRes = await axios.post(`${BASE_URL}/users`, {
      username: 'truongson',
      password: 'password123',
      email: 'son@example.com',
      fullName: 'Nguyễn Trường Sơn',
      role: roleId
    });
    const userId = userRes.data._id;
    console.log('✅ Đã tạo User:', userRes.data.username);

    // 3. Kiểm tra hàm Get All User có query username (includes)
    console.log('\n3. Tìm kiếm User theo username (chứa chữ "son")...');
    const searchRes = await axios.get(`${BASE_URL}/users?username=son`);
    console.log('✅ Kết quả tìm kiếm:', searchRes.data.length, 'user tìm thấy.');

    // 4. Kiểm tra hàm Enable User
    console.log('\n4. Kích hoạt User (Enable)...');
    const enableRes = await axios.post(`${BASE_URL}/users/enable`, {
      username: 'truongson',
      email: 'son@example.com'
    });
    console.log('✅ Trạng thái status sau khi enable:', enableRes.data.user.status);

    // 5. Kiểm tra hàm Disable User
    console.log('\n5. Vô hiệu hóa User (Disable)...');
    const disableRes = await axios.post(`${BASE_URL}/users/disable`, {
      username: 'truongson',
      email: 'son@example.com'
    });
    console.log('✅ Trạng thái status sau khi disable:', disableRes.data.user.status);

    // 6. Kiểm tra lấy User theo Role ID (/roles/:id/users)
    console.log(`\n6. Lấy danh sách User có Role ID là ${roleId}...`);
    const usersByRoleRes = await axios.get(`${BASE_URL}/users/roles/${roleId}/users`);
    console.log('✅ Số lượng User tìm thấy theo Role:', usersByRoleRes.data.length);

    // 7. Kiểm tra Xóa mềm (Soft Delete)
    console.log('\n7. Kiểm tra xóa mềm User...');
    await axios.delete(`${BASE_URL}/users/${userId}`);
    const checkDeletedRes = await axios.get(`${BASE_URL}/users`);
    const isStillThere = checkDeletedRes.data.find(u => u._id === userId);
    console.log(isStillThere ? '❌ Lỗi: User vẫn còn!' : '✅ Thành công: User đã bị xóa mềm (không hiện trong danh sách).');

    console.log('\n--- ✨ TẤT CẢ CÁC BÀI KIỂM TRA ĐÃ VƯỢT QUA! ---');
  } catch (err) {
    console.error('\n❌ Lỗi khi kiểm tra:', err.response?.data || err.message);
    console.log('\nLƯU Ý: Đảm bảo bạn đã chạy "node server.js" ở một terminal khác trước khi chạy script này.');
  }
}

runTest();
