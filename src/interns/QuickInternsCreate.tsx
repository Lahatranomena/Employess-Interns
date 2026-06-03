import { useState } from "react";
import {
    SimpleForm,
    TextInput,
    SelectInput,
    required,
    useCreate,
    useNotify,
    useRefresh,
    useGetList
} from "react-admin";
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress
} from "@mui/material";

export const QuickInternCreate = () => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        managerId: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const notify = useNotify();
    const refresh = useRefresh();

    const { data: managers, isLoading: managersLoading } = useGetList('employees', {
        filter: { active: true },
        pagination: { page: 1, perPage: 100 },
        sort: { field: 'firstname', order: 'ASC' }
    });

    const [create] = useCreate();

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setFormData({ firstname: '', lastname: '', managerId: '' });
    };

    const handleSubmit = async () => {
        if (!formData.firstname || !formData.lastname || !formData.managerId) {
            notify('Please fill all required fields', { type: 'warning' });
            return;
        }

        setIsLoading(true);

        try {
            const selectedManager = managers?.find(m => m.id === parseInt(formData.managerId));
            
            await create('interns', {
                data: {
                    firstname: formData.firstname,
                    lastname: formData.lastname,
                    email: `${formData.firstname.toLowerCase()}.${formData.lastname.toLowerCase()}@intern.com`,
                    department: selectedManager?.department || '',
                    managerId: parseInt(formData.managerId),
                    isPaid: false,
                    salary: null,
                    active: true
                }
            });

            notify('Intern created successfully!', { type: 'success' });
            refresh();
            handleClose();

        } catch (error) {
            notify('Error creating intern. Please try again.', { type: 'error' });
        } finally {
            setIsLoading(false);
        }
    };

    const managerChoices = managers?.map(m => ({
        id: m.id,
        name: `${m.firstname} ${m.lastname} (${m.department})`
    })) || [];

    return (
        <>
            <Button
                variant="contained"
                onClick={handleOpen}
                sx={{
                    backgroundColor: '#4caf50',
                    color: 'white',
                    '&:hover': { backgroundColor: '#388e3c' }
                }}
            >
                Quick Add Intern
            </Button>
            
            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>Quick Add Intern</DialogTitle>
                <DialogContent>
                    {managersLoading ? (
                        <CircularProgress />
                    ) : (
                        <SimpleForm toolbar={false} sx={{ mt: 2 }}>
                            <TextInput
                                source="firstname"
                                label="First name"
                                fullWidth
                                validate={[required()]}
                                onChange={(e) => setFormData({ ...formData, firstname: e.target.value })}
                            />
                            <TextInput
                                source="lastname"
                                label="Last name"
                                fullWidth
                                validate={[required()]}
                                onChange={(e) => setFormData({ ...formData, lastname: e.target.value })}
                            />
                            <SelectInput
                                source="managerId"
                                label="Manager"
                                choices={managerChoices}
                                fullWidth
                                validate={[required()]}
                                onChange={(e) => setFormData({ ...formData, managerId: e.target.value })}
                            />
                        </SimpleForm>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={isLoading || managersLoading}
                        variant="contained"
                        sx={{ backgroundColor: '#4caf50', color: 'white' }}
                    >
                        Create
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};