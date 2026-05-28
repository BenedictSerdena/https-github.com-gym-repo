import React, { useState, useEffect } from 'react';
import axios from '../axios';
import Table from '../components/Table';
import { Plus } from 'lucide-react';

const FacilityList = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/facilities')
      .then(res => setFacilities(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Facility Name', accessor: 'name', render: (row) => <span className="font-medium text-white tracking-wide">{row.name}</span> },
    { header: 'Type', render: (row) => (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-blue/10 text-brand-blue border border-brand-blue/20 uppercase tracking-wider">
        {row.type.replace('_', ' ')}
      </span>
    )},
    { header: 'Capacity', accessor: 'capacity' },
    { header: 'Status', render: (row) => (
      row.is_active 
        ? <span className="text-brand-green flex items-center gap-2"><div className="w-2 h-2 bg-brand-green rounded-full animate-pulse"/> Active</span>
        : <span className="text-red-400 flex items-center gap-2"><div className="w-2 h-2 bg-red-400 rounded-full"/> Maintenance</span>
    )},
    { header: 'Actions', render: () => <button className="text-brand-blue hover:text-brand-green transition-colors text-sm font-semibold">EDIT</button> }
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Facilities</h2>
          <p className="text-gray-400 text-sm mt-1">Manage activity areas and capacities</p>
        </div>
        <button className="bg-brand-blue hover:bg-brand-blue/80 text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all">
          <Plus size={18} /> New Facility
        </button>
      </div>

      <div className="glass-panel p-2">
        <Table columns={columns} data={facilities} isLoading={loading} />
      </div>
    </div>
  );
};

export default FacilityList;
