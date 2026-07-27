import type { FieldErrorsImpl, UseFormRegister } from 'react-hook-form';
import type { CreateUserParams } from '../types';
export type RegisterFormFieldProps = {
    register: UseFormRegister<CreateUserParams>;
    errors: FieldErrorsImpl<{
        username: string;
        firstName: string;
        lastName: string;
        password: string;
    }>;
    
}