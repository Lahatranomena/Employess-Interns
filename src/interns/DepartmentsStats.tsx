import { useGetList, Identifier } from "react-admin";
import {
    Card,
    CardContent,
    Typography,
    Box,
    CircularProgress
} from "@mui/material";

interface DepartmentStatsProps {
    department: string;
    currentEmployeeId: Identifier;
}

export const DepartmentStats = ({
    department,
    currentEmployeeId
}: DepartmentStatsProps) => {
    const {
        data: employees,
        isLoading,
        error
    } = useGetList('employees', {
        filter: {
            department: department,
            active: true
        },
        pagination: { page: 1, perPage: 100 },
        sort: { field: 'id', order: 'ASC' }
    });

    if (isLoading) {
        return (
            <Card sx={{ mt: 2, mb: 2, backgroundColor: '#e8f5e9' }}>
                <CardContent>
                    <Box display="flex" justifyContent="center" alignItems="center" p={2}>
                        <CircularProgress size={24} />
                        <Typography variant="body1" ml={2}>
                            Loading department statistics...
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        );
    }

    if (error) {
        return (
            <Card sx={{ mt: 2, mb: 2, backgroundColor: '#e8f5e9' }}>
                <CardContent>
                    <Typography variant="body2" color="error">
                        Unable to load department stats
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    const colleaguesCount = employees?.filter(emp => String(emp.id) !== String(currentEmployeeId)).length || 0;

    return (
        <Card sx={{ mt: 2, mb: 2, backgroundColor: '#e8f5e9' }}>
            <CardContent>
                <Typography variant="h6" gutterBottom color="primary">
                    Department Statistics
                </Typography>

                <Box textAlign="center" p={2}>
                    <Typography variant="h3" color="secondary">
                        {colleaguesCount}
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Active colleagues in {department}
                    </Typography>

                    {colleaguesCount === 0 && (
                        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                            You are the only active employee in this department
                        </Typography>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};