import React, { useState } from 'react'
// import moreHorizontal from '../../images/dataroom/table/more-horizontal.svg';
// import profileCircle from '../../images/dataroom/table/profile-circle.svg';
// import pdfIcon from '../../images/dataroom/table/pdf-icon.svg';
// import docIcon from '../../images/dataroom/table/doc-icon.svg';
// import pptIcon from '../../images/dataroom/table/ppt-icon.svg';
// import txtIcon from '../../images/dataroom/table/txt-icon.svg';
// import svgIcon from '../../images/dataroom/table/svg-icon.svg';
// import pngIcon from '../../images/dataroom/table/png-icon.svg';
// import imgIcon from '../../images/dataroom/table/img-icon.svg';
// import checkedIcon from '../../images/dataroom/table/checked-icon.svg';
import { name } from 'file-loader';
import FileActions from '../Dropdowns/FileActions';
import EditFileNameModal from '../Modals/EditFileNameModal';
import DeleteFileModal from '../Modals/DeleteFileModal';

const TableProvider = ({ columnNames, tableData, viewItemDetailsFn, refreshFiles, setFileToView }) => {
    const [selectedFileIndex, setSelectedFileIndex] = useState(null)
    const [showEditFileModal, setShowEditFileModal] = useState(false);
    const [showDeleteFileModal, setShowDeleteFileModal] = useState(false);
    const [fileToEdit, setFileToEdit] = useState(null);
    const [fileToDelete, setFileToDelete] = useState(null);

    const fileIconFn = (fileType)=>{
        switch (fileType) {
            case 'pdf': return pdfIcon;
            case 'docx': return docIcon;
            case 'svg': return svgIcon;
            case 'png': return pngIcon;
            case 'ppt': return pptIcon;
            case 'img': return imgIcon;
            case 'txt': return txtIcon;
            default: return pdfIcon;
        }
    }

    const handleDownload = (url, name) => {
        const baseUrl = url.split('?')[0];
    
        const anchor = document.createElement('a');
        anchor.href = baseUrl;
        anchor.target = '_blank';
        anchor.download = name;
    
        // Append the anchor to the document, trigger a click, and remove it
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
    };


    function calculateFileSize(bytes) {
        let fileSize;
        let unit;
    
        if (bytes >= 1024 * 1024 * 1024) {
            fileSize = (bytes / (1024 * 1024 * 1024)).toFixed(2);
            unit = 'GB';
        } else if (bytes >= 1024 * 1024) {
            fileSize = (bytes / (1024 * 1024)).toFixed(2);
            unit = 'MB';
        } else {
            fileSize = (bytes / 1024).toFixed(2);
            unit = 'KB';
        }
    
        return `${fileSize} ${unit}`;
    }
    return (
        <div>
            <div>
                <div className="overflow-x-auto mt-4">
                    <table className="min-w-full bg-white">
                        <thead>
                            <tr className='border-t border-primary'>
                                {
                                    columnNames && columnNames.map((column, index) => {
                                        return <th key={index} className={`px-6 py-4 text-${column.indexCol ? "left" : "center"} text-sm font-medium text-textcolor `}>
                                            {column.name}
                                        </th>
                                    })
                                }
                            </tr>
                        </thead>
                        <tbody>
                            {tableData && tableData.map((file, index) => (
                                <tr className="border-t border-primary" key={index}>
                                    <td className="px-6 py-4 text-sm text-gray-700">
                                        <div className="flex items-center gap-3">
                                            {/* <img src={checkedIcon} alt="img" /> */}
                                            <div className='bg-[#FFF1F1] rounded-full cursor-pointer'
                                                onClick={() => handleDownload(file.url, file.name)}
                                            >
                                                <img src={fileIconFn(file.type)} className='w-5 h-5 m-2' alt="img" />

                                            </div>
                                            <div>
                                                <div className="relative group">
                                                    <p className="font-medium">{file.name.length >= 26 ? file.name.substring(0, 26) + "..." : file.name}</p>
                                                    {
                                                        file.name.length >= 26 &&
                                                        <div className="absolute bg-white mb-1 whitespace-nowrap bottom-full hidden group-hover:block text-sm  border border-bordergray shadow px-4 py-2 rounded-lg">
                                                            {file.name}
                                                        </div>
                                                    }
                                                </div>
                                                <p className="text-xs text-gray-500">{file.type}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700 font-medium ">
                                        <div className='flex justify-center'>
                                            {
                                                file?.size 
                                                ? calculateFileSize(file.size)
                                                :""
                                            }
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700 ">
                                        <div className='flex justify-center'>
                                            <img src={profileCircle} alt="img" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700 ">
                                        <div className='flex justify-center'>
                                            {/* <img onClick={() => toggleFileDetailsPanel()} className='cursor-pointer' src={moreHorizontal} alt="img" /> */}
                                            <img
                                                // onClick={() => viewItemDetailsFn()}
                                                onClick={() => {
                                                    setSelectedFileIndex(selectedFileIndex === index ? null : index)
                                                }}
                                                className='cursor-pointer' src={moreHorizontal} alt="img" />

                                        </div>
                                        {selectedFileIndex === index &&
                                            <div className="absolute">
                                                <div className="relative mx-2 right-24 bottom-13 ">
                                                    <FileActions
                                                        file={file}
                                                        setFileToEdit={setFileToEdit}
                                                        setFileToDelete={setFileToDelete}
                                                        setFileToView={setFileToView}
                                                        setShowEditFileModal={setShowEditFileModal}
                                                        setShowDeleteFileModal={setShowDeleteFileModal}
                                                        viewItemDetailsFn={viewItemDetailsFn}
                                                        selectedFileIndex={selectedFileIndex}
                                                        setSelectedFileIndex={setSelectedFileIndex}
                                                    />
                                                </div>
                                            </div>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {
                showEditFileModal &&
                <EditFileNameModal file={fileToEdit} isOpen={showEditFileModal} closeModal={setShowEditFileModal} refreshFiles={refreshFiles} />
            }
            {
                showDeleteFileModal &&
                <DeleteFileModal file={fileToDelete} isOpen={showDeleteFileModal} closeModal={setShowDeleteFileModal} refreshFiles={refreshFiles} />
            }
        </div >
    )
}

export default TableProvider