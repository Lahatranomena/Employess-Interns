import {
    Show,
    SimpleShowLayout,
    TextField,
    BooleanField,
    NumberField,
    ReferenceField,
    TopToolbar,
    ListButton,
    EditButton,
    useRecordContext
} from "react-admin";

const ShowActions = () => {
    const record = useRecordContext();
    return (
        <TopToolbar>
            <ListButton />      
            <EditButton record={record} /> 
        </TopToolbar>
    );
};

const InternShowTitle = () => {
    const record = useRecordContext();
    if (!record) return "Intern Detail: Loading...";
    return `Intern: ${record.firstname} ${record.lastname}`;
};

export const InternShow = () => {
    return (
        <Show title={<InternShowTitle />} actions={<ShowActions />}>
            <SimpleShowLayout>                

                <TextField source="firstname" label="First name" />
                
                <TextField source="lastname" label="Last name" />
                
                <TextField source="email" label="Email" />
                
                <TextField source="department" label="Department" />
                
                <ReferenceField 
                    source="managerId" 
                    reference="employees" 
                    label="Manager"
                    link="show"  
                >
                    <TextField source="firstname" />
                    <TextField source="lastname" />
                </ReferenceField>
                
                <BooleanField source="isPaid" label="Is paid?" />
                
                <NumberField 
                    source="salary" 
                    label="Salary"
                    options={{
                        style: "currency",
                        currency: "EUR"
                    }}
                />
                
                <BooleanField source="active" label="Active" />
                
            </SimpleShowLayout>
        </Show>
    );
};