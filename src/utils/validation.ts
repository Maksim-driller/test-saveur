import { times } from '../times/times';
import { BookingFormData, BookingFormErrors} from '../types/booking';
export function validatePhone(value: string): string | null  { 
    const digits = value.replace(/\D/g, '');
    if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) { 
        return null; 
    }
    
    return "Введите номер в формате +7XXXXXXXXXX или 8XXXXXXXXXX";
}  

export function validateName(value: string): string | null {
    const name = value.trim(); 
    if (name.length >= 2 ) {
        return null; 
    }
    return "Имя должно содержать не менее 2 символов"; 
} 

export function validateDate(value: string): string | null { 
    const date = new Date(value); 
    if (isNaN(date.getTime())) {
        return "Введите корректную дату"; 
    }
    const today = new Date(); 
    today.setHours(0, 0, 0, 0); 
    if (date < today) { 
        return "Дата не может быть в прошлом"; 
    }
    return null; 
}  

export function validateTime(value: string): string | null {
    const isValidTime = times.includes(value); 
    if (isValidTime) { 
        return null;
    } 
    return "Выберите корректное время"; 
} 

export function validateGuests(value: number): string | null { 
    if (value >= 1 && value <= 12) {
        return null;
    }
    return "Количество гостей должно быть от 1 до 12";  
} 


export function validateForm(data: BookingFormData): BookingFormErrors {
    const errors: BookingFormErrors = {};

    const nameError = validateName(data.name);
    if (nameError) errors.name = nameError;

    const phoneError = validatePhone(data.phone);
    if (phoneError) errors.phone = phoneError;

    const dateError = validateDate(data.date);
    if (dateError) errors.date = dateError;

    const timeError = validateTime(data.time);
    if (timeError) errors.time = timeError;

    const guestsError = validateGuests(data.guests);
    if (guestsError) errors.guests = guestsError;

    return errors;
}
