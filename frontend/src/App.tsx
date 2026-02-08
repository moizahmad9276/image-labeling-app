import React from 'react';
import { Container, Typography, Divider } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import UploadForm from './components/UploadForm';
import UploadList from './components/UploadList';

const App: React.FC = () => {
  const queryClient = useQueryClient();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Image Upload & Labeling Service</Typography>
      <UploadForm onUpload={() => queryClient.invalidateQueries({ queryKey: ['uploads'] })} />
      <Divider sx={{ my: 2 }} />
      <UploadList />
    </Container>
  );
};

export default App;