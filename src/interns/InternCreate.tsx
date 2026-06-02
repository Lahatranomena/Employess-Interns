import {
    Create,
    SimpleForm,
    TextInput,
    SelectInput,
    BooleanInput,
    NumberInput,
    required,
    email,
    useGetList,
    FormDataConsumer,
    minValue
} from "react-admin";

const departmentChoices = [
    { id: "IT", name: "IT" },
    { id: "Marketing", name: "Marketing" },
    { id: "HR", name: "HR" },
    { id: "Finance", name: "Finance" },
];

export const InternCreate = () => {
    return (
        <Create redirect="list">
            <SimpleForm>
                <TextInput
                    source="firstname"
                    label="Firstname"
                    validate={[required()]}
                    fullWidth
                />

                <TextInput
                    source="lastname"
                    label="Lastname"
                    validate={[required()]}
                    fullWidth
                />

                <TextInput
                    source="email"
                    label="Email"
                    validate={[required(), email()]}
                    fullWidth
                />

                <SelectInput
                    source="department"
                    label="Department"
                    choices={departmentChoices}
                    validate={[required()]}
                    fullWidth
                />

                <FormDataConsumer>
                    {({ formData }) => {
                        const { data: employees, isLoading } = useGetList('employees', {
                            filter: {
                                active: true,                           
                                department: formData.department || ''  
                            },
                            pagination: { page: 1, perPage: 100 },
                            sort: { field: 'firstname', order: 'ASC' }
                        });

                        const managerChoices = employees
                            ? employees.map(emp => ({
                                id: emp.id,
                                name: `${emp.firstname} ${emp.lastname} (${emp.department})`
                            }))
                            : [];

                        return (
                            <SelectInput
                                source="managerId"
                                label="Manager"
                                choices={managerChoices}
                                validate={[required()]}
                                isLoading={isLoading}
                                fullWidth
                                helperText="Only active managers from the same department are shown"
                            />
                        );
                    }}
                </FormDataConsumer>

                <BooleanInput
                    source="isPaid"
                    label="Is paid"
                    defaultValue={false}
                />

                <FormDataConsumer>
                    {({ formData }) =>
                        formData.isPaid === true && (
                            <NumberInput
                                source="salary"
                                label="Salary (€)"
                                validate={[
                                    required('Salary is required for paid interns'),
                                    minValue(500, 'Minimum salary is 500€')
                                ]}
                                min={500}
                                fullWidth
                            />
                        )
                    }
                </FormDataConsumer>

                <BooleanInput
                    source="active"
                    label="Active"
                    defaultValue={true}
                />
            </SimpleForm>
        </Create>
    );
};