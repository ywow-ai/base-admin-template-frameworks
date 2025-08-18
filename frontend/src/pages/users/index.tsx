import { fakeApi } from "@/services/fake-api";
import { useEffect, useState, type FC } from "react";
import {
  useReactTable,
  createColumnHelper,
  getCoreRowModel,
} from "@tanstack/react-table";

type User = {
  id: number;
  email: string;
  username: string;
  name: { firstname: string; lastname: string };
  phone: string;
};

const Users: FC = () => {
  const [data, setData] = useState<User[]>([]);

  useEffect(() => {
    fakeApi.get<User[]>("/users").then((res) => {
      setData(res.data);
    });
  }, []);

  const columnHelper = createColumnHelper<User>();

  const columns = [
    columnHelper.accessor("id", { header: "ID" }),
    columnHelper.accessor("name.firstname", { header: "First Name" }),
    columnHelper.accessor("name.lastname", { header: "Last Name" }),
    columnHelper.accessor("email", { header: "Email" }),
    columnHelper.accessor("username", { header: "Username" }),
    columnHelper.accessor("phone", { header: "Phone" }),
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="gap-4">
      <span className="font-semibold">Users</span>
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : header.column.columnDef.header?.toString()}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{cell.getValue() as string}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
