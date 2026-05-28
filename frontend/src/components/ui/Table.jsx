import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const Table = ({ columns, data, loading = false, emptyText = 'No data available' }) => {
  if (loading) return <LoadingSpinner />;
  
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 border border-dashed border-[#1e2030] rounded-2xl bg-black/20">
        <p className="text-[#8892a4] text-sm uppercase tracking-wider">{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#1e2030] shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="py-5 px-6 bg-[#12121a] text-[#00d4ff] font-black uppercase tracking-widest text-[10px] border-b border-[#1e2030]">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-[#080810]/50 backdrop-blur-md">
          {data.map((row, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
              {columns.map((col, j) => (
                <td key={j} className="py-4 px-6 text-sm text-gray-300 group-hover:text-white transition-colors">
                  {col.render ? col.render(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
