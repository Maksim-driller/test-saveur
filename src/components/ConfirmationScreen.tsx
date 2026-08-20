import type { BookingFormData } from '../types/booking';

interface ConfirmationScreenProps {
    data: BookingFormData;
    onReset: () => void;
}

const ConfirmationScreen = ({ data, onReset }: ConfirmationScreenProps) => {
    const formattedDate = new Date(data.date).toLocaleDateString('ru-RU');

    return (
        <div className="card confirmation">
            <div className="confirmationIcon" aria-hidden="true">✓</div>
            <h2 className="formTitle">Бронирование подтверждено</h2>
            <dl className="confirmationList">
                <div className="confirmationRow">
                    <dt>Имя</dt>
                    <dd>{data.name}</dd>
                </div>
                <div className="confirmationRow">
                    <dt>Дата</dt>
                    <dd>{formattedDate}</dd>
                </div>
                <div className="confirmationRow">
                    <dt>Время</dt>
                    <dd>{data.time}</dd>
                </div>
                <div className="confirmationRow">
                    <dt>Гостей</dt>
                    <dd>{data.guests}</dd>
                </div>
            </dl>
            <button type="button" className="submitButton" onClick={onReset}>
                Забронировать ещё
            </button>
        </div>
    );
};

export default ConfirmationScreen;
