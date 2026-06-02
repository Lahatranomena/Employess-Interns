import {
    Card,
    CardContent,
    Typography,
    Link,
    Box,
    CircularProgress
} from "@mui/material";

import {
    useRecordContext,
    useGetOne
} from "react-admin";

export const ManagerCard = () => {
    const intern = useRecordContext();

    if (!intern) {
        return (
            <Card>
                <CardContent>
                    <Typography variant="h6" color="textSecondary">
                        Loading intern data...
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    const {
        data: manager,
        isLoading,
        error
    } = useGetOne('employees', { id: intern.managerId });

    if (isLoading) {
        return (
            <Card>
                <CardContent>
                    <Box display="flex" justifyContent="center" alignItems="center" p={3}>
                        <CircularProgress size={30} />
                        <Typography variant="body1" ml={2}>
                            Loading manager information...
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        );
    }

    if (error) {
        return (
            <Card>
                <CardContent>
                    <Typography variant="h6" color="error">
                        Error loading manager
                    </Typography>
                    <Typography variant="body2" color="error">
                        {error.message || "Unable to load manager data. Please try again."}
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    if (!manager) {
        return (
            <Card>
                <CardContent>
                    <Typography variant="body1" color="textSecondary">
                        No manager assigned
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    return (
    <Card 
        sx={{ 
            mt: 2, 
            mb: 2,
            bgcolor: '#756675',
            '&, & .MuiTypography-root, & strong, & .MuiCardContent-root': {
                color: '#000000 !important'
            }
        }}
    >
        <CardContent>
            <Typography variant="h6" gutterBottom color="primary" sx={{ color: '#000 !important' }}>
                Manager Information
            </Typography>

            <Typography variant="body1" sx={{ color: '#000 !important' }}>
                Fullname : {manager.firstname} {manager.lastname}
            </Typography>

            <Typography variant="body1" sx={{ color: '#000 !important' }}>
                Department : {manager.department}
            </Typography>

            <Typography variant="body1" sx={{ color: '#000 !important' }}>
                Email : {' '}
                <Link href={`mailto:${manager.email}`} underline="hover" sx={{ color: '#000 !important' }}>
                    {manager.email}
                </Link>
            </Typography>

            <Typography variant="body1" sx={{ color: '#000 !important' }}>
                Status : {' '}
                <span style={{
                    color: manager.active ? 'green' : 'red',
                    fontWeight: 'bold'
                }}>
                    {manager.active ? ' Active' : ' Inactive'}
                </span>
            </Typography>
        </CardContent>
    </Card>
);
};