import React, { useState } from "react";
import { FaFileWord } from "react-icons/fa6";
import axios from "axios";

function Home() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [convert, setConvert] = useState("");
    const [downloadError, setDownloadError] = useState("");
    const [isConverting, setIsConverting] = useState(false); // New state for button disabling

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!selectedFile) {
            setConvert("Please select a file");
            return;
        }

        setIsConverting(true);
        setConvert("");
        setDownloadError("");

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            setTimeout(async () => {
                try {
                    const response = await axios.post(
                        "http://localhost:3000/convertFile",
                        formData,
                        { responseType: "blob" }
                    );

                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement("a");
                    link.href = url;
                    link.setAttribute(
                        "download",
                        selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf"
                    );

                    document.body.appendChild(link);
                    link.click();
                    link.parentNode.removeChild(link);

                    setConvert("File Converted Successfully");
                    setSelectedFile(null);
                } catch (error) {
                    console.error(error);
                    if (error.response && error.response.status === 400) {
                        setDownloadError("Error occurred: " + error.response.data.message);
                    } else {
                        setDownloadError("Error converting the file. Please try again.");
                    }
                } finally {
                    setIsConverting(false);
                }
            }, 2000);
        } catch (error) {
            console.log("Error during submission: ", error);
            setConvert("An error occurred during file conversion.");
            setIsConverting(false);
        }
    };

    return (
        <>
            <div className="bg-gray-600 min-h-screen flex items-center justify-center text-white pt-20 pb-10">
                <div className="max-w-screen-2xl mx-auto container px-6 py-3 md:px-40">
                    <div className="flex items-center justify-center min-h-full">
                        <div className="bg-gray-900 border-2 border-dashed px-4 py-2 md:px-8 md:py-6 border-indigo-400 rounded-lg shadow-lg w-full max-w-lg">
                            <h1 className="text-3xl font-bold text-center mb-4 text-white">
                                Convert Word to PDF Online
                            </h1>
                            <p className="text-sm text-center mb-5 text-gray-400">
                                Easily convert Word documents to PDF format online, without having
                                to install any software.
                            </p>

                            <div className="flex flex-col items-center space-y-4">
                                <input
                                    type="file"
                                    accept=".doc,.docx"
                                    onChange={handleFileChange}
                                    className="hidden"
                                    id="FileInput"
                                />
                                <label
                                    htmlFor="FileInput"
                                    className="w-full flex items-center justify-center px-4 py-6 bg-gray-700 text-gray-300 rounded-lg shadow-lg cursor-pointer border-blue-300 hover:bg-blue-600 duration-300 hover:text-white"
                                >
                                    <FaFileWord className="text-3xl mr-3" />
                                    <span className="text-2xl mr-2 ">
                                        {selectedFile ? selectedFile.name : "Choose File"}
                                    </span>
                                </label>
                                <button
                                    onClick={handleSubmit}
                                    disabled={!selectedFile || isConverting}
                                    className="text-white bg-blue-500 hover:bg-blue-700 disabled:bg-gray-400 disabled:pointer-events-none duration-300 font-bold px-4 py-2 rounded-lg"
                                >
                                    {isConverting ? "Converting..." : "Convert File"}
                                </button>
                                {convert && (
                                    <div className="text-green-500 text-center">{convert}</div>
                                )}
                                {downloadError && (
                                    <div className="text-red-500 text-center">{downloadError}</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;
