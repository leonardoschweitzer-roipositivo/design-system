import React from 'react';
import './Table.css';

interface TableColumn {
  key: string;
  label: string;
  width?: string;
}

interface TableRow {
  id: string;
  [key: string]: any;
}

interface TableProps {
  columns: TableColumn[];
  rows: TableRow[];
  striped?: boolean;
}

export const Table: React.FC<TableProps> = ({ columns, rows, striped = true }) => {
  return (
    <div className="table-wrapper">
      <table className={`table ${striped ? 'table--striped' : ''}`}>
        <thead className="table__head">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="table__header-cell"
                style={{ width: col.width }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="table__body">
          {rows.map((row) => (
            <tr key={row.id} className="table__row">
              {columns.map((col) => (
                <td key={`${row.id}-${col.key}`} className="table__cell">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
