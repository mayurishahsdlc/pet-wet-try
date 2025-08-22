


import React, { useEffect, useState } from 'react';
import TableProvider from "../components/Tables/TableProvider";
import PaginationProvider from "../components/Tables/PaginationProvider";
import PetListSortFilterSearchAdd from "../components/Tables/PetListSortFilterSearchAdd";
import { useNavigate } from 'react-router-dom';
import { apiGET } from '../utils/apiHelper';
import { useSelector } from 'react-redux';
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import duration from "dayjs/plugin/duration";

dayjs.extend(relativeTime);
dayjs.extend(duration);

const PatientManagement = () => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    console.log(user);
    console.log(user?.hospitalDetails);
    console.log(user?.hospitalDetails?._id);


    const columnNames = [
        { key: "fitpezPetId", name: "Fitpez Pet ID" },
        { key: "petId", name: "Pet ID" },
        { key: "name", name: "Pet Name" },
        { key: "species", name: "Species" },
        { key: "ownername", name: "Owner Name" },
        { key: "email", name: "Email" },
        { key: "contact", name: "Contact Number" },
        { key: "address", name: "Address" },
        { key: "entryBy", name: "Entry By" },
        { key: "history", name: "Treatment History" },
        { key: "documentArchive", name: "Document Archive" },
        { key: "edit", name: "Edit" },
    ];

    const [petPatientsList, setPetPatientsList] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDateRange, setSelectedDateRange] = useState(null);
    const [selectedSpecies, setSelectedSpecies] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [loading, setLoading] = useState(false);

    const formatFullName = (userDetails) => {
        const firstName = userDetails?.firstName?.trim();
        const surName = userDetails?.surName?.trim();
        return [surName, firstName].filter(Boolean).join(' ') || '-';
    };

    const fetchPetPatients = async (hospitalId) => {
        console.log(hospitalId);
        
        try {
            setLoading(true);

            let url = `/user/get-all-user-for-admin/?limit=${itemsPerPage}&page=${currentPage}`;
            if (hospitalId) url += `&hospitalId=${hospitalId}`;
            if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
            if (selectedSpecies && selectedSpecies !== "All Species") url += `&species=${encodeURIComponent(selectedSpecies)}`;
            if (selectedDateRange?.start && selectedDateRange?.end) {
                url += `&fromDate=${dayjs(selectedDateRange.start).toISOString()}`;
                url += `&toDate=${dayjs(selectedDateRange.end).toISOString()}`;
            }
            console.log("Selected Date Range:", selectedDateRange);


            const response = await apiGET(url);


            if (response.data.code === 200) {
                console.log("API Response:", response.data.code);

                const { patients, pagination } = response.data.data.data;

                console.log("Pagination Info:", pagination);

                console.log("API Response:", patients);

                setPetPatientsList(patients);
                setTotalItems(pagination?.totalResults || 0);
                setTotalPages(pagination?.totalPages || 1);
                setCurrentPage(pagination?.currentPage || 1);
                setItemsPerPage(pagination?.limit || 10);
            }
        } catch (error) {
            console.error("Error fetching patient list:", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let hospitalId = ""
        if (user?.role === 'admin') {
            hospitalId = user?.hospitalDetails?._id
        }
        if (user?.role === 'vet') {
            hospitalId = user?.hospitalId
        }
        console.log(hospitalId);
        
        if (hospitalId) {
            fetchPetPatients(hospitalId);
        }
    }, [currentPage, searchQuery, selectedSpecies, selectedDateRange]);

    const handleSearch = (query) => {
        setSearchQuery(query);
        setCurrentPage(1);
    };

    const handleFilterByDateRange = (dateRange) => {
        setSelectedDateRange(dateRange);
        setCurrentPage(1);
    };

    const handleFilterBySpecies = (species) => {
        setSelectedSpecies(species);
        setCurrentPage(1);
    };

    const handlePageChange = (newPage) => {
        if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    console.log(petPatientsList);


    const tableData = petPatientsList?.map((petPatient) => ({
        fitpezPetId: petPatient?._id,
        name: petPatient?.petName || '-',
        species: petPatient?.petType || '-',
        petId: petPatient?.patientId || '-',
        ownername: petPatient?.owner?.username || '-',
        email: petPatient?.owner?.email || '-',
        contact: petPatient?.owner?.mobileNumber || '-',
        address: petPatient?.owner?.address || '-',
        entryBy: petPatient?.type === 'imported_patient' ? 'Imported Patient' : petPatient?.type === 'created_patient' ? "Created Patient" : petPatient?.type === 'mobile_app_user' ? 'Mobile App User' : "",
    }));

    return (
        <div className='px-[20px]'>
            <PetListSortFilterSearchAdd
                onSearch={handleSearch}
                onFilterByDateRange={handleFilterByDateRange}
                onFilterBySpecies={handleFilterBySpecies}
                onAdd={() => navigate("/pet-patients/add")}
            />
            {loading ? (
                <div>Loading Patients...</div>
            ) : (
                <>
                    <TableProvider
                        tableName="petlist"
                        columnNames={columnNames}
                        tableData={tableData}
                    />

                    <PaginationProvider
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={totalItems}
                        itemsPerPage={itemsPerPage}
                        onPageChange={handlePageChange}
                        tableName="petlist"
                    />
                </>
            )
            }
        </div>
    );
};

export default PatientManagement;








