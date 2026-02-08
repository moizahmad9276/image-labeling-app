import React from 'react';
import { Card, CardMedia, CardContent, Typography, Chip, Box } from '@mui/material';
import { ImageInfo } from '../types';
import { getImageUrl } from '../api';

const ImageCard: React.FC<{ image: ImageInfo }> = ({ image }) => (
  <Card sx={{ maxWidth: 250, m: 1 }}>
    <CardMedia
      component="img"
      height="240"
      image={getImageUrl(image.path)}
      alt={image.name}
    />
    <CardContent>
      <Typography variant="subtitle2">{image.name}</Typography>
      <Typography variant="body2" color="text.secondary">
        {image.width}x{image.height}px, {(image.size / 1024).toFixed(1)} KB
      </Typography>
      <Chip label={image.status} color={
        image.status === 'done' ? 'success' :
        image.status === 'processing' ? 'info' :
        image.status === 'error' ? 'error' : 'default'
      } size="small" sx={{ mt: 1 }} />
      {image.labels && (
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption">Objects: {image.labels.objects.join(', ')}</Typography><br />
          <Typography variant="caption">Scene: {image.labels.scene}</Typography>
        </Box>
      )}
      {image.error && (
        <Typography color="error" variant="caption">{image.error}</Typography>
      )}
    </CardContent>
  </Card>
);

export default ImageCard;