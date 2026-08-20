import { useState } from 'react';
import type { BookingFormData } from '../types/booking';
import BookingForm from '../components/BookingForm';
import ConfirmationScreen from '../components/ConfirmationScreen';

const Home = () => {
    const [bookingData, setBookingData] = useState<BookingFormData | null>(null);

    return (
        <main className="page">
            <div className="screen" key={bookingData === null ? 'form' : 'confirmation'}>
                {bookingData === null ? (
                    <BookingForm onSuccess={setBookingData} />
                ) : (
                    <ConfirmationScreen data={bookingData} onReset={() => setBookingData(null)} />
                )}
            </div>
        </main>
    );
};

export default Home;
