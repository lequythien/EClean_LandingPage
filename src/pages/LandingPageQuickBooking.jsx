import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  CircularProgress,
  Container,
  Backdrop,
} from '@mui/material';
import { message } from 'antd';
import request from '../utils/api/request';
import { create_quick_booking_from_web } from '../utils/api/apiList';

const LandingPageQuickBooking = () => {
  const [form, setForm] = useState({
    name: '',
    phoneNumber: '',
    address: '',
  });

  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phoneNumber.trim() || !form.address.trim()) {
      messageApi.error('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    setLoading(true);

    try {
      const res = await request.post(create_quick_booking_from_web, {
        name: form.name.trim(),
        phoneNumber: form.phoneNumber.trim(),
        address: form.address.trim(),
      });

      if (res.data.success) {
        messageApi.success('Đặt lịch thành công! Chúng tôi sẽ liên hệ sớm nhất có thể.');
        setForm({ name: '', phoneNumber: '', address: '' });
      } else {
        messageApi.error(res.data.message || 'Đặt lịch thất bại, vui lòng thử lại!');
      }
    } catch (err) {
      console.error('Quick booking error:', err);
      const errorMsg =
        err.response?.data?.message ||
        'Không thể kết nối máy chủ. Vui lòng thử lại sau!';
      messageApi.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="100vh" bgcolor="#1976d2" sx={{ overflowX: 'hidden' }}>
      {contextHolder}
      <Box
        height={{ xs: '280px', sm: '350px', md: '400px' }}
        sx={{
          background: 'linear-gradient(135deg, #6fb1fc, #4364f7)',
        }}
        display="flex"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        px={{ xs: 2, sm: 3 }}
      >
        <Box>
          <Typography
            variant="h1"
            fontSize={{ xs: '2.2rem', sm: '3rem', md: '4rem' }}
            fontWeight="bold"
            lineHeight={1.2}
            color="white"
          >
            Dịch Vụ Vệ Sinh eClean
          </Typography>
          <Typography
            variant="h5"
            fontSize={{ xs: '1rem', sm: '1.25rem', md: '1.5rem' }}
            mt={2}
            maxWidth="800px"
            mx="auto"
            color="white"
            fontWeight={500}
            sx={{ textShadow: '0 1px 8px rgba(0,0,0,0.2)' }}
          >
            Nhanh chóng – Chuyên nghiệp – Uy tín. Đặt lịch vệ sinh chỉ trong vài giây!
          </Typography>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ mt: { xs: -6, sm: -8, md: -10 }, mb: { xs: 8, md: 12 } }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }}
          gap={{ xs: 0, md: 0 }}
          bgcolor="#42a5f5"
          boxShadow={6}
          borderRadius="16px"
          overflow="hidden"
        >
          <Box
            bgcolor="#1976d2"
            p={{ xs: 4, sm: 5, md: 6 }}
            display="flex"
            flexDirection="column"
            justifyContent="center"
            color="white"
            order={{ xs: 1, md: 1 }}
            borderRadius={{ xs: '16px 16px 0 0', md: '16px 0 0 16px' }}
          >
            <Typography
              variant="h3"
              fontWeight="bold"
              mb={{ xs: 3, md: 4 }}
              fontSize={{ xs: '1.8rem', md: '2.125rem' }}
              textAlign={{ xs: 'center', md: 'left' }}
            >
              Tại sao nên chọn eClean?
            </Typography>

            <Box
              component="ul"
              sx={{
                listStyle: 'none',
                pl: 0,
                m: 0,
                '& li': {
                  mb: 2.5,
                  fontSize: { xs: '1rem', md: '1.15rem' },
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 2,
                },
              }}
            >
              {[
                'Đội ngũ nhân viên chuyên nghiệp, được đào tạo bài bản',
                'Sử dụng thiết bị hiện đại, hóa chất an toàn cho sức khỏe',
                'Phục vụ linh hoạt theo khung giờ bạn mong muốn',
                'Giá cả minh bạch – không phí ẩn',
                'Cam kết sạch sẽ – hài lòng 100%',
              ].map((item, idx) => (
                <Box component="li" key={idx}>
                  <Typography color="#4caf50" fontWeight="bold" fontSize={{ xs: '1.6rem', md: '1.8rem' }}>
                    ✔
                  </Typography>
                  <Typography sx={{ mt: 0.5 }}>{item}</Typography>
                </Box>
              ))}
            </Box>

            <Typography
              mt={{ xs: 4, md: 5 }}
              fontSize={{ xs: '1rem', md: '1.15rem' }}
              opacity={0.9}
              textAlign={{ xs: 'center', md: 'left' }}
            >
              eClean tự hào mang đến không gian sống sạch sẽ, tươi mới và thoải mái nhất cho bạn và gia đình.
            </Typography>
          </Box>

          <Box
            bgcolor="white"
            p={{ xs: 4, sm: 6, md: 8 }}
            display="flex"
            flexDirection="column"
            justifyContent="center"
            position="relative"
            order={{ xs: 2, md: 2 }} 
            borderRadius={{ xs: '0 0 16px 16px', md: '0 16px 16px 0' }}
          >
            <Typography
              variant="h4"
              fontWeight="700"
              mb={{ xs: 3, md: 5 }}
              color="#1e88e5"
              fontSize={{ xs: '1.8rem', sm: '2rem', md: '2.2rem' }}
              textAlign={{ xs: 'center', md: 'left' }}
            >
              Đặt Lịch Ngay
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 4 } }}
            >
              <TextField
                name="name"
                label="Họ và tên"
                value={form.name}
                onChange={handleChange}
                required
                fullWidth
                variant="outlined"
                slotProps={{ inputLabel: { style: { color: '#555' } } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: '#000',
                    '& fieldset': { borderColor: '#ddd' },
                    '&:hover fieldset': { borderColor: '#aaa' },
                    '&.Mui-focused fieldset': { borderColor: '#42a5f5' },
                    '& input': { color: '#000', caretColor: '#000' },
                  },
                }}
              />

              <TextField
                name="phoneNumber"
                label="Số điện thoại"
                value={form.phoneNumber}
                onChange={handleChange}
                required
                fullWidth
                type="tel"
                variant="outlined"
                slotProps={{ inputLabel: { style: { color: '#555' } } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: '#000',
                    '& fieldset': { borderColor: '#ddd' },
                    '&:hover fieldset': { borderColor: '#aaa' },
                    '&.Mui-focused fieldset': { borderColor: '#42a5f5' },
                    '& input': { color: '#000', caretColor: '#000' },
                  },
                }}
              />

              <TextField
                name="address"
                label="Địa chỉ cần vệ sinh"
                value={form.address}
                onChange={handleChange}
                required
                fullWidth
                multiline
                rows={{ xs: 3, md: 4 }}
                variant="outlined"
                slotProps={{ inputLabel: { style: { color: '#555' } } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: '#000',
                    '& fieldset': { borderColor: '#ddd' },
                    '&:hover fieldset': { borderColor: '#aaa' },
                    '&.Mui-focused fieldset': { borderColor: '#42a5f5' },
                  },
                  '& .MuiInputBase-multiline': { color: '#000', caretColor: '#000' },
                  '& textarea': { color: '#000', caretColor: '#000' },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  bgcolor: '#42a5f5',
                  '&:hover': { bgcolor: '#1e88e5' },
                  py: { xs: 1.8, md: 2.2 },
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 'bold',
                  borderRadius: '12px',
                  boxShadow: '0 8px 20px rgba(66,165,245,0.3)',
                  textTransform: 'none',
                  color: 'white',
                  mt: { xs: 1, md: 2 },
                }}
              >
                {loading ? (
                  <>
                    <CircularProgress size={28} color="inherit" sx={{ mr: 2 }} />
                    Đang gửi...
                  </>
                ) : (
                  'Đặt lịch ngay'
                )}
              </Button>
            </Box>

            {/* Loading overlay */}
            <Backdrop
              sx={{
                position: 'absolute',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                zIndex: 1,
                borderRadius: { xs: '0 0 16px 16px', md: '0 16px 16px 0' },
                color: '#1e88e5',
                display: 'flex',
                flexDirection: 'column',
              }}
              open={loading}
            >
              <CircularProgress color="primary" size={60} thickness={5} />
              <Typography variant="h6" fontWeight="bold" mt={3}>
                Đang gửi yêu cầu...
              </Typography>
            </Backdrop>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingPageQuickBooking;