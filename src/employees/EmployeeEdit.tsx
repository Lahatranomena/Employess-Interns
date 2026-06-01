import { Edit, SimpleForm, TextInput, SelectInput, NumberInput, BooleanInput, required, minValue, useRecordContext } from "react-admin";

const departmentChoices = [
    { id: "Informatique", name: "Informatique" },
    { id: "Marketing", name: "Marketing" },
    { id: "RH", name: "RH" },
    { id: "Finance", name: "Finance" },
    { id: "IT", name: "IT" },
    { id: "Sales", name: "Sales" },
];

const EmployeeTitle = () => {
    const record = useRecordContext();
    
    if (!record) {
        return "Modifier : Chargement...";
    }
    
    return `Modifier : ${record.firstname} ${record.lastname}`;
};

export const EmployeeEdit = () => {
    return (
        <Edit title={<EmployeeTitle />}>
            <SimpleForm>
                <TextInput source="firstname" validate={[required("Champ obligatoire")]} fullWidth />
                <TextInput source="lastname" validate={[required()]} fullWidth />
                <TextInput source="email" validate={[required()]} fullWidth />
                <SelectInput 
                    source="department" 
                    choices={departmentChoices} 
                    validate={[required()]} 
                    fullWidth 
                />
                <NumberInput 
                    source="salary" 
                    validate={[required(), minValue(1500)]}
                    min={1500}
                    fullWidth 
                />
                <BooleanInput source="active" defaultValue={true} />
            </SimpleForm>
        </Edit>
    );
};