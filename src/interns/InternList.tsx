import {
    List,
    Datagrid,
    TextField,
    BooleanField,
    SelectInput,
    EditButton,
    DeleteButton,
    SearchInput,
    FunctionField
} from "react-admin";
import { Box } from "@mui/material";

import { QuickInternCreate } from "../interns/QuickInternsCreate";

const internFilters = [
    <SearchInput source="q" alwaysOn resettable placeholder="Search intern..." />,
    <SelectInput
        source="department"
        label="Department"
        alwaysOn
        choices={[
            { id: "IT", name: "IT" },
            { id: "Marketing", name: "Marketing" },
            { id: "HR", name: "HR" },
            { id: "Finance", name: "Finance" },
        ]}
    />,
    <SelectInput
        source="isPaid"
        label="Payment status"
        alwaysOn
        choices={[
            { id: true, name: "Paid" },
            { id: false, name: "Unpaid" },
        ]}
    />
];

export const InternList = () => (
    <List filters={internFilters} perPage={5}>
        <Box display="flex" justifyContent="flex-end" mb={2}>
            <QuickInternCreate />
        </Box>
        
        <Datagrid rowClick="show">
            <TextField source="firstname" label="First name" />
            <TextField source="lastname" label="Last name" />
            <TextField source="email" label="Email" />
            <TextField source="department" label="Department" />
            
            <FunctionField
                label="Manager"
                render={record => {
                    const managers: Record<number, string> = {
                        1: "Alice Martin",
                        2: "Bob Dupont",
                        4: "Lahatra Nomena",
                        5: "Sophie Bernard"
                    };
                    return managers[record.managerId] || `Employee #${record.managerId}`;
                }}
            />
            
            <BooleanField source="isPaid" label="Is paid?" />
            
            <FunctionField
                label="Salary"
                render={record => {
                    if (record.isPaid === true && record.salary) {
                        return new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'EUR'
                        }).format(record.salary);
                    }
                    return "—";
                }}
            />
            
            <BooleanField source="active" label="Active" />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);