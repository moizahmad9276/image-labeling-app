import React from 'react';
import { Box, Paper, Typography, Chip, Grid, LinearProgress } from '@mui/material';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchUploads } from '../api';
import ImageCard from './ImageCard';

const UploadList: React.FC = () => {
 


  const { data: uploads, isLoading } = useQuery({
    queryKey: ['uploads'],
    queryFn: fetchUploads,
    refetchInterval: 2000
  });

  if (isLoading) return <LinearProgress />;

  return (
    <Box>
      {uploads && uploads.map(upload => (
        <Paper key={upload.id} sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle1">
            Upload {upload.id.slice(0, 8)} - {new Date(upload.createdAt).toLocaleString()}
            <Chip label={upload.status} size="small" sx={{ ml: 2 }} />
          </Typography>
          <Grid container>
            {upload.images.map(img => (
              <Grid item key={img.id}>
                <ImageCard image={img} />
              </Grid>
            ))}
          </Grid>
        </Paper>
      ))}
    </Box>
  );
};

export default UploadList;