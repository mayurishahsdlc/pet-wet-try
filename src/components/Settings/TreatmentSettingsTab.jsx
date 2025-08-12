
// // import { useState, useEffect } from "react"
// // import { FiPlus, FiEdit, FiTrash2, FiX } from "react-icons/fi"
// // import { apiGET, apiPOST } from "../../utils/apiHelper"
// // import { toast } from "react-toastify"
// // import ReactQuill from "react-quill"
// // import { getDefaultTreatmentContent } from "../../utils/getDefaultTreatmentContent"; // correct path

// // const TreatmentSettingsTab = () => {
// //     const [treatmentTexts, setTreatmentTexts] = useState({
// //         anamnesisTexts: {
// //             prophylaxis: [],
// //             feeding: [],
// //             symptoms: [],
// //             previousDisease: [],
// //             otherPets: [],
// //         },
// //         diagnosisTexts: {
// //             generalExamination: [],
// //             furtherExamination: [],
// //             diagnosis: [],
// //         },
// //         treatmentTexts: {
// //             medicationPlan: [],
// //             regularAppointments: [],
// //             surgery: [],
// //         },
// //     })

// //     // Modal states
// //     const [showTreatmentTextModal, setShowTreatmentTextModal] = useState(false)
// //     const [editingItem, setEditingItem] = useState(null)

// //     const [newTreatmentText, setNewTreatmentText] = useState({
// //         category: "",
// //         subcategory: "",
// //         content: "",
// //     })

// //     // Treatment Text Management Functions
// //     const handleTreatmentTextCreate = async () => {
// //         if (
// //             !newTreatmentText.category ||
// //             !newTreatmentText.subcategory ||
// //             !newTreatmentText.content
// //         ) {
// //             toast.error("Please fill in all required fields")
// //             return
// //         }

// //         try {
// //             const treatmentTextData = {
// //                 ...newTreatmentText,
// //                 id: editingItem?.id || Date.now(),
// //                 createdAt: editingItem?.createdAt || new Date().toISOString(),
// //             }

// //             if (editingItem) {
// //                 const updatedTexts = { ...treatmentTexts }
// //                 const categoryTexts = updatedTexts[newTreatmentText.category][newTreatmentText.subcategory]
// //                 const index = categoryTexts.findIndex((item) => item.id === editingItem.id)
// //                 if (index !== -1) {
// //                     categoryTexts[index] = treatmentTextData
// //                 }
// //                 setTreatmentTexts(updatedTexts)
// //                 toast.success("Treatment text updated successfully")
// //             } else {
// //                 const updatedTexts = { ...treatmentTexts }
// //                 if (!updatedTexts[newTreatmentText.category][newTreatmentText.subcategory]) {
// //                     updatedTexts[newTreatmentText.category][newTreatmentText.subcategory] = []
// //                 }
// //                 updatedTexts[newTreatmentText.category][newTreatmentText.subcategory].push(treatmentTextData)
// //                 setTreatmentTexts(updatedTexts)
// //                 toast.success("Treatment text created successfully")
// //             }

// //             await apiPOST("/admin/treatment-texts", treatmentTexts)
// //             setNewTreatmentText({ category: "", subcategory: "", content: "" })
// //             setShowTreatmentTextModal(false)
// //             setEditingItem(null)
// //         } catch (error) {
// //             console.error("Treatment text creation error:", error)
// //             toast.error("Failed to save treatment text")
// //         }
// //     }

// //     const stripHtmlTags = (html) => {
// //         const div = document.createElement('div');
// //         div.innerHTML = html;
// //         return div.textContent || div.innerText || '';
// //     };

// //     const editTreatmentText = (category, subcategory, item) => {
// //         setNewTreatmentText({ category, subcategory, content: item.content })
// //         setEditingItem(item)
// //         setShowTreatmentTextModal(true)
// //     }
// // useEffect(() => {
// //   // Only run once to populate initial content
// //   const defaultHtml = getDefaultTreatmentContent();
// //   const domParser = new DOMParser();
// //   const doc = domParser.parseFromString(defaultHtml, "text/html");

// //   const prophylaxisItems = [];
// //   const feedingItems = [];

// //   Array.from(doc.querySelectorAll("p")).forEach((p, index) => {
// //     const item = {
// //       id: Date.now() + index,
// //       content: p.innerHTML,
// //       createdAt: new Date().toISOString(),
// //     };
// //     // first 6 lines go to prophylaxis, rest to feeding
// //     if (index < 6) {
// //       prophylaxisItems.push(item);
// //     } else {
// //       feedingItems.push(item);
// //     }
// //   });

// //   setTreatmentTexts((prev) => ({
// //     ...prev,
// //     anamnesisTexts: {
// //       ...prev.anamnesisTexts,
// //       prophylaxis: prophylaxisItems,
// //       feeding: feedingItems,
// //     },
// //   }));
// // }, []);

// //     return (
// //         <>
// //             <div className="space-y-4 sm:space-y-8 px-2 sm:px-0">
// //                 <div className="bg-white rounded-xl p-3 sm:p-6 shadow-sm border">
// //                     <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Treatment Settings</h3>
// //                     <p className="text-gray-600 mb-4 sm:mb-8 text-sm sm:text-base">Manage predefined texts and options for treatment screens per clinic</p>

// //                     {/* Treatment Process Texts */}
// //                     <div className="mb-6 sm:mb-8">
// //                         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3 sm:gap-0">
// //                             <h4 className="text-base sm:text-lg font-medium">Treatment Process Texts</h4>
// //                         </div>

// //                         {/* Display treatment texts by category */}
// //                         {Object.entries(treatmentTexts).map(([mainCategory, subcategories]) => (
// //                             <div key={mainCategory} className="mb-4 sm:mb-6">
// //                                 <h5 className="text-sm sm:text-md font-medium mb-2 sm:mb-3 text-secondary2 capitalize">
// //                                     {mainCategory.replace("Texts", " Process Texts")}
// //                                 </h5>
// //                                 {Object.entries(subcategories).map(([subcategory, texts]) => (
// //                                     <div key={subcategory} className="mb-3 sm:mb-4 ml-2 sm:ml-4">
// //                                         <h6 className="text-xs sm:text-sm font-medium mb-2 capitalize text-gray-700">{subcategory}</h6>
// //                                         <div className="space-y-2">
// //                                             {texts.map((text) => (
// //                                                 <div
// //                                                     key={text.id}
// //                                                     className="border rounded-lg p-2 sm:p-3 hover:shadow-sm transition-shadow"
// //                                                 >
// //                                                     <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0">
// //                                                         <div className="flex-1 pr-0 sm:pr-4">
// //                                                             <div className="text-xs sm:text-sm text-gray-800 whitespace-pre-line font-mono break-words">
// //                                                                 {stripHtmlTags(text.content)}
// //                                                             </div>
// //                                                         </div>
// //                                                         <div className="flex space-x-2 flex-shrink-0">
// //                                                             <button
// //                                                                 onClick={() => editTreatmentText(mainCategory, subcategory, text)}
// //                                                                 className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
// //                                                             >
// //                                                                 <FiEdit className="w-4 h-4" />
// //                                                             </button>
// //                                                         </div>
// //                                                     </div>
// //                                                 </div>
// //                                             ))}
// //                                             {texts.length === 0 && (
// //                                                 <p className="text-gray-400 text-xs sm:text-sm italic">No texts added for {subcategory}</p>
// //                                             )}
// //                                         </div>
// //                                     </div>
// //                                 ))}
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Treatment Text Modal */}
// //             {showTreatmentTextModal && (
// //                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //                     <div className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-lg mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
// //                         <div className="flex justify-between items-center mb-4 sm:mb-6">
// //                             <h3 className="text-lg sm:text-xl font-semibold">Edit Treatment Text</h3>
// //                             <button
// //                                 onClick={() => {
// //                                     setShowTreatmentTextModal(false)
// //                                     setEditingItem(null)
// //                                 }}
// //                                 className="text-gray-400 hover:text-gray-600 transition-colors"
// //                             >
// //                                 <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
// //                             </button>
// //                         </div>

// //                         <div className="space-y-4">
// //                             <div>
// //                                 <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
// //                                 <ReactQuill
// //                                     theme="snow"
// //                                     value={newTreatmentText.content}
// //                                     onChange={(content) => setNewTreatmentText((prev) => ({ ...prev, content }))}
// //                                     placeholder="Enter treatment text content"
// //                                     style={{
// //                                         backgroundColor: 'var(--primary)',
// //                                         borderRadius: '12px',
// //                                         minHeight: '120px'
// //                                     }}
// //                                 />
// //                                 <p className="text-xs text-gray-500 mt-1">
// //                                     Use curly braces for placeholders: {"{medication_name}"}, {"{dosage}"}, {"{frequency}"}, etc.
// //                                 </p>
// //                             </div>
// //                         </div>

// //                         <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 mt-6">
// //                             <button
// //                                 onClick={() => {
// //                                     setShowTreatmentTextModal(false)
// //                                     setEditingItem(null)
// //                                 }}
// //                                 className="px-4 py-2 mt-2 sm:mt-0 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors order-2 sm:order-1"
// //                             >
// //                                 Cancel
// //                             </button>
// //                             <button
// //                                 onClick={handleTreatmentTextCreate}
// //                                 disabled={
// //                                     !newTreatmentText.category ||
// //                                     !newTreatmentText.subcategory ||
// //                                     !newTreatmentText.content
// //                                 }
// //                                 className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors order-1 sm:order-2"
// //                             >
// //                                 Update Text
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}

// //         </>
// //     )
// // }

// // export default TreatmentSettingsTab

// import { useState, useEffect } from "react"
// import { FiEdit, FiX } from "react-icons/fi"
// import { apiPOST } from "../../utils/apiHelper"
// import { toast } from "react-toastify"
// import ReactQuill from "react-quill"
// import { getDefaultTreatmentContent } from "../../utils/getDefaultTreatmentContent"

// const TreatmentSettingsTab = () => {
//     const [treatmentTexts, setTreatmentTexts] = useState({
//         anamnesisTexts: {
//             prophylaxis: [],
//             feeding: [],
//             symptoms: [],
//             previousDisease: [],
//             otherPets: [],
//         },
//         diagnosisTexts: {
//             generalExamination: [],
//             furtherExamination: [],
//             diagnosis: [],
//         },
//         treatmentTexts: {
//             medicationPlan: [],
//             regularAppointments: [],
//             surgery: [],
//         },
//     })

//     const [showTreatmentTextModal, setShowTreatmentTextModal] = useState(false)
//     const [editingItem, setEditingItem] = useState(null)
//     const [newContent, setNewContent] = useState("")

//     // ✅ Strip HTML tags for display
//     const stripHtmlTags = (html) => {
//         const div = document.createElement("div")
//         div.innerHTML = html
//         return div.textContent || div.innerText || ""
//     }

//     // ✅ On initial render, load default treatment content
//     useEffect(() => {
//         const defaultHtml = getDefaultTreatmentContent()
//         const doc = new DOMParser().parseFromString(defaultHtml, "text/html")

//         const prophylaxisItems = []
//         const feedingItems = []

//         Array.from(doc.querySelectorAll("p")).forEach((p, index) => {
//             const item = {
//                 id: Date.now() + index,
//                 content: p.innerHTML,
//                 createdAt: new Date().toISOString(),
//             }
//             if (index < 6) {
//                 prophylaxisItems.push(item)
//             } else {
//                 feedingItems.push(item)
//             }
//         })

//         setTreatmentTexts((prev) => ({
//             ...prev,
//             anamnesisTexts: {
//                 ...prev.anamnesisTexts,
//                 prophylaxis: prophylaxisItems,
//                 feeding: feedingItems,
//             },
//         }))
//     }, [])

//     // ✅ Edit existing treatment text
//     const editTreatmentText = (category, subcategory, item) => {
//         setEditingItem({ category, subcategory, id: item.id })
//         setNewContent(item.content)
//         setShowTreatmentTextModal(true)
//     }

//     // ✅ Save updated treatment text
//     const handleSaveTreatmentText = async () => {
//         if (!newContent.trim()) {
//             toast.error("Content cannot be empty.")
//             return
//         }

//         try {
//             const updatedTexts = { ...treatmentTexts }
//             const { category, subcategory, id } = editingItem
//             const items = updatedTexts[category][subcategory]
//             const index = items.findIndex((item) => item.id === id)
//             if (index !== -1) {
//                 items[index] = {
//                     ...items[index],
//                     content: newContent,
//                 }
//             }

//             setTreatmentTexts(updatedTexts)
//             await apiPOST("/admin/treatment-texts", updatedTexts)
//             toast.success("Treatment text updated successfully")
//             setShowTreatmentTextModal(false)
//             setEditingItem(null)
//             setNewContent("")
//         } catch (error) {
//             console.error("Error saving treatment text:", error)
//             toast.error("Failed to update treatment text")
//         }
//     }

//     return (
//         <>
//             <div className="space-y-4 sm:space-y-8 px-2 sm:px-0">
//                 <div className="bg-white rounded-xl p-3 sm:p-6 shadow-sm border">
//                     <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Treatment Settings</h3>
//                     <p className="text-gray-600 mb-4 sm:mb-8 text-sm sm:text-base">
//                         Manage predefined texts and options for treatment screens per clinic
//                     </p>

//                     {Object.entries(treatmentTexts).map(([mainCategory, subcategories]) => (
//                         <div key={mainCategory} className="mb-4 sm:mb-6">
//                             <h5 className="text-sm sm:text-md font-medium mb-2 text-secondary2 capitalize">
//                                 {mainCategory.replace("Texts", " Process Texts")}
//                             </h5>

//                             {Object.entries(subcategories).map(([subcategory, texts]) => (
//                                 <div key={subcategory} className="mb-4 ml-2 sm:ml-4">
//                                     <h6 className="text-xs sm:text-sm font-medium mb-2 capitalize text-gray-700">
//                                         {subcategory}
//                                     </h6>

//                                     <div className="space-y-2">
//                                         {texts.map((text) => (
//                                             <div key={text.id} className="border rounded-lg p-2 sm:p-3 hover:shadow-sm">
//                                                 <div className="flex justify-between items-start">
//                                                     <div className="text-xs sm:text-sm text-gray-800 whitespace-pre-line font-mono break-words pr-4">
//                                                         {stripHtmlTags(text.content)}
//                                                     </div>
//                                                     <button
//                                                         onClick={() => editTreatmentText(mainCategory, subcategory, text)}
//                                                         className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
//                                                     >
//                                                         <FiEdit className="w-4 h-4" />
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                         ))}

//                                         {texts.length === 0 && (
//                                             <p className="text-gray-400 text-xs italic">No texts added for {subcategory}</p>
//                                         )}
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* ✅ Modal */}
//             {showTreatmentTextModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//                     <div className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-lg mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-lg sm:text-xl font-semibold">Edit Treatment Text</h3>
//                             <button
//                                 onClick={() => {
//                                     setShowTreatmentTextModal(false)
//                                     setEditingItem(null)
//                                     setNewContent("")
//                                 }}
//                                 className="text-gray-400 hover:text-gray-600"
//                             >
//                                 <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
//                             </button>
//                         </div>

//                         <ReactQuill
//                             theme="snow"
//                             value={newContent}
//                             onChange={setNewContent}
//                             placeholder="Edit treatment text"
//                             style={{
//                                 backgroundColor: "var(--primary)",
//                                 borderRadius: "12px",
//                                 minHeight: "120px",
//                             }}
//                         />
//                         <p className="text-xs text-gray-500 mt-2">
//                             Use placeholders like {"{medication_name}"}, {"{dosage}"} etc.
//                         </p>

//                         <div className="flex justify-end mt-6 space-x-3">
//                             <button
//                                 onClick={() => {
//                                     setShowTreatmentTextModal(false)
//                                     setEditingItem(null)
//                                     setNewContent("")
//                                 }}
//                                 className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
//                             >
//                                 Cancel
//                             </button>
//                             <button
//                                 onClick={handleSaveTreatmentText}
//                                 className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50"
//                                 disabled={!newContent.trim()}
//                             >
//                                 Update Text
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     )
// }

// export default TreatmentSettingsTab


import { useState, useEffect } from "react"
import { FiEdit, FiX } from "react-icons/fi"
import { apiPOST } from "../../utils/apiHelper"
import { toast } from "react-toastify"
import ReactQuill from "react-quill"
import { getDefaultTreatmentContent } from "../../utils/getDefaultTreatmentContent"
import "react-quill/dist/quill.snow.css"

const TreatmentSettingsTab = () => {
  const [treatmentTexts, setTreatmentTexts] = useState({
    anamnesisTexts: {},
    diagnosisTexts: {},
    treatmentTexts: {},
  })

  const [showTreatmentTextModal, setShowTreatmentTextModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [newContent, setNewContent] = useState("")

  const stripHtmlTags = (html) => {
    const div = document.createElement("div")
    div.innerHTML = html
    return div.textContent || div.innerText || ""
  }

  useEffect(() => {
    const defaultContent = getDefaultTreatmentContent()

    // Wrap all lines in paragraph HTML and assign an id
    const formattedContent = {}

    Object.entries(defaultContent).forEach(([category, subcategories]) => {
      formattedContent[category] = {}

      Object.entries(subcategories).forEach(([subcategory, lines]) => {
        formattedContent[category][subcategory] = lines.map((line, index) => ({
          id: `${category}-${subcategory}-${index}`,
          content: `<p>${line}</p>`,
          createdAt: new Date().toISOString(),
        }))
      })
    })

    setTreatmentTexts(formattedContent)
  }, [])

  const editTreatmentText = (category, subcategory, item) => {
    setEditingItem({ category, subcategory, id: item.id })
    setNewContent(item.content)
    setShowTreatmentTextModal(true)
  }

  const handleSaveTreatmentText = async () => {
    if (!newContent.trim()) {
      toast.error("Content cannot be empty.")
      return
    }

    try {
      const updated = { ...treatmentTexts }
      const { category, subcategory, id } = editingItem
      const index = updated[category][subcategory].findIndex(item => item.id === id)

      if (index !== -1) {
        updated[category][subcategory][index].content = newContent
      }

      setTreatmentTexts(updated)
      await apiPOST("/admin/treatment-texts", updated)
      toast.success("Treatment text updated successfully")
      setShowTreatmentTextModal(false)
      setEditingItem(null)
      setNewContent("")
    } catch (error) {
      console.error(error)
      toast.error("Failed to update treatment text")
    }
  }

  return (
    <>
      <div className="space-y-4 sm:space-y-8 px-2 sm:px-0">
        <div className="bg-white rounded-xl p-3 sm:p-6 shadow-sm border">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Treatment Settings</h3>
          <p className="text-gray-600 mb-4 sm:mb-8 text-sm sm:text-base">
            Manage predefined texts and options for treatment screens for your clinic
          </p>

          {Object.entries(treatmentTexts).map(([mainCategory, subcategories]) => (
            <div key={mainCategory} className="mb-6">
              <h5 className="text-sm sm:text-md font-medium mb-2 text-secondary2 capitalize">
                {mainCategory.replace("Texts", " Process Texts")}
              </h5>

              {Object.entries(subcategories).map(([subcategory, texts]) => (
                <div key={subcategory} className="mb-4 ml-4">
                  <h6 className="text-xs sm:text-sm font-medium mb-2 capitalize text-gray-700">
                    {subcategory}
                  </h6>

                  <div className="space-y-2">
                    {texts.length > 0 ? (
                      texts.map((text) => (
                        <div
                          key={text.id}
                          className="border rounded-lg p-2 sm:p-3 hover:shadow-sm transition-shadow"
                        >
                          <div className="flex justify-between items-start">
                            <div className="text-xs sm:text-sm text-gray-800 whitespace-pre-line font-mono break-words pr-4">
                              {stripHtmlTags(text.content)}
                            </div>
                            <button
                              onClick={() => editTreatmentText(mainCategory, subcategory, text)}
                              className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                            >
                              <FiEdit className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-400 text-xs italic">
                        No texts added for {subcategory}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {showTreatmentTextModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-lg mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg sm:text-xl font-semibold">Edit Treatment Text</h3>
              <button
                onClick={() => {
                  setShowTreatmentTextModal(false)
                  setEditingItem(null)
                  setNewContent("")
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            <ReactQuill
              theme="snow"
              value={newContent}
              onChange={setNewContent}
              placeholder="Edit treatment text"
              className="rounded-lg bg-white"
              style={{ minHeight: "120px" }}
            />
            <p className="text-xs text-gray-500 mt-2">
              Use placeholders like {"${medication_name}"}, {"${dosage}"}, etc.
            </p>

            <div className="flex justify-end mt-6 space-x-3">
              <button
                onClick={() => {
                  setShowTreatmentTextModal(false)
                  setEditingItem(null)
                  setNewContent("")
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveTreatmentText}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50"
                disabled={!newContent.trim()}
              >
                Update Text
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default TreatmentSettingsTab
