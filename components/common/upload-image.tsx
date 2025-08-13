import Dropzone, { useDropzone } from "react-dropzone";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { Trash, Trash2, UploadIcon } from "lucide-react";

const UploadImage = ({ file, setFile}: any) => {
  const [paths, setPaths] = useState(file ? [file] : []);
  const [message,setMessage] = useState("");

  const typeValidator = (file:any) => {
    if (file.type.startsWith("video/")) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        return {
          code: "size-too-large",
          message: "Video file is larger than 10MB",
        };
      }
    } else if (file.type.startsWith("image/")) {
      if (file.size > 256 * 1024) {
        // 256KB limit
        return {
          code: "size-too-large",
          message: "Image file is larger than 250KB",
        };
      }
    }
    return null;
  };

  const onDrop = useCallback(
    (acceptedFiles: any,rejectedFiles:any) => {
      setMessage("")
      setPaths(acceptedFiles.map((file: any) => URL.createObjectURL(file)));
      setFile(acceptedFiles[0]);
      if(rejectedFiles){
      setMessage(rejectedFiles[0].errors[0].message)
      setPaths([]);
      }
       
    },
    [setPaths,setFile]

  );
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [],
      "image/png": [],
      "image/jpg": [],
    },
    validator: typeValidator,
  });

  return (
    <div className="relative w-full aspect-square border-gray-500 border-2 rounded-lg border-dotted h-full mx-auto">
      <div
        {...getRootProps()}
        className="flex items-center w-full h-full p-3 text-center text-muted-foreground justify-center"
      >
        <input {...getInputProps()} />
        {isDragActive? (
          <p>Drop the files here ...</p>
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full">
            <UploadIcon />
            <p>{"Drag 'n' drop image here, or click to select files"}</p>
            <p className="text-red-500">{message}</p>
          </div>
        )}
      </div>
      {paths.length>0 && (
        <div>
          <Trash2
            onClick={() => setPaths([])}
            className="absolute top-1 right-1 w-5 h-5 cursor-pointer z-[1000] text-rose-500"
          />
          <Image fill className="rounded-lg" alt="image" src={paths[0]} />
        </div>
      )}
    </div>
  );
};

export default UploadImage;


