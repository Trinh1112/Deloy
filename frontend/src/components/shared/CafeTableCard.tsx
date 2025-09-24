// src/components/shared/CafeTableCard.tsx
import React, { useState } from 'react';
import { CafeTableDto, TableStatus } from '../../types/cafeTable.types';
import { useAuth } from '../../contexts/AuthContext'; // To check auth status and user ID
import { cafeTableService } from '../../features/cafeTables/services/cafeTable.service'; // Service for booking/cancelling
import Card from '../ui/Card'; // Reusable Card component
import Button from '../ui/Button'; // Reusable Button component
import LoadingSpinner from './LoadingSpinner'; // Loading indicator

interface CafeTableCardProps {
  table: CafeTableDto;
  onTableUpdate: (updatedTable: CafeTableDto) => void; // Callback to update list state after booking/cancelling
  onError: (errorMessage: string) => void; // Callback to show errors
}

const CafeTableCard: React.FC<CafeTableCardProps> = ({ table, onTableUpdate, onError }) => {
  const { isAuthenticated, user } = useAuth(); // Get auth state and user info
  const [isLoading, setIsLoading] = useState(false);

  const isBookedByCurrentUser = isAuthenticated() && table.bookedByUserId === user?.id;

  const handleBook = async () => {
    if (!isAuthenticated()) {
      onError("Please log in to book a table.");
      // Consider redirecting to login: navigate('/login', { state: { from: location } });
      return;
    }
    if (table.status !== TableStatus.AVAILABLE) {
        onError(`Table ${table.name} is not available for booking.`);
        return;
    }

    setIsLoading(true);
    onError(""); // Clear previous errors
    try {
      const updatedTable = await cafeTableService.bookTable(table.id);
      onTableUpdate(updatedTable); // Update the state in the parent list component
    } catch (err: any) {
       console.error("Booking failed:", err);
       onError(err?.message || `Failed to book table ${table.name}. It might have been booked already.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!isAuthenticated() || !isBookedByCurrentUser) {
       onError("You can only cancel your own bookings.");
       return;
    }
     if (table.status !== TableStatus.BOOKED) {
        // This case shouldn't ideally happen if UI is correct, but good to check
        onError(`Table ${table.name} is not currently booked.`);
        return;
    }

    setIsLoading(true);
    onError(""); // Clear previous errors
    try {
      const updatedTable = await cafeTableService.cancelMyBooking(table.id);
      onTableUpdate(updatedTable); // Update the state in the parent list component
    } catch (err: any) {
        console.error("Cancellation failed:", err);
        onError(err?.message || `Failed to cancel booking for table ${table.name}.`);
    } finally {
      setIsLoading(false);
    }
  };

  const statusColor = table.status === TableStatus.AVAILABLE ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  const statusBgColor = table.status === TableStatus.AVAILABLE ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900';

  return (
    <Card className="flex flex-col h-full" data-testid={`table-card-${table.id}`}>
      <div className="flex-grow"> {/* Make content area grow */}
        <div className="flex justify-between items-center mb-2">
           <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{table.name}</h3>
           <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusColor} ${statusBgColor}`}>
             {table.status}
           </span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Capacity: {table.capacity}</p>
        {table.status === TableStatus.BOOKED && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
                Booked by: {isBookedByCurrentUser ? 'You' : (table.bookedByUsername || 'Someone')}
                {/* Only show 'Someone' if username isn't provided or user isn't current */}
            </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        {isLoading ? (
             <div className='text-center'> <LoadingSpinner size='sm' /> </div>
        ) : (
            <>
            {/* Show Book button only if available and user is logged in */}
            {table.status === TableStatus.AVAILABLE && isAuthenticated() && (
                <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={handleBook}
                disabled={isLoading}
                data-testid={`book-button-${table.id}`}
                >
                Book Now
                </Button>
            )}

             {/* Show Book button (disabled) only if available and user is NOT logged in */}
             {table.status === TableStatus.AVAILABLE && !isAuthenticated() && (
                <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={handleBook} // Still calls handler which checks auth
                disabled={isLoading} // Technically not loading, but functionally disabled
                 title="Please log in to book" // Tooltip
                >
                Book Now (Login Required)
                </Button>
            )}


            {/* Show Cancel button only if booked by the current logged-in user */}
            {table.status === TableStatus.BOOKED && isBookedByCurrentUser && (
                <Button
                variant="danger"
                size="sm"
                className="w-full"
                onClick={handleCancel}
                disabled={isLoading}
                 data-testid={`cancel-button-${table.id}`}
                >
                Cancel My Booking
                </Button>
            )}

            {/* Optional: Show something if booked by someone else? Or just the status is enough. */}
             {table.status === TableStatus.BOOKED && !isBookedByCurrentUser && isAuthenticated() && (
                <p className="text-center text-sm text-gray-500 dark:text-gray-400 italic">Booked by another user</p>
             )}
              {table.status === TableStatus.BOOKED && !isAuthenticated() && (
                 <p className="text-center text-sm text-gray-500 dark:text-gray-400 italic">Currently Booked</p>
             )}
            </>
        )}
      </div>
    </Card>
  );
};

export default CafeTableCard;