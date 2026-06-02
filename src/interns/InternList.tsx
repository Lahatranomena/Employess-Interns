import {
    List,
    Datagrid,
    TextField,
    BooleanField,
    FunctionField,
    EditButton,
    DeleteButton,
    SearchInput,
    SelectInput,
    ReferenceField,
    NumberField
} from "react-admin";

const internFilters = [
    <SearchInput
        source="q"
        alwaysOn
        resettable
        placeholder="Search intern by name or email..."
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

export const InternList = () => {
    return (
        <List filters={internFilters}>
            <Datagrid rowClick="show">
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

                <BooleanField source="isPaid" label="Is paid" />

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
    )
}