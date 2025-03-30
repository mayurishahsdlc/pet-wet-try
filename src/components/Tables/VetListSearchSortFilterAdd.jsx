import { useState } from "react";
import calendarIcon from "../../images/icon/calendar_icon.svg";
import filterIcon from "../../images/icon/filter_icon.svg";
import searchIcon from "../../images/icon/search_icon.svg";
import plusIcon from "../../images/icon/plus_icon.svg";
import arrowDown from "../../images/icon/arrow_down.svg";

const VetListSearchSortFilterAdd = ({ onSearch, onFilter, onSort, onAdd }) => {
    const [birthday, setBirthday] = useState("");
    const [role, setRole] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [showRoleDropdown, setShowRoleDropdown] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [showAddOptions, setShowAddOptions] = useState(false);

    const roles = ["All", "Vet", "Nurse"];

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
        if (onSearch) {
            onSearch(e.target.value);
        }
    };

    const handleFilter = (selectedRole) => {
        setRole(selectedRole);
        setShowRoleDropdown(false);
        if (onFilter) {
            onFilter(selectedRole);
        }
    };

    const handleSort = () => {
        if (onSort) {
            onSort();
        }
    };

    const handleAdd = () => {
        if (onAdd) {
            onAdd();
        }
    };

    return (
        <div className="flex justify-between items-center  gap-3 my-4">
            <div className="flex gap-3">

                {/* Birthday Search */}
                <div className="relative">
                    <button
                        className="flex items-center text-xs  gap-2 px-4 py-2 rounded-xl text-textsecondary bg-white "
                        onClick={() => setShowCalendar(!showCalendar)}
                    >
                        <img src={calendarIcon} alt="Calendar Icon" />
                        {birthday || "Search Birthday"}
                    </button>
                    {showCalendar && (
                        <input
                            type="date"
                            className="absolute z-30 mt-2 p-2 text-xs border rounded-md shadow bg-white"
                            onChange={(e) => {
                                setBirthday(e.target.value);
                                setShowCalendar(false);
                                handleFilter(e.target.value);
                            }}
                        />
                    )}
                </div>

                {/* Role Filter */}
                <div className="relative">
                    <button
                        className="flex items-center gap-2 text-xs  px-4 py-2 border rounded-xl text-textsecondary bg-white "
                        onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                    >
                        <img src={filterIcon} alt="Filter Icon" className="w-3"/>
                        {role || "Role"}
                        <img src={arrowDown} alt="arrowDown" className="w-3" />
                    </button>
                    {showRoleDropdown && (
                        <ul className="absolute mt-2 w-32 z-30 bg-white border rounded-lg shadow-md">
                            {roles.map((r) => (
                                <li
                                    key={r}
                                    className="px-4 py-2 text-xs hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleFilter(r)}
                                >
                                    {r}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div className="flex gap-3">

                {/* Search Input */}
                <div className="relative flex items-center bg-white rounded-xl w-60">
                    <img src={searchIcon} alt="Search Icon" className="pl-3 w-7" />
                    <input
                        type="text"
                        placeholder="Search Anything"
                        className="pl-3 pr-3 py-2 w-full text-xs rounded-xl outline-none"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>

                {/* Add Employee Button */}
                <button
                    className="ml-auto flex items-center gap-2 text-xs px-4 py-2 bg-buttonPrimary  text-white rounded-xl"
                    // onClick={handleAdd} 
                    onClick={() => setShowAddOptions(!showAddOptions)}
                >
                    <img src={plusIcon} alt="Plus Icon" className="w-3" />
                    Add Employee
                </button>
                {
                    showAddOptions &&
                    <div className="absolute right-5 top-29 z-30 flex flex-col text-xs items-left bg-white shadow-lg rounded-lg">
                        <button className=" px-10 py-2 text-left rounded-lg" onClick={handleAdd} >Add Vet</button>
                        <hr />
                        <button className=" px-10 py-2  text-left rounded-lg">Add Nurse</button>
                    </div>
                }
            </div>
        </div>
    );
};

export default VetListSearchSortFilterAdd;
