import { AgGridReact } from "ag-grid-react";
import { api } from "../api/axios";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

import { useState } from "react";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);


const Testform = () => {

    const [row,setrow] = useState([
        {name: "Shubhashh", age: 24},
        {name: "Vikalp", age: 28}
    ])

    const [columns,setcolumns] = useState([
        {field: "name"},
        {field: "age"}
    ])
  return (
    <>
    <div className="bg-gray-500 " style={{height: 400, width: '100%'}}>
            this is table
    <AgGridReact rowData={row} columnDefs={columns} />
    </div>
    </>
  )
}
export default Testform