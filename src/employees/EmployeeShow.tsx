import {
    Show,
    TextField,
    NumberField,
    BooleanField,
    TopToolbar,
    ListButton,
    EditButton,
    useRecordContext,
    TabbedShowLayout,
    Tab
} from "react-admin";

import { InternsByManager } from "../interns/InternsByManager";
import { DepartmentStats } from "../interns/DepartmentsStats";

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
    if (!record) return "Employee Detail: Loading...";
    return `Employee: ${record.firstname} ${record.lastname}`;
};

export const EmployeeShow = () => {
    const record = useRecordContext();
    const employeeId = record?.id;
    const department = record?.department;

    return (
        <Show title={<EmployeeShowTitle />} actions={<ShowActions />}>
            <TabbedShowLayout>
                <Tab label="Information">
                    <TextField source="firstname" label="First name" />
                    <TextField source="lastname" label="Last name" />
                    <TextField source="email" label="Email" />
                    <TextField source="department" label="Department" />
                    <NumberField 
                        source="salary" 
                        label="Salary"
                        options={{
                            style: "currency",
                            currency: "EUR"
                        }}
                    />
                    <BooleanField source="active" label="Active" />
                </Tab>

                <Tab label="Department Stats">
                    {department && employeeId && (
                        <DepartmentStats 
                            department={department} 
                            currentEmployeeId={employeeId} 
                        />
                    )}
                </Tab>

                <Tab label="Interns">
                    {employeeId && (
                        <InternsByManager managerId={employeeId} /> 
                    )}
                </Tab>
            </TabbedShowLayout>
        </Show>
    );
};