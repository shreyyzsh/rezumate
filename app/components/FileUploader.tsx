import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

const FileUploader = () => {
    const [file, setFile] = useState();
    const onDrop = useCallback((acceptedFiles: File[]) => {
        //do smth
    }, [])

    const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop});

    return (
        <div className="w-full gradient-border">
            <div {...getRootProps()}>
                <input {...getInputProps()} />

                <div className="space-y-4 cursor-pointer">
                    <div className="mx-auto w-16 h-16 flex items-center justify-center">
                        <h1>📂</h1>
                    </div>

                    {file ? (
                        <div>

                        </div>
                    ) : (
                        <div>
                            <p className="text-lg text-gray-500">
                                <span className="font-semibold">Click to upload or drag and drop</span>
                            </p>
                            <p className="text-m text-gray-500">PDF (max 20 MB)</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default FileUploader