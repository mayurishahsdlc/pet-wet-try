import React, { useEffect, useState } from 'react';
import TableProvider from "../components/Tables/TableProvider";
import PaginationProvider from "../components/Tables/PaginationProvider";
import { useNavigate } from 'react-router-dom';
import { apiGET } from '../utils/apiHelper';
import { useSelector } from 'react-redux';
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import duration from "dayjs/plugin/duration";
import PetListSortFilterSearch from '../components/Tables/PetListSortFilterSearch';

dayjs.extend(relativeTime);
dayjs.extend(duration);

const PetList = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const columnNames = [
    { key: "fitpezPetId", name: "Fitpez Pet ID" },
    { key: "name", name: "Pet Name" },
    { key: "species", name: "Species" },
    { key: "ownername", name: "Owner Name" },
    { key: "history", name: "Treatment History" },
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
    try {

      if (!hospitalId) return console.error("Hospital ID is not available");
      setLoading(true);

      let url = `/doctor-appointment/get-all-patient-by-hospital/${hospitalId}?limit=${itemsPerPage}&page=${currentPage}`;
      if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
      if (selectedSpecies && selectedSpecies !== "All Species") url += `&species=${encodeURIComponent(selectedSpecies)}`;
      if (selectedDateRange?.start && selectedDateRange?.end) {
        url += `&fromDate=${dayjs(selectedDateRange.start).toISOString()}`;
        url += `&toDate=${dayjs(selectedDateRange.end).toISOString()}`;
      }

      const response = await apiGET(url);
      if (response.status === 200) {
        const { patients, pagination } = response.data.data;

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

    let hospitalId = "";

    if (user?.role === "admin") {
      hospitalId = user?.hospitalDetails?._id;
    }
    else if (user?.role === "vet") {
      hospitalId = user?.hospitalId
    }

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

  const tableData = petPatientsList?.map((petPatient) => ({
    fitpezPetId: petPatient?.petId,
    name: petPatient?.petDetail?.petName || '-',
    species: petPatient?.petDetail?.petType || '-',
    petId: petPatient?.petId,
    ownername: formatFullName(petPatient?.petOwner),
    history: (
      <button
        onClick={() => navigate(`/treatment-history/${petPatient?.petId}`)}
        className='text-[#4F46E5] text-[14px] font-[500]'
      >
        View Treatment History
      </button>
    ),
  }));

  return (
    <div className='px-[20px]'>
      <PetListSortFilterSearch
        onSearch={handleSearch}
        onFilterByDateRange={handleFilterByDateRange}
        onFilterBySpecies={handleFilterBySpecies}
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

export default PetList;








