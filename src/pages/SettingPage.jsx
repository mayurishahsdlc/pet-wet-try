"use client"

import { useEffect, useState } from "react"
import {
  FiUser,
  FiShield,
  FiUsers,
  FiFileText,
  FiCreditCard,
  FiSettings,
  FiDownload,
  FiUpload,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSave,
  FiMail,
  FiShieldOff,
  FiCalendar,
} from "react-icons/fi"
import { MdBackup, MdOfflinePin } from "react-icons/md"
import ProfileTab from "../components/Settings/ProfileTab"
import SecurityTab from "../components/Settings/SecurityTab"
import OffersTab from "../components/Settings/OffersTab"
import TreatmentSettingsTab from "../components/Settings/TreatmentSettingsTab"
import PasswordModal from "../components/Modals/PasswordModal"
import { apiGET, apiPOST } from "../utils/apiHelper"
import { toast } from "react-toastify"
import { useSelector } from "react-redux"
import ClinicAdminHolidaySelector from "../components/ClinicAdminHolidaySelector"
import ClinicHolidayList from "../components/ClinicHolidayList"
import ClinicAdminWeeklyOffSelector from "../components/ClinicAdminWeeklyOffSelector"
import ImportPatients from "../components/ImportPatients"

const SettingPage = () => {
  const [activeTab, setActiveTab] = useState("profile")
  const { user } = useSelector((state) => state.auth)
  const hospitalId = user.hospitalDetails._id
  const [isClinicHolidayListChanged, setIsClinicHolidayListChanged] = useState(false)
  const [adminProfile, setAdminProfile] = useState(null)
  const [profileData, setProfileData] = useState(null)
  const [isProfileValid, setIsProfileValid] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
  const [offers, setOffers] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newOffer, setNewOffer] = useState({
    title: "",
    description: "",
    discount: "",
    type: "percentage",
    startDate: "",
    endDate: "",
    maxUsage: "",
    category: "",
  })
  const [patients, setPatients] = useState([])
  const [clinicServices, setClinicServices] = useState([])
  const [showServiceModal, setShowServiceModal] = useState(false)
  const [newService, setNewService] = useState({ name: "", description: "", price: "", duration: "" })
  const [sepaSettings, setSepaSettings] = useState({
    creditorId: "",
    creditorName: "",
    bankName: "",
    iban: "",
    bic: "",
  })
  const [directDebitAuthorizations, setDirectDebitAuthorizations] = useState([])
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [doubleOptInEnabled, setDoubleOptInEnabled] = useState(false)
  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    backupTime: "02:00",
    retentionDays: 30,
    lastBackup: null,
  })
  const [offlineMode, setOfflineMode] = useState(false)
  const [calendarSettings, setCalendarSettings] = useState({
    businessName: "",
    address: {
      street: "",
      city: "",
      zipCode: "",
      country: "",
    },
    logo: null,
    pictures: [],
    customTexts: {
      welcomeMessage: "",
      bookingInstructions: "",
      confirmationMessage: "",
      cancellationPolicy: "",
    },
    workingHours: {
      monday: { isOpen: true, start: "09:00", end: "17:00" },
      tuesday: { isOpen: true, start: "09:00", end: "17:00" },
      wednesday: { isOpen: true, start: "09:00", end: "17:00" },
      thursday: { isOpen: true, start: "09:00", end: "17:00" },
      friday: { isOpen: true, start: "09:00", end: "17:00" },
      saturday: { isOpen: false, start: "09:00", end: "17:00" },
      sunday: { isOpen: false, start: "09:00", end: "17:00" },
    },
    parallelAppointments: true,
    dragDropEnabled: true,
  })
  const [calendarResources, setCalendarResources] = useState([])
  const [employees, setEmployees] = useState([])
  const [rooms, setRooms] = useState([])
  const [timeSlots, setTimeSlots] = useState([])
  const [showResourceModal, setShowResourceModal] = useState(false)
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)
  const [showRoomModal, setShowRoomModal] = useState(false)
  const [showTimeSlotModal, setShowTimeSlotModal] = useState(false)
  const [newResource, setNewResource] = useState({ name: "", type: "", capacity: "", description: "" })
  const [newEmployee, setNewEmployee] = useState({ name: "", role: "", email: "", phone: "", assignedRooms: [] })
  const [newRoom, setNewRoom] = useState({ name: "", capacity: "", equipment: "", location: "" })
  const [newTimeSlot, setNewTimeSlot] = useState({
    serviceType: "",
    duration: 30,
    bufferTime: 15,
    maxBookings: 1,
    isRecurring: false,
    recurringDays: [],
  })

  const handleLogoUpload = (file) => {
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCalendarSettings((prev) => ({
          ...prev,
          logo: e.target.result,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePictureUpload = (files) => {
    const fileArray = Array.from(files)
    const promises = fileArray.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = (e) =>
          resolve({
            id: Date.now() + Math.random(),
            url: e.target.result,
            name: file.name,
          })
        reader.readAsDataURL(file)
      })
    })

    Promise.all(promises).then((pictures) => {
      setCalendarSettings((prev) => ({
        ...prev,
        pictures: [...prev.pictures, ...pictures],
      }))
    })
  }

  const removePicture = (pictureId) => {
    setCalendarSettings((prev) => ({
      ...prev,
      pictures: prev.pictures.filter((pic) => pic.id !== pictureId),
    }))
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiGET(`/admin/profile/${user?._id}`)
        if (response?.status === 200 && response?.data?.data) {
          setAdminProfile(response.data.data)
        } else {
          setAdminProfile({})
        }
      } catch (error) {
        console.error("Error fetching admin profile:", error)
        setAdminProfile({})
      }
    }

    if (user?._id) fetchData()
  }, [user?._id])

  useEffect(() => {
    if (adminProfile && Object.keys(adminProfile).length > 0) {
      setProfileData({
        profileUrl: adminProfile?.profileUrl || "",
        title: adminProfile?.title || "",
        firstName: adminProfile?.firstName || "",
        surName: adminProfile?.surName || "",
        clinicname: adminProfile?.clinicname || adminProfile?.hospitalDetails?.hospitalName || "",
        email: adminProfile?.email || adminProfile?.hospitalDetails?.email || "",
        phone: adminProfile?.hospitalDetails?.phone || "",
        emergencyPhone: adminProfile?.hospitalDetails?.emergencyPhone || "",
        openingHours: adminProfile?.hospitalDetails?.openingHours || "",
        street: adminProfile?.hospitalDetails?.location?.street || "",
        zipcode: adminProfile?.hospitalDetails?.location?.zipcode || "",
        city: adminProfile?.hospitalDetails?.location?.city || "",
      })
    }
  }, [adminProfile])

  useEffect(() => {
    const loadTabData = async () => {
      try {
        switch (activeTab) {
          case "patients":
            await loadPatientsData()
            break
          case "payments":
            await loadPaymentData()
            break
          case "system":
            await loadSystemData()
            break
          case "calendar":
            await loadCalendarData()
            break
        }
      } catch (error) {
        console.error(`Error loading ${activeTab} data:`, error)
      }
    }

    loadTabData()
  }, [activeTab])

  const loadPatientsData = async () => {
    try {
      const [patientsRes, servicesRes] = await Promise.all([
        apiGET("/admin/patients"),
        apiGET("/admin/clinic-services"),
      ])

      if (patientsRes?.status === 200) {
        setPatients(patientsRes.data.data || [])
      }
      if (servicesRes?.status === 200) {
        setClinicServices(servicesRes.data.data || [])
      }
    } catch (error) {
      console.error("Error loading patients data:", error)
      toast.error("Failed to load patients data")
    }
  }

  const loadPaymentData = async () => {
    try {
      const [sepaRes, authRes] = await Promise.all([
        apiGET("/admin/sepa-settings"),
        apiGET("/admin/direct-debit-authorizations"),
      ])

      if (sepaRes?.status === 200) {
        setSepaSettings(sepaRes.data.data || sepaSettings)
      }
      if (authRes?.status === 200) {
        setDirectDebitAuthorizations(authRes.data.data || [])
      }
    } catch (error) {
      console.error("Error loading payment data:", error)
      toast.error("Failed to load payment data")
    }
  }

  const loadSystemData = async () => {
    try {
      const systemRes = await apiGET("/admin/system-settings")
      if (systemRes?.status === 200) {
        const data = systemRes.data.data
        setBackupSettings(data.backupSettings || backupSettings)
        setOfflineMode(data.offlineMode || false)
        setTwoFactorEnabled(data.twoFactorEnabled || false)
        setDoubleOptInEnabled(data.doubleOptInEnabled || false)
      }
    } catch (error) {
      console.error("Error loading system data:", error)
      toast.error("Failed to load system data")
    }
  }

  const loadCalendarData = async () => {
    try {
      const [calendarRes, resourcesRes, employeesRes, roomsRes, timeSlotsRes] = await Promise.all([
        apiGET("/admin/calendar-settings"),
        apiGET("/admin/calendar-resources"),
        apiGET("/admin/employees"),
        apiGET("/admin/rooms"),
        apiGET("/admin/time-slots"),
      ])

      if (calendarRes?.status === 200) {
        setCalendarSettings((prev) => ({ ...prev, ...calendarRes.data.data }))
      }
      if (resourcesRes?.status === 200) {
        setCalendarResources(resourcesRes.data.data || [])
      }
      if (employeesRes?.status === 200) {
        setEmployees(employeesRes.data.data || [])
      }
      if (roomsRes?.status === 200) {
        setRooms(roomsRes.data.data || [])
      }
      if (timeSlotsRes?.status === 200) {
        setTimeSlots(timeSlotsRes.data.data || [])
      }
    } catch (error) {
      console.error("Error loading calendar data:", error)
    }
  }

  const handlePatientImport = async (file) => {
    if (!file) {
      toast.error("Please select a file to import")
      return
    }

    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await apiPOST("/admin/import-patients", formData)
      if (response?.status === 200) {
        toast.success("Patients imported successfully")
        loadPatientsData()
      } else {
        toast.error("Failed to import patients")
      }
    } catch (error) {
      console.error("Import error:", error)
      toast.error("Failed to import patients")
    }
  }

  const handleServiceCreate = async () => {
    if (!newService.name || !newService.price) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const response = await apiPOST("/admin/clinic-services", newService)
      if (response?.status === 200 || response?.status === 201) {
        toast.success("Service created successfully")
        setNewService({ name: "", description: "", price: "", duration: "" })
        setShowServiceModal(false)
        loadPatientsData()
      } else {
        toast.error("Failed to create service")
      }
    } catch (error) {
      console.error("Service creation error:", error)
      toast.error("Failed to create service")
    }
  }

  const handleSepaExport = async () => {
    try {
      const response = await apiGET("/admin/export-sepa-xml")
      if (response?.status === 200) {
        const blob = new Blob([response.data], { type: "application/xml" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `sepa_export_${new Date().toISOString().split("T")[0]}.xml`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
        toast.success("SEPA XML exported successfully")
      } else {
        toast.error("Failed to export SEPA XML")
      }
    } catch (error) {
      console.error("SEPA export error:", error)
      toast.error("Failed to export SEPA XML")
    }
  }

  const handleSepaSettingsSave = async () => {
    try {
      const response = await apiPOST("/admin/sepa-settings", sepaSettings)
      if (response?.status === 200) {
        toast.success("SEPA settings saved successfully")
      } else {
        toast.error("Failed to save SEPA settings")
      }
    } catch (error) {
      console.error("SEPA settings save error:", error)
      toast.error("Failed to save SEPA settings")
    }
  }

  const handle2FAToggle = async () => {
    try {
      const response = await apiPOST("/admin/toggle-2fa", { enabled: !twoFactorEnabled })
      if (response?.status === 200) {
        setTwoFactorEnabled(!twoFactorEnabled)
        toast.success(`2FA ${!twoFactorEnabled ? "enabled" : "disabled"} successfully`)
      } else {
        toast.error("Failed to toggle 2FA")
      }
    } catch (error) {
      console.error("2FA toggle error:", error)
      toast.error("Failed to toggle 2FA")
    }
  }

  const handleBackupNow = async () => {
    try {
      const response = await apiPOST("/admin/backup-now")
      if (response?.status === 200) {
        toast.success("Backup completed successfully")
        loadSystemData()
      } else {
        toast.error("Backup failed")
      }
    } catch (error) {
      console.error("Backup error:", error)
      toast.error("Backup failed")
    }
  }

  const handleBackupSettingsSave = async () => {
    try {
      const response = await apiPOST("/admin/backup-settings", backupSettings)
      if (response?.status === 200) {
        toast.success("Backup settings saved successfully")
      } else {
        toast.error("Failed to save backup settings")
      }
    } catch (error) {
      console.error("Backup settings save error:", error)
      toast.error("Failed to save backup settings")
    }
  }

  const handleCalendarSettingsSave = async () => {
    try {
      const response = await apiPOST("/admin/calendar-settings", calendarSettings)
      if (response?.status === 200 || response?.status === 201) {
        toast.success("Calendar settings saved successfully")
      } else {
        toast.error("Failed to save calendar settings")
      }
    } catch (error) {
      console.error("Calendar settings save error:", error)
      toast.error("Failed to save calendar settings")
    }
  }

  const handleResourceCreate = async () => {
    if (!newResource.name || !newResource.type) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const resource = {
        id: Date.now(),
        ...newResource,
        capacity: Number.parseInt(newResource.capacity) || 1,
        isActive: true,
      }

      setCalendarResources((prev) => [...prev, resource])
      setNewResource({ name: "", type: "", capacity: "", description: "" })
      setShowResourceModal(false)
      toast.success("Resource created successfully")
      await apiPOST("/admin/calendar-resources", resource)
    } catch (error) {
      console.error("Resource creation error:", error)
      toast.error("Failed to create resource")
    }
  }

  const handleEmployeeCreate = async () => {
    if (!newEmployee.name || !newEmployee.role) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const employee = {
        id: Date.now(),
        ...newEmployee,
        isActive: true,
      }

      setEmployees((prev) => [...prev, employee])
      setNewEmployee({ name: "", role: "", email: "", phone: "", assignedRooms: [] })
      setShowEmployeeModal(false)
      toast.success("Employee created successfully")
      await apiPOST("/admin/employees", employee)
    } catch (error) {
      console.error("Employee creation error:", error)
      toast.error("Failed to create employee")
    }
  }

  const handleRoomCreate = async () => {
    if (!newRoom.name) {
      toast.error("Please fill in room name")
      return
    }

    try {
      const room = {
        id: Date.now(),
        ...newRoom,
        capacity: Number.parseInt(newRoom.capacity) || 1,
        isActive: true,
      }

      setRooms((prev) => [...prev, room])
      setNewRoom({ name: "", capacity: "", equipment: "", location: "" })
      setShowRoomModal(false)
      toast.success("Room created successfully")
      await apiPOST("/admin/rooms", room)
    } catch (error) {
      console.error("Room creation error:", error)
      toast.error("Failed to create room")
    }
  }

  const handleTimeSlotCreate = async () => {
    if (!newTimeSlot.serviceType || !newTimeSlot.duration) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const timeSlot = {
        id: Date.now(),
        ...newTimeSlot,
        duration: Number.parseInt(newTimeSlot.duration),
        bufferTime: Number.parseInt(newTimeSlot.bufferTime) || 0,
        maxBookings: Number.parseInt(newTimeSlot.maxBookings) || 1,
        isActive: true,
      }

      setTimeSlots((prev) => [...prev, timeSlot])
      setNewTimeSlot({
        serviceType: "",
        duration: 30,
        bufferTime: 15,
        maxBookings: 1,
        isRecurring: false,
        recurringDays: [],
      })
      setShowTimeSlotModal(false)
      toast.success("Time slot created successfully")
      await apiPOST("/admin/time-slots", timeSlot)
    } catch (error) {
      console.error("Time slot creation error:", error)
      toast.error("Failed to create time slot")
    }
  }

  const toggleOfferStatus = async (id) => {
    try {
      const updatedOffers = offers.map((offer) => (offer.id === id ? { ...offer, isActive: !offer.isActive } : offer))
      setOffers(updatedOffers)

      const offer = updatedOffers.find((o) => o.id === id)
      await apiPOST(`/admin/offers/${id}/toggle`, { isActive: offer.isActive })
      toast.success("Offer status updated successfully")
    } catch (error) {
      console.error("Toggle offer error:", error)
      toast.error("Failed to update offer status")
    }
  }

  const deleteOffer = async (id) => {
    try {
      setOffers((prev) => prev.filter((offer) => offer.id !== id))
      await apiPOST(`/admin/offers/${id}/delete`)
      toast.success("Offer deleted successfully")
    } catch (error) {
      console.error("Delete offer error:", error)
      toast.error("Failed to delete offer")
    }
  }

  const handleCreateOffer = async () => {
    if (!newOffer.title || !newOffer.description || !newOffer.discount) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const offer = {
        id: Date.now(),
        ...newOffer,
        discount: Number(newOffer.discount),
        maxUsage: Number(newOffer.maxUsage) || 0,
        isActive: true,
        usageCount: 0,
      }

      setOffers((prev) => [...prev, offer])
      setNewOffer({
        title: "",
        description: "",
        discount: "",
        type: "percentage",
        startDate: "",
        endDate: "",
        maxUsage: "",
        category: "",
      })
      setShowCreateModal(false)
      toast.success("Offer created successfully!")
      await apiPOST("/admin/offers", offer)
    } catch (error) {
      console.error("Create offer error:", error)
      toast.error("Failed to create offer")
    }
  }

  const handleSave = async () => {
    if (!profileData) {
      toast.error("No profile data to save")
      return
    }

    try {
      const response = await apiPOST(`/admin/update-admin-profile`, profileData)
      if (response?.status >= 200 && response?.status < 300) {
        toast.success("Profile details saved successfully")
      } else {
        toast.error("Failed to save profile details")
      }
    } catch (error) {
      console.error("Profile save error:", error)
      toast.error("An unexpected error occurred")
    }
  }

  const handleChangePassword = () => setIsPasswordModalOpen(true)
  const closePasswordModal = () => setIsPasswordModalOpen(false)

  const handleDragStart = (e, type, item) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ type, item }))
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e, targetType, targetId) => {
    e.preventDefault()
    const data = JSON.parse(e.dataTransfer.getData("text/plain"))

    if (data.type === "employee" && targetType === "room") {
      const updatedEmployees = employees.map((emp) =>
        emp.id === data.item.id ? { ...emp, assignedRooms: [...(emp.assignedRooms || []), targetId] } : emp,
      )
      setEmployees(updatedEmployees)
      toast.success(`${data.item.name} assigned to room successfully`)
    }
  }

  const tabs = [
    { id: "profile", label: "Profile", icon: FiUser },
    { id: "security", label: "Security", icon: FiShield },
    // { id: "patients", label: "Patient Management", icon: FiUsers },
    { id: "treatments", label: "Treatment Settings", icon: FiFileText },
    { id: "calendar", label: "Calendar Scheduler", icon: FiCalendar },
    { id: "payments", label: "Payment & SEPA", icon: FiCreditCard },
    // { id: "system", label: "System & Backup", icon: FiSettings },
    // { id: 'offers', label: 'Offers', icon: MdOutlineLocalOffer }
  ]

  return (
    <div className="my-3 mx-2 md:mx-6 rounded-2xl h-[85vh] md:h-[85vh] overflow-hidden relative">
      <div className="relative bg-white z-10 h-full flex flex-col md:flex-row">
        <div className="fixed md:relative bottom-0 md:bottom-auto left-0 right-0 md:left-auto md:right-auto w-full md:w-64 bg-white/70 backdrop-blur-sm border-t md:border-t-0 md:border-r border-gray-200/50 p-2 md:p-6 z-20">
          <nav className="flex md:flex-col justify-around md:justify-start space-x-0 md:space-x-0 md:space-y-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full whitespace-nowrap flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${activeTab === id
                    ? "bg-secondary2 text-white shadow-lg transform translate-x-1"
                    : "text-gray-600 hover:bg-white/80 hover:text-gray-800 hover:shadow-md"
                  }`}
              >
                <Icon className="w-5 h-5 md:mr-2" />
                <span className="hidden md:block font-medium text-start text-sm">{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 p-4 md:p-8 pb-20 md:pb-8 overflow-y-auto">
          {activeTab === "profile" && profileData && (
            <ProfileTab
              profileData={profileData}
              setProfileData={setProfileData}
              profileImage={profileImage}
              setProfileImage={setProfileImage}
              setIsProfileValid={setIsProfileValid}
            />
          )}

          {activeTab === "profile" && !profileData && (
            <div className="text-gray-500 text-center">Loading profile...</div>
          )}

          {activeTab === "security" && <SecurityTab handleChangePassword={handleChangePassword} />}

          {activeTab === "patients" && (
            <ImportPatients />
          )}

          {activeTab === "treatments" && (
            <TreatmentSettingsTab />
          )}


          {activeTab === "calendar" && (
            <>
              <ClinicAdminWeeklyOffSelector hospitalId={hospitalId} />
              <ClinicAdminHolidaySelector hospitalId={hospitalId} setIsClinicHolidayListChanged={setIsClinicHolidayListChanged} />
              <ClinicHolidayList hospitalId={hospitalId} isClinicHolidayListChanged={isClinicHolidayListChanged} />
            </>
          )}

          {activeTab === "payments" && (
            <div className="space-y-8">
              <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border">
                <h3 className="text-xl font-semibold mb-6">Payment & SEPA Settings</h3>

                <div className="mb-8">
                  <h4 className="text-lg font-medium mb-4">SEPA Configuration</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Creditor ID</label>
                      <input
                        type="text"
                        value={sepaSettings.creditorId}
                        onChange={(e) => setSepaSettings({ ...sepaSettings, creditorId: e.target.value })}
                        className="w-full py-2 text-sm pl-4 pr-5 rounded-lg bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Creditor Name</label>
                      <input
                        type="text"
                        value={sepaSettings.creditorName}
                        onChange={(e) => setSepaSettings({ ...sepaSettings, creditorName: e.target.value })}
                        className="w-full py-2 text-sm pl-4 pr-5 rounded-lg bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">IBAN</label>
                      <input
                        type="text"
                        value={sepaSettings.iban}
                        onChange={(e) => setSepaSettings({ ...sepaSettings, iban: e.target.value })}
                        className="w-full py-2 text-sm pl-4 pr-5 rounded-lg bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">BIC</label>
                      <input
                        type="text"
                        value={sepaSettings.bic}
                        onChange={(e) => setSepaSettings({ ...sepaSettings, bic: e.target.value })}
                        className="w-full py-2 text-sm pl-4 pr-5 rounded-lg bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-4">
                    <button
                      onClick={handleSepaSettingsSave}
                      className="bg-secondary2 text-white px-4 py-2 rounded-lg flex items-center justify-center"
                    >
                      <FiSave className="w-4 h-4 mr-2" />
                      Save SEPA Settings
                    </button>
                    <button
                      onClick={handleSepaExport}
                      className="bg-secondary text-white px-4 py-2 rounded-lg flex items-center justify-center"
                    >
                      <FiDownload className="w-4 h-4 mr-2" />
                      Export SEPA XML
                    </button>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-medium mb-4">Security Features</h4>
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg space-y-3 sm:space-y-0">
                      <div>
                        <h5 className="font-medium">Two-Factor Authentication</h5>
                        <p className="text-gray-600 text-sm">Secure login with email verification</p>
                      </div>
                      <button
                        onClick={handle2FAToggle}
                        className={`px-4 py-2 rounded-lg flex items-center justify-center ${twoFactorEnabled ? "bg-secondary text-white" : "bg-gray-300 text-gray-700"
                          }`}
                      >
                        {twoFactorEnabled ? (
                          <FiShield className="w-4 h-4 mr-2" />
                        ) : (
                          <FiShieldOff className="w-4 h-4 mr-2" />
                        )}
                        {twoFactorEnabled ? "Enabled" : "Disabled"}
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg space-y-3 sm:space-y-0">
                      <div>
                        <h5 className="font-medium">Double Opt-in Contact Form</h5>
                        <p className="text-gray-600 text-sm">Patient consent management with email verification</p>
                      </div>
                      <button
                        onClick={() => setDoubleOptInEnabled(!doubleOptInEnabled)}
                        className={`px-4 py-2 rounded-lg flex items-center justify-center ${doubleOptInEnabled ? "bg-secondary text-white" : "bg-gray-300 text-gray-700"
                          }`}
                      >
                        <FiMail className="w-4 h-4 mr-2" />
                        {doubleOptInEnabled ? "Enabled" : "Disabled"}
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium mb-4">Direct Debit Authorizations</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300 min-w-max">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="border border-gray-300 px-2 sm:px-4 py-2 text-left text-xs sm:text-sm">Patient Name</th>
                          <th className="border border-gray-300 px-2 sm:px-4 py-2 text-left text-xs sm:text-sm">IBAN</th>
                          <th className="border border-gray-300 px-2 sm:px-4 py-2 text-left text-xs sm:text-sm">Date Authorized</th>
                          <th className="border border-gray-300 px-2 sm:px-4 py-2 text-left text-xs sm:text-sm">Status</th>
                          <th className="border border-gray-300 px-2 sm:px-4 py-2 text-left text-xs sm:text-sm">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {directDebitAuthorizations.map((auth) => (
                          <tr key={auth.id}>
                            <td className="border border-gray-300 px-2 sm:px-4 py-2 text-xs sm:text-sm">{auth.patientName}</td>
                            <td className="border border-gray-300 px-2 sm:px-4 py-2 text-xs sm:text-sm">{auth.iban}</td>
                            <td className="border border-gray-300 px-2 sm:px-4 py-2 text-xs sm:text-sm">{auth.dateAuthorized}</td>
                            <td className="border border-gray-300 px-2 sm:px-4 py-2">
                              <span
                                className={`px-2 py-1 rounded-full text-xs ${auth.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                                  }`}
                              >
                                {auth.status}
                              </span>
                            </td>
                            <td className="border border-gray-300 px-2 sm:px-4 py-2">
                              <div className="flex space-x-1 sm:space-x-2">
                                <button className="text-blue-600 hover:text-blue-800">
                                  <FiEdit className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-800">
                                  <FiTrash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "system" && (
            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="text-xl font-semibold mb-6">System & Backup Settings</h3>

                <div className="mb-8">
                  <h4 className="text-lg font-medium mb-4">Backup Configuration</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="mb-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={backupSettings.autoBackup}
                            onChange={(e) => setBackupSettings({ ...backupSettings, autoBackup: e.target.checked })}
                            className="mr-2"
                          />
                          <span className="font-medium">Enable Auto Backup</span>
                        </label>
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Backup Time</label>
                        <input
                          type="time"
                          value={backupSettings.backupTime}
                          onChange={(e) => setBackupSettings({ ...backupSettings, backupTime: e.target.value })}
                          className="w-full py-2 text-sm pl-4 pr-5 rounded-lg bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Retention Days</label>
                        <input
                          type="number"
                          value={backupSettings.retentionDays}
                          onChange={(e) =>
                            setBackupSettings({ ...backupSettings, retentionDays: Number.parseInt(e.target.value) })
                          }
                          className="w-full py-2 text-sm pl-4 pr-5 rounded-lg bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h5 className="font-medium mb-2">Backup Status</h5>
                        <p className="text-sm text-gray-600 mb-2">
                          Last Backup: {backupSettings.lastBackup || "Never"}
                        </p>
                        <button
                          onClick={handleBackupNow}
                          className="bg-blue-400 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <MdBackup className="w-4 h-4 mr-2" />
                          Backup Now
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleBackupSettingsSave}
                    className="bg-secondary2 text-white px-4 py-2 rounded-lg flex items-center mt-4"
                  >
                    <FiSave className="w-4 h-4 mr-2" />
                    Save Backup Settings
                  </button>
                </div>

                <div>
                  <h4 className="text-lg font-medium mb-4">Offline Availability</h4>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h5 className="font-medium">Offline Mode</h5>
                      <p className="text-gray-600 text-sm">Enable offline functionality for critical operations</p>
                    </div>
                    <button
                      onClick={() => setOfflineMode(!offlineMode)}
                      className={`px-4 py-2 rounded-lg flex items-center ${offlineMode ? "bg-secondary text-white" : "bg-gray-300 text-gray-700"
                        }`}
                    >
                      <MdOfflinePin className="w-4 h-4 mr-2" />
                      {offlineMode ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                  {offlineMode && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-500 mb-2">Offline Features Available:</h5>
                      <ul className="text-sm text-blue-400 space-y-1">
                        <li>• Patient records access</li>
                        <li>• Treatment data entry</li>
                        <li>• Appointment scheduling</li>
                        <li>• Basic reporting</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "offers" && (
            <OffersTab
              offers={offers}
              setShowCreateModal={setShowCreateModal}
              showCreateModal={showCreateModal}
              newOffer={newOffer}
              setNewOffer={setNewOffer}
              handleCreateOffer={handleCreateOffer}
              toggleOfferStatus={toggleOfferStatus}
              deleteOffer={deleteOffer}
            />
          )}

          {activeTab === "profile" && (
            <div className="mt-12 flex justify-center md:justify-end">
              <button
                onClick={handleSave}
                disabled={!isProfileValid || !profileData}
                className={`flex items-center px-8 py-3 rounded-xl shadow-lg font-semibold transition-all duration-300 transform ${isProfileValid && profileData
                    ? "bg-secondary2 text-white hover:shadow-xl hover:-translate-y-1"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>

      <PasswordModal isOpen={isPasswordModalOpen} onClose={closePasswordModal} />

      {showServiceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-4 md:p-6 w-full max-w-md mx-4 md:mx-0">
            <h3 className="text-lg font-semibold mb-4">Add New Service</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Name *</label>
                <input
                  type="text"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  rows="3"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price ($) *</label>
                  <input
                    type="number"
                    value={newService.price}
                    onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (min)</label>
                  <input
                    type="number"
                    value={newService.duration}
                    onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-end space-y-2 md:space-y-0 md:space-x-4 mt-6">
              <button
                onClick={() => setShowServiceModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleServiceCreate}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-secondary2/90"
              >
                Create Service
              </button>
            </div>
          </div>
        </div>
      )}

      {showResourceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add Calendar Resource</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Resource Name *</label>
                <input
                  type="text"
                  value={newResource.name}
                  onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
                <select
                  value={newResource.type}
                  onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="equipment">Equipment</option>
                  <option value="room">Room</option>
                  <option value="staff">Staff</option>
                  <option value="vehicle">Vehicle</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                <input
                  type="number"
                  value={newResource.capacity}
                  onChange={(e) => setNewResource({ ...newResource, capacity: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newResource.description}
                  onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  rows="3"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setShowResourceModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleResourceCreate}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-secondary2/90"
              >
                Create Resource
              </button>
            </div>
          </div>
        </div>
      )}

      {showEmployeeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add Employee</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input
                  type="text"
                  value={newEmployee.name}
                  onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role *</label>
                <select
                  value={newEmployee.role}
                  onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                >
                  <option value="">Select Role</option>
                  <option value="doctor">Doctor</option>
                  <option value="nurse">Nurse</option>
                  <option value="technician">Technician</option>
                  <option value="administrator">Administrator</option>
                  <option value="receptionist">Receptionist</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={newEmployee.email}
                  onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={newEmployee.phone}
                  onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setShowEmployeeModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleEmployeeCreate}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-secondary2/90"
              >
                Create Employee
              </button>
            </div>
          </div>
        </div>
      )}

      {showRoomModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add Room</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Room Name *</label>
                <input
                  type="text"
                  value={newRoom.name}
                  onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                <input
                  type="number"
                  value={newRoom.capacity}
                  onChange={(e) => setNewRoom({ ...newRoom, capacity: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Equipment</label>
                <input
                  type="text"
                  value={newRoom.equipment}
                  onChange={(e) => setNewRoom({ ...newRoom, equipment: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="X-ray machine, examination table, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={newRoom.location}
                  onChange={(e) => setNewRoom({ ...newRoom, location: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="Floor 1, Wing A, etc."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setShowRoomModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleRoomCreate}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-secondary2/90"
              >
                Create Room
              </button>
            </div>
          </div>
        </div>
      )}

      {showTimeSlotModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <h3 className="text-lg font-semibold mb-4">Add Time Slot</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Type *</label>
                <select
                  value={newTimeSlot.serviceType}
                  onChange={(e) => setNewTimeSlot({ ...newTimeSlot, serviceType: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  required
                >
                  <option value="">Select Service Type</option>
                  <option value="consultation">Consultation</option>
                  <option value="examination">Examination</option>
                  <option value="treatment">Treatment</option>
                  <option value="surgery">Surgery</option>
                  <option value="follow-up">Follow-up</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (min) *</label>
                  <input
                    type="number"
                    value={newTimeSlot.duration}
                    onChange={(e) => setNewTimeSlot({ ...newTimeSlot, duration: e.target.value })}
                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                    min="5"
                    step="5"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Buffer Time (min)</label>
                  <input
                    type="number"
                    value={newTimeSlot.bufferTime}
                    onChange={(e) => setNewTimeSlot({ ...newTimeSlot, bufferTime: e.target.value })}
                    className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                    min="0"
                    step="5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Bookings</label>
                <input
                  type="number"
                  value={newTimeSlot.maxBookings}
                  onChange={(e) => setNewTimeSlot({ ...newTimeSlot, maxBookings: e.target.value })}
                  className="w-full py-2 text-sm pl-4 pr-5 rounded-xl bg-primary text-textColor2 outline-none focus:ring-2 focus:ring-secondary"
                  min="1"
                />
              </div>

              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newTimeSlot.isRecurring}
                    onChange={(e) => setNewTimeSlot({ ...newTimeSlot, isRecurring: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="font-medium">Recurring Time Slot</span>
                </label>
              </div>

              {newTimeSlot.isRecurring && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Recurring Days</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <label key={day} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={newTimeSlot.recurringDays.includes(day)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewTimeSlot({
                                ...newTimeSlot,
                                recurringDays: [...newTimeSlot.recurringDays, day],
                              })
                            } else {
                              setNewTimeSlot({
                                ...newTimeSlot,
                                recurringDays: newTimeSlot.recurringDays.filter((d) => d !== day),
                              })
                            }
                          }}
                          className="mr-1"
                        />
                        <span className="text-sm">{day}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setShowTimeSlotModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleTimeSlotCreate}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg hover:bg-secondary2/90"
              >
                Create Time Slot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SettingPage
