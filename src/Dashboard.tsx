import { useGetList } from "react-admin";
import { Card, CardContent, Typography, Grid, Box, CircularProgress } from "@mui/material";

interface StatCardProps {
    title: string;
    value: number;
    color: string;
}

const StatCard = ({ title, value, color }: StatCardProps) => (
    <Card sx={{ height: '100%', backgroundColor: color, color: 'white' }}>
        <CardContent>
            <Typography variant="h6" gutterBottom textAlign="center">
                {title}
            </Typography>
            <Typography variant="h2" textAlign="center" fontWeight="bold">
                {value}
            </Typography>
        </CardContent>
    </Card>
);

export const Dashboard = () => {
    const { total: totalEmployees, isLoading: loading1 } = useGetList('employees', {
        pagination: { page: 1, perPage: 1 }
    });

    const { total: activeEmployees, isLoading: loading2 } = useGetList('employees', {
        filter: { active: true },
        pagination: { page: 1, perPage: 1 }
    });

    const { total: totalInterns, isLoading: loading3 } = useGetList('interns', {
        pagination: { page: 1, perPage: 1 }
    });

    const { total: paidInterns, isLoading: loading4 } = useGetList('interns', {
        filter: { isPaid: true },
        pagination: { page: 1, perPage: 1 }
    });

    const isLoading = loading1 || loading2 || loading3 || loading4;

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
                Dashboard
            </Typography>
            
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard 
                        title="Total Employees" 
                        value={totalEmployees || 0} 
                        color="#5f5663"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard 
                        title="Active Employees" 
                        value={activeEmployees || 0} 
                        color="#5f5663"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard 
                        title="Total Interns" 
                        value={totalInterns || 0} 
                        color="#5f5663"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard 
                        title="Paid Interns" 
                        value={paidInterns || 0} 
                        color="#5f5663"
                    />
                </Grid>
            </Grid>
        </Box>
    );
};