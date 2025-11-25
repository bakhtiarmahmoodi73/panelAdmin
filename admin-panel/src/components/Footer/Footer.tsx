// src/components/Layout/Footer/Footer.tsx
import { Box, Container, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ py: 2, bgcolor: 'background.paper', mt: 'auto' }}>
      <Container>
        <Typography variant="body2" color="text.secondary" align="center">
          © 2024 پنل ادمین - تمام حقوق محفوظ است
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;