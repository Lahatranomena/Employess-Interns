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

const EmployeeFilters = [
    <SearchInput 
        source="q" 
        alwaysOn 
        resettable 
        placeholder="Search employees" 
    />,
    <SelectInput
        source="department"     
        label="Departement"
        alwaysOn
        choices={[
            { id: "Informatique", name: "Informatique" },
            { id: "Marketing", name: "Marketing" },
            { id: "RH", name: "RH" },
            { id: "Finance", name: "Finance" },
            { id: "IT", name: "IT" },        
            { id: "Sales", name: "Sales" },  
        ]}
    />
];

export const EmployeeList = () => (
    <List filters={EmployeeFilters} perPage={5}>
        <Datagrid rowClick="show">
            <TextField source="firstname" />  
            <TextField source="lastname" />    
            <TextField source="email" />      
            <TextField source="department" /> 
            <NumberField
                source="salary"         
                options={{
                    style: "currency",
                    currency: "EUR",
                }}
            />
            <BooleanField source="active" /> 
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);