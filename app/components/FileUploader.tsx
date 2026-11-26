import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { formatSize } from "~/lib/utils";

interface FileUploaderProps {
    onFileSelect?:(file: File | null) => void
}

const maxFileSize = 20 * 1024 * 1024;

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0] || null;

        onFileSelect?.(file);

    }, [onFileSelect])

    const {getRootProps, getInputProps, isDragActive, acceptedFiles} = useDropzone({
        onDrop,
        multiple: false,
        accept: { 'application/pdf' : ['.pdf'] },
        maxSize: maxFileSize
    });

    const file = acceptedFiles[0] || null;

    return (
        <div className="w-full gradient-border">
            <div {...getRootProps()}>
                <input {...getInputProps()} />

                <div className="space-y-4 cursor-pointer">
                    {file ? (
                        <div className="uploader-selected-file" onClick={(event) => event.stopPropagation()}>
                            <div className="flex items-center gap-3">
                                <img src="/images/pdf.png" alt="pdf" className="size-10" />
                                <div className="text-left">
                                    <p className="text-sm font-medium text-mist truncate max-w-xs">{file.name}</p>
                                    <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
                                </div>
                            </div>
                            <button className="p-2 cursor-pointer" onClick={(e) => {
                                onFileSelect?.(null)
                            }}>
                                <img src="/icons/cross.svg" alt="remove" className="w-4 h-4 hover:bg-accent" />
                            </button>
                        </div>
                        
                    ) : (
                        <>
                        <div className="mx-auto w-16 h-16 flex items-center justify-center">
                            <img src="icons/info.svg" alt="upload" className="size-13" />
                        </div>
                        <div>
                            <p className="text-lg text-gray-500">
                                <span className="font-semibold">Click to upload or drag and drop</span>
                            </p>
                            <p className="text-m text-gray-500">PDF (max {formatSize(maxFileSize)})</p>
                        </div>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
}

export default FileUploader