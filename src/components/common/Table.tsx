
import type { ReactNode } from "react";
import "./Table.css";

interface TableProps {
    header: string[];
    content: ReactNode[][];
}

const Table = ({ header, content }: TableProps) => {
    return (
        <div className="common-table-wrapper">
            <table className="common-table">
                <thead>
                    <tr>
                        {header.map((item, index) => (
                            <th key={index}>{item}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {content.length === 0 ? (
                        <tr>
                            <td colSpan={header.length} className="common-table-empty">
                                등록된 데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        content.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {row.map((item, colIndex) => (
                                    <td key={colIndex}>{item}</td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
