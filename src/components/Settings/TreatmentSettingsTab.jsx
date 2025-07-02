
import { useState, useEffect } from "react"
import { FiPlus, FiEdit, FiTrash2, FiX } from "react-icons/fi"
import { apiGET, apiPOST } from "../../utils/apiHelper"
import { toast } from "react-toastify"
import ReactQuill from "react-quill"

const TreatmentSettingsTab = () => {
    const [treatmentTexts, setTreatmentTexts] = useState({
        anamnesisTexts: {
            prophylaxis: [],
            feeding: [],
            symptoms: [],
            previousDisease: [],
            otherPets: [],
        },
        diagnosisTexts: {
            generalExamination: [],
            furtherExamination: [],
            diagnosis: [],
        },
        treatmentTexts: {
            medicationPlan: [],
            regularAppointments: [],
            surgery: [],
        },
    })

    const [furtherExaminationOptions, setFurtherExaminationOptions] = useState([])
    const [surgeryOptions, setSurgeryOptions] = useState([])

    // Modal states
    const [showTreatmentTextModal, setShowTreatmentTextModal] = useState(false)
    const [showFurtherExamModal, setShowFurtherExamModal] = useState(false)
    const [showSurgeryModal, setShowSurgeryModal] = useState(false)
    const [editingItem, setEditingItem] = useState(null)

    const [newTreatmentText, setNewTreatmentText] = useState({
        category: "",
        subcategory: "",
        content: "",
    })

    const [newFurtherExamOption, setNewFurtherExamOption] = useState({
        name: "",
        description: "",
        price: "",
        duration: "",
        instructions: "",
    })

    const [newSurgeryOption, setNewSurgeryOption] = useState({
        name: "",
        description: "",
        price: "",
        duration: "",
        preOpInstructions: "",
        postOpInstructions: "",
        anesthesiaType: "",
    })

    useEffect(() => {
        loadTreatmentData()
    }, [])

    const loadTreatmentData = async () => {
        try {
            const [treatmentTextsRes, furtherExamRes, surgeryRes] = await Promise.all([
                apiGET("/admin/treatment-texts"),
                apiGET("/admin/further-examination-options"),
                apiGET("/admin/surgery-options"),
            ])

            if (treatmentTextsRes?.status === 200) {
                setTreatmentTexts(
                    treatmentTextsRes.data.data || {
                        anamnesisTexts: { prophylaxis: [], feeding: [], symptoms: [], previousDisease: [], otherPets: [] },
                        diagnosisTexts: { generalExamination: [], furtherExamination: [], diagnosis: [] },
                        treatmentTexts: { medicationPlan: [], regularAppointments: [], surgery: [] },
                    },
                )
            }

            if (furtherExamRes?.status === 200) {
                setFurtherExaminationOptions(furtherExamRes.data.data || [])
            }

            if (surgeryRes?.status === 200) {
                setSurgeryOptions(surgeryRes.data.data || [])
            }
        } catch (error) {
            console.error("Error loading treatment data:", error)
            toast.error("Failed to load treatment data")
        }
    }

    // Treatment Text Management Functions
    const handleTreatmentTextCreate = async () => {
        if (
            !newTreatmentText.category ||
            !newTreatmentText.subcategory ||
            !newTreatmentText.content
        ) {
            toast.error("Please fill in all required fields")
            return
        }

        try {
            const treatmentTextData = {
                ...newTreatmentText,
                id: editingItem?.id || Date.now(),
                createdAt: editingItem?.createdAt || new Date().toISOString(),
            }

            if (editingItem) {
                const updatedTexts = { ...treatmentTexts }
                const categoryTexts = updatedTexts[newTreatmentText.category][newTreatmentText.subcategory]
                const index = categoryTexts.findIndex((item) => item.id === editingItem.id)
                if (index !== -1) {
                    categoryTexts[index] = treatmentTextData
                }
                setTreatmentTexts(updatedTexts)
                toast.success("Treatment text updated successfully")
            } else {
                const updatedTexts = { ...treatmentTexts }
                if (!updatedTexts[newTreatmentText.category][newTreatmentText.subcategory]) {
                    updatedTexts[newTreatmentText.category][newTreatmentText.subcategory] = []
                }
                updatedTexts[newTreatmentText.category][newTreatmentText.subcategory].push(treatmentTextData)
                setTreatmentTexts(updatedTexts)
                toast.success("Treatment text created successfully")
            }

            await apiPOST("/admin/treatment-texts", treatmentTexts)
            setNewTreatmentText({ category: "", subcategory: "", content: "" })
            setShowTreatmentTextModal(false)
            setEditingItem(null)
        } catch (error) {
            console.error("Treatment text creation error:", error)
            toast.error("Failed to save treatment text")
        }
    }

    const handleFurtherExamOptionCreate = async () => {
        if (!newFurtherExamOption.name || !newFurtherExamOption.description) {
            toast.error("Please fill in all required fields")
            return
        }

        try {
            const examOptionData = {
                ...newFurtherExamOption,
                id: editingItem?.id || Date.now(),
                createdAt: editingItem?.createdAt || new Date().toISOString(),
            }

            if (editingItem) {
                const updatedOptions = furtherExaminationOptions.map((option) =>
                    option.id === editingItem.id ? examOptionData : option,
                )
                setFurtherExaminationOptions(updatedOptions)
                toast.success("Further examination option updated successfully")
            } else {
                setFurtherExaminationOptions((prev) => [...prev, examOptionData])
                toast.success("Further examination option created successfully")
            }

            await apiPOST("/admin/further-examination-options", examOptionData)
            setNewFurtherExamOption({ name: "", description: "", price: "", duration: "", instructions: "" })
            setShowFurtherExamModal(false)
            setEditingItem(null)
        } catch (error) {
            console.error("Further exam option creation error:", error)
            toast.error("Failed to save further examination option")
        }
    }

    const handleSurgeryOptionCreate = async () => {
        if (!newSurgeryOption.name || !newSurgeryOption.description) {
            toast.error("Please fill in all required fields")
            return
        }

        try {
            const surgeryOptionData = {
                ...newSurgeryOption,
                id: editingItem?.id || Date.now(),
                createdAt: editingItem?.createdAt || new Date().toISOString(),
            }

            if (editingItem) {
                const updatedOptions = surgeryOptions.map((option) =>
                    option.id === editingItem.id ? surgeryOptionData : option,
                )
                setSurgeryOptions(updatedOptions)
                toast.success("Surgery option updated successfully")
            } else {
                setSurgeryOptions((prev) => [...prev, surgeryOptionData])
                toast.success("Surgery option created successfully")
            }

            await apiPOST("/admin/surgery-options", surgeryOptionData)
            setNewSurgeryOption({
                name: "",
                description: "",
                price: "",
                duration: "",
                preOpInstructions: "",
                postOpInstructions: "",
                anesthesiaType: "",
            })
            setShowSurgeryModal(false)
            setEditingItem(null)
        } catch (error) {
            console.error("Surgery option creation error:", error)
            toast.error("Failed to save surgery option")
        }
    }

    const stripHtmlTags = (html) => {
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.textContent || div.innerText || '';
    };


    const deleteTreatmentText = (category, subcategory, id) => {
        if (confirm("Are you sure you want to delete this treatment text?")) {
            const updatedTexts = { ...treatmentTexts }
            updatedTexts[category][subcategory] = updatedTexts[category][subcategory].filter((item) => item.id !== id)
            setTreatmentTexts(updatedTexts)
            toast.success("Treatment text deleted successfully")
            apiPOST("/admin/treatment-texts", updatedTexts)
        }
    }

    const deleteFurtherExamOption = (id) => {
        if (confirm("Are you sure you want to delete this further examination option?")) {
            setFurtherExaminationOptions((prev) => prev.filter((option) => option.id !== id))
            toast.success("Further examination option deleted successfully")
            apiPOST(`/admin/further-examination-options/${id}/delete`)
        }
    }

    const deleteSurgeryOption = (id) => {
        if (confirm("Are you sure you want to delete this surgery option?")) {
            setSurgeryOptions((prev) => prev.filter((option) => option.id !== id))
            toast.success("Surgery option deleted successfully")
            apiPOST(`/admin/surgery-options/${id}/delete`)
        }
    }

    const editTreatmentText = (category, subcategory, item) => {
        setNewTreatmentText({ category, subcategory, content: item.content })
        setEditingItem(item)
        setShowTreatmentTextModal(true)
    }

    const editFurtherExamOption = (option) => {
        setNewFurtherExamOption({
            name: option.name,
            description: option.description,
            price: option.price || "",
            duration: option.duration || "",
            instructions: option.instructions || "",
        })
        setEditingItem(option)
        setShowFurtherExamModal(true)
    }

    const editSurgeryOption = (option) => {
        setNewSurgeryOption({
            name: option.name,
            description: option.description,
            price: option.price || "",
            duration: option.duration || "",
            preOpInstructions: option.preOpInstructions || "",
            postOpInstructions: option.postOpInstructions || "",
            anesthesiaType: option.anesthesiaType || "",
        })
        setEditingItem(option)
        setShowSurgeryModal(true)
    }

    return (
        <>
            <div className="space-y-8">
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <h3 className="text-xl font-semibold mb-6">Treatment Settings</h3>
                    <p className="text-gray-600 mb-8">Manage predefined texts and options for treatment screens per clinic</p>

                    {/* Treatment Process Texts */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-lg font-medium">Treatment Process Texts</h4>
                            <button
                                onClick={() => {
                                    setNewTreatmentText({ category: "", subcategory: "", content: "" })
                                    setEditingItem(null)
                                    setShowTreatmentTextModal(true)
                                }}
                                className="bg-secondary2 text-white px-4 py-2 rounded-lg flex items-center hover:bg-opacity-90 transition-colors"
                            >
                                <FiPlus className="w-4 h-4 mr-2" />
                                Add Treatment Text
                            </button>
                        </div>

                        {/* Display treatment texts by category */}
                        {Object.entries(treatmentTexts).map(([mainCategory, subcategories]) => (
                            <div key={mainCategory} className="mb-6">
                                <h5 className="text-md font-medium mb-3 text-secondary2 capitalize">
                                    {mainCategory.replace("Texts", " Process Texts")}
                                </h5>
                                {Object.entries(subcategories).map(([subcategory, texts]) => (
                                    <div key={subcategory} className="mb-4 ml-4">
                                        <h6 className="text-sm font-medium mb-2 capitalize text-gray-700">{subcategory}</h6>
                                        <div className="space-y-2">
                                            {texts.map((text) => (
                                                <div key={text.id} className="border rounded-lg p-3 hover:shadow-sm transition-shadow">
                                                    <div className="flex justify-between items-start">
                                                        <div className="flex-1">
                                                            <div className="text-sm text-gray-800 whitespace-pre-line font-mono">
                                                                {stripHtmlTags(text.content)}
                                                            </div>
                                                        </div>
                                                        <div className="flex space-x-2 ml-4">
                                                            <button
                                                                onClick={() => editTreatmentText(mainCategory, subcategory, text)}
                                                                className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
                                                            >
                                                                <FiEdit className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => deleteTreatmentText(mainCategory, subcategory, text.id)}
                                                                className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded transition-colors"
                                                            >
                                                                <FiTrash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            {texts.length === 0 && (
                                                <p className="text-gray-400 text-sm italic">No texts added for {subcategory}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Further Examination Options */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-lg font-medium">Further Examination Options</h4>
                            <button
                                onClick={() => {
                                    setNewFurtherExamOption({
                                        name: "",
                                        description: "",
                                        price: "",
                                        duration: "",
                                        instructions: "",
                                    })
                                    setEditingItem(null)
                                    setShowFurtherExamModal(true)
                                }}
                                className="bg-secondary2 text-white px-4 py-2 rounded-lg flex items-center hover:bg-opacity-90 transition-colors"
                            >
                                <FiPlus className="w-4 h-4 mr-2" />
                                Add Examination Option
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {furtherExaminationOptions.map((option) => (
                                <div key={option.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h5 className="font-medium text-sm">{option.name}</h5>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => editFurtherExamOption(option)}
                                                className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
                                            >
                                                <FiEdit className="w-3 h-3" />
                                            </button>
                                            <button
                                                onClick={() => deleteFurtherExamOption(option.id)}
                                                className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded transition-colors"
                                            >
                                                <FiTrash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-xs mb-2 line-clamp-2">{option.description}</p>
                                    <div className="flex justify-between items-center text-xs">
                                        {option.price && <span className="text-green-600 font-medium">${option.price}</span>}
                                        {option.duration && <span className="text-gray-500">{option.duration} min</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Surgery Options */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-lg font-medium">Surgery Options</h4>
                            <button
                                onClick={() => {
                                    setNewSurgeryOption({
                                        name: "",
                                        description: "",
                                        price: "",
                                        duration: "",
                                        preOpInstructions: "",
                                        postOpInstructions: "",
                                        anesthesiaType: "",
                                    })
                                    setEditingItem(null)
                                    setShowSurgeryModal(true)
                                }}
                                className="bg-secondary2 text-white px-4 py-2 rounded-lg flex items-center hover:bg-opacity-90 transition-colors"
                            >
                                <FiPlus className="w-4 h-4 mr-2" />
                                Add Surgery Option
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {surgeryOptions.map((option) => (
                                <div key={option.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h5 className="font-medium text-sm">{option.name}</h5>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => editSurgeryOption(option)}
                                                className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
                                            >
                                                <FiEdit className="w-3 h-3" />
                                            </button>
                                            <button
                                                onClick={() => deleteSurgeryOption(option.id)}
                                                className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded transition-colors"
                                            >
                                                <FiTrash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-xs mb-2 line-clamp-2">{option.description}</p>
                                    <div className="flex justify-between items-center text-xs mb-2">
                                        {option.price && <span className="text-green-600 font-medium">${option.price}</span>}
                                        {option.duration && <span className="text-gray-500">{option.duration} min</span>}
                                    </div>
                                    {option.anesthesiaType && (
                                        <p className="text-blue-600 text-xs mb-1">Anesthesia: {option.anesthesiaType}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Treatment Text Modal */}
            {showTreatmentTextModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold">{editingItem ? "Edit Treatment Text" : "Add Treatment Text"}</h3>
                            <button
                                onClick={() => {
                                    setShowTreatmentTextModal(false)
                                    setEditingItem(null)
                                }}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Process Category</label>
                                <select
                                    value={newTreatmentText.category}
                                    onChange={(e) =>
                                        setNewTreatmentText((prev) => ({ ...prev, category: e.target.value, subcategory: "" }))
                                    }
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                >
                                    <option value="">Select Category</option>
                                    <option value="anamnesisTexts">Anamnesis Process</option>
                                    <option value="diagnosisTexts">Diagnosis Process</option>
                                    <option value="treatmentTexts">Treatment Process</option>
                                </select>
                            </div>

                            {newTreatmentText.category && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Subcategory</label>
                                    <select
                                        value={newTreatmentText.subcategory}
                                        onChange={(e) => setNewTreatmentText((prev) => ({ ...prev, subcategory: e.target.value }))}
                                        className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    >
                                        <option value="">Select Subcategory</option>
                                        {newTreatmentText.category === "anamnesisTexts" && (
                                            <>
                                                <option value="prophylaxis">Prophylaxis</option>
                                                <option value="feeding">Feeding</option>
                                                <option value="symptoms">Symptoms</option>
                                                <option value="previousDisease">Previous Disease</option>
                                                <option value="otherPets">Other Pets</option>
                                            </>
                                        )}
                                        {newTreatmentText.category === "diagnosisTexts" && (
                                            <>
                                                <option value="generalExamination">General Examination</option>
                                                <option value="furtherExamination">Further Examination</option>
                                                <option value="diagnosis">Diagnosis</option>
                                            </>
                                        )}
                                        {newTreatmentText.category === "treatmentTexts" && (
                                            <>
                                                <option value="medicationPlan">Medication Plan</option>
                                                <option value="regularAppointments">Regular Appointments</option>
                                                <option value="surgery">Surgery</option>
                                            </>
                                        )}
                                    </select>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                                <ReactQuill
                                    theme="snow"
                                    value={newTreatmentText.content}
                                    onChange={(content) => setNewTreatmentText((prev) => ({ ...prev, content }))}
                                    placeholder="Enter treatment text content"
                                    style={{
                                        backgroundColor: 'var(--primary)',
                                        borderRadius: '12px',
                                        minHeight: '120px'
                                    }}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Use curly braces for placeholders: {"{medication_name}"}, {"{dosage}"}, {"{frequency}"}, etc.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={() => {
                                    setShowTreatmentTextModal(false)
                                    setEditingItem(null)
                                }}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleTreatmentTextCreate}
                                disabled={
                                    !newTreatmentText.category ||
                                    !newTreatmentText.subcategory ||
                                    !newTreatmentText.content
                                }
                                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {editingItem ? "Update" : "Add"} Text
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Further Examination Modal */}
            {showFurtherExamModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold">
                                {editingItem ? "Edit Further Examination" : "Add Further Examination"}
                            </h3>
                            <button
                                onClick={() => {
                                    setShowFurtherExamModal(false)
                                    setEditingItem(null)
                                }}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                                <input
                                    type="text"
                                    value={newFurtherExamOption.name}
                                    onChange={(e) => setNewFurtherExamOption((prev) => ({ ...prev, name: e.target.value }))}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="e.g., Blood Test, X-Ray"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                                <textarea
                                    value={newFurtherExamOption.description}
                                    onChange={(e) => setNewFurtherExamOption((prev) => ({ ...prev, description: e.target.value }))}
                                    rows={3}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="Describe the examination procedure"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                                    <input
                                        type="number"
                                        value={newFurtherExamOption.price}
                                        onChange={(e) => setNewFurtherExamOption((prev) => ({ ...prev, price: e.target.value }))}
                                        className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (min)</label>
                                    <input
                                        type="number"
                                        value={newFurtherExamOption.duration}
                                        onChange={(e) => setNewFurtherExamOption((prev) => ({ ...prev, duration: e.target.value }))}
                                        className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Instructions</label>
                                <textarea
                                    value={newFurtherExamOption.instructions}
                                    onChange={(e) => setNewFurtherExamOption((prev) => ({ ...prev, instructions: e.target.value }))}
                                    rows={2}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="Special instructions for this examination"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={() => {
                                    setShowFurtherExamModal(false)
                                    setEditingItem(null)
                                }}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleFurtherExamOptionCreate}
                                disabled={!newFurtherExamOption.name || !newFurtherExamOption.description}
                                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {editingItem ? "Update" : "Add"} Option
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Surgery Modal */}
            {showSurgeryModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold">{editingItem ? "Edit Surgery Option" : "Add Surgery Option"}</h3>
                            <button
                                onClick={() => {
                                    setShowSurgeryModal(false)
                                    setEditingItem(null)
                                }}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Surgery Name *</label>
                                <input
                                    type="text"
                                    value={newSurgeryOption.name}
                                    onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, name: e.target.value }))}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="e.g., Spay/Neuter, Dental Surgery"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                                <textarea
                                    value={newSurgeryOption.description}
                                    onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, description: e.target.value }))}
                                    rows={3}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="Describe the surgical procedure"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                                    <input
                                        type="number"
                                        value={newSurgeryOption.price}
                                        onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, price: e.target.value }))}
                                        className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (min)</label>
                                    <input
                                        type="number"
                                        value={newSurgeryOption.duration}
                                        onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, duration: e.target.value }))}
                                        className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Anesthesia Type</label>
                                <select
                                    value={newSurgeryOption.anesthesiaType}
                                    onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, anesthesiaType: e.target.value }))}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                >
                                    <option value="">Select Anesthesia Type</option>
                                    <option value="General">General Anesthesia</option>
                                    <option value="Local">Local Anesthesia</option>
                                    <option value="Sedation">Sedation</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Pre-Op Instructions</label>
                                <textarea
                                    value={newSurgeryOption.preOpInstructions}
                                    onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, preOpInstructions: e.target.value }))}
                                    rows={2}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="Instructions before surgery"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Post-Op Instructions</label>
                                <textarea
                                    value={newSurgeryOption.postOpInstructions}
                                    onChange={(e) => setNewSurgeryOption((prev) => ({ ...prev, postOpInstructions: e.target.value }))}
                                    rows={2}
                                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                                    placeholder="Instructions after surgery"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={() => {
                                    setShowSurgeryModal(false)
                                    setEditingItem(null)
                                }}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSurgeryOptionCreate}
                                disabled={!newSurgeryOption.name || !newSurgeryOption.description}
                                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {editingItem ? "Update" : "Add"} Surgery
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default TreatmentSettingsTab
