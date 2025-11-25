// src/components/Layout.tsx
import { ReactNode } from 'react';
import {  Box, Container } from '@mui/material';
import Header from './Header/Header';
import Footer from './Footer/Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <Box>
   <Header />

     
      <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
        {children}
      </Container>

      
     <Footer />
     </Box>
  );
};

export default Layout;