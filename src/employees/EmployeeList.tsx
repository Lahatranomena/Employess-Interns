import {
    List,
    Datagrid,
    NumberField,
    BooleanField,
    SelectInput,
    EditButton,
    DeleteButton,
    TextField,
    SearchInput
} from "react-admin";
import { QuickStatusToggle } from "./QuickStatusToggle";

const EmployeeFilters = [
    <SearchInput 
        source="q" 
        alwaysOn 
        resettable 
        placeholder="Search employee..." 
    />,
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
    />
];

export const EmployeeList = () => (
    <List filters={EmployeeFilters} perPage={5}>
        <Datagrid rowClick="show">
            <TextField source="firstname" label="First name" />
            <TextField source="lastname" label="Last name" />
            <TextField source="email" label="Email" />
            <TextField source="department" label="Department" />
            <NumberField
                source="salary"
                label="Salary"
                options={{
                    style: "currency",
                    currency: "EUR",
                }}
            />
            <BooleanField source="active" label="Active" />
            <QuickStatusToggle />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);