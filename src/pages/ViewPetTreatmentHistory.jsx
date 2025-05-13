import React from 'react'
import { apiGET, apiPOST } from '../utils/apiHelper';
import { useParams } from 'react-router-dom';


const ViewPetTreatmentHistory = () => {

    const { id } = useParams();
    console.log(id);
    const getEmployeeList = async () => {
        try {
            const response = await apiGET(`/treatment/get-treatment-by-admin/${id}`);
            if (response.status == 200) {
                // setEmployeeList(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching file details:', error.message);
        }
    };

    return (
        <div>
            jahsdfghasftycf
        </div>
    )
}

export default ViewPetTreatmentHistory
