import { useGetList, Identifier } from "react-admin";
import {
    Card,
    CardContent,
    Typography,
    Box,
    CircularProgress
} from "@mui/material";

interface DepartmentStatsProps {
    managerId: Identifier;
}

export const DepartmentStats = ({ managerId }: DepartmentStatsProps) => {
    const {
        data: interns,
        isLoading,
        error
    } = useGetList('interns', {
        filter: {
            managerId: managerId,
            active: true
        },
        pagination: { page: 1, perPage: 100 }
    });

    if (isLoading) {
        return (
            <Card sx={{ mt: 2, mb: 2, backgroundColor: '#e8f5e9' }}>
                <CardContent>
                    <Box display="flex" justifyContent="center" alignItems="center" p={2}>
                        <CircularProgress size={24} />
                        <Typography variant="body1" ml={2}>
                            Loading active interns count...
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
                        Unable to load active interns count
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    const activeInternsCount = interns?.length || 0;

    return (
        <Card sx={{ mt: 2, mb: 2, backgroundColor: '#514c52' }}>
            <CardContent>
                <Typography variant="h6" gutterBottom color="primary">
                    Active Interns Count
                </Typography>

                <Box textAlign="center" p={2}>
                    <Typography variant="h3" color="secondary">
                        {activeInternsCount}
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Active interns managed
                    </Typography>

                    {activeInternsCount === 0 && (
                        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                            No active interns assigned to this manager
                        </Typography>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};