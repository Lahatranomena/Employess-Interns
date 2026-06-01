import { Create, SimpleForm, TextInput, SelectInput, NumberInput, BooleanInput, required, minValue, email } from "react-admin";

const departmentChoices = [
    { id: "IT", name: "IT" },
    { id: "HR", name: "Ressources Humaines" },
    { id: "Marketing", name: "Marketing" },
    { id: "Sales", name: "Ventes" },
    { id: "Finance", name: "Finance" },
];

export const EmployeeCreate = () => {
    return (
        <Create redirect="list">
            <SimpleForm>
                <TextInput source="firstname" validate={[required()]} fullWidth />
                <TextInput source="lastname" validate={[required()]} fullWidth />
                <TextInput source="email" validate={[required(), email()]} fullWidth />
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
        </Create>
    );
};
