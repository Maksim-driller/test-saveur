import { useState, useEffect, useRef } from 'react';
import type { BookingFormData, BookingFormErrors, BookingStatus } from '../types/booking';
import { times } from '../times/times';
import {
    validateForm,
    validateName,
    validatePhone,
    validateDate,
    validateTime,
    validateGuests,
} from '../utils/validation';

interface BookingFormProps {
    onSuccess: (data: BookingFormData) => void;
}

const BookingForm = ({ onSuccess }: BookingFormProps) => {
    const [formData, setFormData] = useState<BookingFormData>({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: 1,
    });
    const [errors, setErrors] = useState<BookingFormErrors>({});
    const [status, setStatus] = useState<BookingStatus>('idle');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, name: e.target.value });
    };

const handleNameBlur = () => {
    setErrors((prev) => ({ ...prev, name: validateName(formData.name) ?? undefined }));
};
const handlePhoneBlur = () => {
    setErrors((prev) => ({ ...prev, phone: validatePhone(formData.phone) ?? undefined }));
};
const handleDateBlur = () => {
    setErrors((prev) => ({ ...prev, date: validateDate(formData.date) ?? undefined }));
};
const handleTimeBlur = () => {
    setErrors((prev) => ({ ...prev, time: validateTime(formData.time) ?? undefined }));
};
const handleGuestsBlur = () => {
    setErrors((prev) => ({ ...prev, guests: validateGuests(formData.guests) ?? undefined }));
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
    return;
    }

    setStatus('loading');

    timeoutRef.current = setTimeout(() => {
    setStatus('success');
    onSuccess(formData);
    }, 1500);
};

    return (
        <form className="card" onSubmit={handleSubmit} noValidate>
        <h2 className="formTitle">Бронирование стола</h2>

        <div className="formGroup">
        <label htmlFor="name">Имя гостя</label>
        <input
            id="name"
            type="text"
            value={formData.name}
            onChange={handleNameChange}
            onBlur={handleNameBlur}
            className={errors.name ? 'inputError' : ''}
        />
        {errors.name && <span className="errorText">{errors.name}</span>}
        </div>

        <div className="formGroup">
        <label htmlFor="phone">Телефон</label>
        <input
            id="phone"
            type="text"
            placeholder="+7XXXXXXXXXX"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            onBlur={handlePhoneBlur}
            className={errors.phone ? 'inputError' : ''}
        />
        {errors.phone && <span className="errorText">{errors.phone}</span>}
        </div>

        <div className="formGroup">
        <label htmlFor="date">Дата</label>
        <input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            onBlur={handleDateBlur}
            className={errors.date ? 'inputError' : ''}
        />
        {errors.date && <span className="errorText">{errors.date}</span>}
        </div>

        <div className="formGroup">
        <label htmlFor="time">Время</label>
        <select
            id="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            onBlur={handleTimeBlur}
            className={errors.time ? 'inputError' : ''}
        >
        <option value="">Выберите время</option>
        {times.map((t) => (
        <option key={t} value={t}>{t}</option>
        ))}
        </select>
        {errors.time && <span className="errorText">{errors.time}</span>}
        </div>

        <div className="formGroup">
        <label htmlFor="guests">Количество гостей</label>
        <input
            id="guests"
            type="number"
            min={1}
            max={12}
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
            onBlur={handleGuestsBlur}
            className={errors.guests ? 'inputError' : ''}
        />
        {errors.guests && <span className="errorText">{errors.guests}</span>}
        </div>

        <button type="submit" className="submitButton" disabled={status === 'loading'}>
            {status === 'loading' && <span className="spinner" aria-hidden="true" />}
            {status === 'loading' ? 'Бронирую...' : 'Забронировать'}
        </button>
        </form>
    );
};

export default BookingForm;
