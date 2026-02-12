import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X } from 'lucide-react';
import toast from 'react-hot-toast';

function FileUpload({ onFileContent, currentFileName, onClear }) {
  const onDrop = useCallback(
    async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;

      // Check file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      const formData = new FormData();
      formData.append('resume', file);

      try {
        const response = await fetch('/api/upload-resume', {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();

        if (data.success) {
          onFileContent(data.text, data.filename);
          toast.success('Resume uploaded successfully!');
        } else {
          throw new Error(data.error || 'Upload failed');
        }
      } catch (error) {
        console.error('Upload error:', error);
        toast.error(error.message || 'Failed to upload resume');
      }
    },
    [onFileContent]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
  });

  return (
    <div>
      {currentFileName ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <File className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-800">
                {currentFileName}
              </p>
              <p className="text-xs text-green-600">File uploaded successfully</p>
            </div>
          </div>
          <button
            onClick={onClear}
            className="text-red-500 hover:text-red-700 transition-colors"
            aria-label="Remove file"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`dropzone ${isDragActive ? 'active' : ''}`}
        >
          <input {...getInputProps()} />
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          {isDragActive ? (
            <p className="text-indigo-600 font-semibold">Drop your resume here...</p>
          ) : (
            <>
              <p className="text-gray-700 font-semibold mb-2">
                Drag & drop your resume here
              </p>
              <p className="text-gray-500 text-sm mb-4">or click to browse</p>
              <p className="text-xs text-gray-400">
                Supports PDF, DOCX, and TXT files (Max 5MB)
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default FileUpload;
