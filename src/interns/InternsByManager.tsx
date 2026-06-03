import { useGetList, List, Datagrid, TextField, BooleanField, NumberField, Identifier } from "react-admin";
import { 
    Card, 
    CardContent, 
    Typography, 
    Box, 
    CircularProgress 
} from "@mui/material";

interface InternsByManagerProps {
    managerId: Identifier;  // ← Utiliser Identifier (compatible avec string ou number)
}

export const InternsByManager = ({ managerId }: InternsByManagerProps) => {
    const { 
        data: interns, 
        isLoading, 
        error, 
        total 
    } = useGetList('interns', {
        filter: { 
            managerId: managerId  // Identifier fonctionne avec number et string
        },
        pagination: { page: 1, perPage: 100 },
        sort: { field: 'firstname', order: 'ASC' }
    });

    if (isLoading) {
        return (
            <Card sx={{ mt: 2, mb: 2 }}>
                <CardContent>
                    <Box display="flex" justifyContent="center" alignItems="center" p={3}>
                        <CircularProgress size={30} />
                        <Typography variant="body1" ml={2}>
                            Loading interns list...
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        );
    }

    if (error) {
        return (
            <Card sx={{ mt: 2, mb: 2 }}>
                <CardContent>
                    <Typography variant="h6" color="error">
                        ❌ Error loading interns
                    </Typography>
                    <Typography variant="body2" color="error">
                        {error.message || "Unable to load interns data."}
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    if (!interns || interns.length === 0) {
        return (
            <Card sx={{ mt: 2, mb: 2, backgroundColor: '#f5f5f5' }}>
                <CardContent>
                    <Typography variant="body1" color="textSecondary" textAlign="center">
                        📭 No interns assigned to this manager
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card sx={{ mt: 2, mb: 2 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom color="primary">
                    👨‍🎓 Stagiaires encadrés ({total})
                </Typography>
                
                <List resource="interns" disableSyncWithLocation>
                    <Datagrid data={interns} total={total} rowClick="show">
                        <TextField source="firstname" label="Prénom" />
                        <TextField source="lastname" label="Nom" />
                        <TextField source="email" label="Email" />
                        <TextField source="department" label="Département" />
                        <BooleanField source="isPaid" label="Rémunéré ?" />
                        <NumberField 
                            source="salary" 
                            label="Salaire"
                            options={{
                                style: "currency",
                                currency: "EUR"
                            }}
                        />
                        <BooleanField source="active" label="Actif" />
                    </Datagrid>
                </List>
            </CardContent>
        </Card>
    );
};