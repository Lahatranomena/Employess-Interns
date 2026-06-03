import {
    Show,
    SimpleShowLayout,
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

const EmployeeContent = () => {
    const record = useRecordContext();
    
    if (!record) return null;
    
    const employeeId = record.id;

    return (
        <TabbedShowLayout>
            <Tab label="Information">
                <SimpleShowLayout>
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
                </SimpleShowLayout>
            </Tab>

            <Tab label="Active Interns Count">
                <DepartmentStats managerId={employeeId} />
            </Tab>

            <Tab label="All Interns List">
                <InternsByManager managerId={employeeId} />
            </Tab>
        </TabbedShowLayout>
    );
};

export const EmployeeShow = () => {
    return (
        <Show title={<EmployeeShowTitle />} actions={<ShowActions />}>
            <EmployeeContent />
        </Show>
    );
};