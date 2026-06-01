import { Show, SimpleShowLayout, TextField, NumberField, BooleanField, TopToolbar, ListButton, EditButton, useRecordContext } from "react-admin";

const ShowActions = () => {
    const record = useRecordContext();
    
    return (
        <TopToolbar>
            <ListButton />
            <EditButton record={record} />
        </TopToolbar>
    );
};

const EmployeeShowTitle = () => {
    const record = useRecordContext();
    
    if (!record) {
        return "Détail : Chargement...";
    }
    
    return `Détail : ${record.firstname} ${record.lastname}`;
};

export const EmployeeShow = () => {
    return (
        <Show title={<EmployeeShowTitle />} actions={<ShowActions />}>
            <SimpleShowLayout>
                <TextField source="firstname" label="Firstname" />
                <TextField source="lastname" label="Lastname" />
                <TextField source="email" label="Email" />
                <TextField source="department" label="Departement" />
                <NumberField 
                    source="salary" 
                    label="Salary"
                    options={{
                        style: "currency",
                        currency: "EUR",
                    }}
                />
                <BooleanField source="active" label="Active" />
            </SimpleShowLayout>
        </Show>
    );
};