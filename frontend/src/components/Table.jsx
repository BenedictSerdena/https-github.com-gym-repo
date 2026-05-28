import React from 'react';

const Table = ({ columns, data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full py-12 text-center text-gray-500">
        No records found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 shadow-lg">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="py-4 px-6 bg-black/40 text-brand-blue font-semibold uppercase tracking-wider text-xs border-b border-white/10">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white/[0.02]">
          {data.map((row, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/10 transition-colors">
              {columns.map((col, j) => (
                <td key={j} className="py-4 px-6 text-sm text-gray-300">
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
