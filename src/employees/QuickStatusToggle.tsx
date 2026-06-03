import { Button, useUpdate, useNotify, useRefresh, useRecordContext } from "react-admin";
import { useState } from "react";

export const QuickStatusToggle = () => {
    const record = useRecordContext();
    const [isLoading, setIsLoading] = useState(false);
    const notify = useNotify();
    const refresh = useRefresh();
    const [update] = useUpdate();

    if (!record) {
        return null;
    }

    const handleToggle = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsLoading(true);
        
        try {
            const newStatus = !record.active;
            
            await update('employees', {
                id: record.id,
                data: {
                    ...record,        
                    active: newStatus 
                }
            });
            
            notify(
                `${record.firstname} ${record.lastname} ${newStatus ? 'activated' : 'deactivated'}`,
                { type: 'success' }
            );
            
            refresh();
            
        } catch (error) {
            notify('Error updating status', { type: 'error' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            onClick={handleToggle}
            disabled={isLoading}
            sx={{
                backgroundColor: record.active ? '#f44336' : '#4caf50',
                color: 'white',
                '&:hover': {
                    backgroundColor: record.active ? '#d32f2f' : '#388e3c',
                }
            }}
        >
            {record.active ? 'Deactivate' : 'Activate'}
        </Button>
    );
};