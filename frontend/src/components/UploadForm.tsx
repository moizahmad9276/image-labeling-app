import React, { useState } from 'react';
import { Paper, Box, Typography, List, ListItem, ListItemText, Button } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { uploadImages } from '../api';

interface Props {
  onUpload: () => void;
}

const UploadForm: React.FC<Props> = ({ onUpload }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    multiple: true,
    onDrop: acceptedFiles => setFiles(acceptedFiles)
  });

  const handleUpload = async () => {
    setUploading(true);
    await uploadImages(files);
    setUploading(false);
    setFiles([]);
    onUpload();
  };

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box {...getRootProps()} sx={{ border: '2px dashed #aaa', p: 2, mb: 2, cursor: 'pointer' }}>
        <input {...getInputProps()} />
        <Typography>Drag & drop images here, or click to select</Typography>
      </Box>
      <List>
        {files.map(file => (
          <ListItem key={file.name}>
            <ListItemText primary={file.name} secondary={`${(file.size / 1024).toFixed(1)} KB`} />
          </ListItem>
        ))}
      </List>
      <Button variant="contained" disabled={files.length === 0 || uploading} onClick={handleUpload}>
        {uploading ? 'Uploading...' : 'Upload'}
      </Button>
    </Paper>
  );
};

export default UploadForm;