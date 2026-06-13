import React, { useState, useEffect } from 'react';
import { CloseIcon } from './Icons';
import { LEAD_FORM_COUNTRIES } from '../constants';

interface LeadFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
}

const LeadFormModal: React.FC<LeadFormModalProps> = ({ 
    isOpen, 
    onClose,
    title = "Join Our Community",
    description = "Enter your details below to get started." 
}) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        profession: '',
        gender: '',
        country: '',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        // Reset form on close or when opening
        if (isOpen) {
             setFormData({ name: '', email: '', address: '', profession: '', gender: '', country: '' });
             setErrors({});
             setIsSubmitted(false);
        }
    }, [isOpen]);

    const validate = (): boolean => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required.';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required.';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Invalid email address.';
        }
        if (!formData.address.trim()) newErrors.address = 'Address is required.';
        if (!formData.profession.trim()) newErrors.profession = 'Profession is required.';
        if (!formData.gender) newErrors.gender = 'Please select a gender.';
        if (!formData.country) newErrors.country = 'Please select a country.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form Submitted:', formData);
            setIsSubmitted(true);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" aria-modal="true" role="dialog">
            <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-2xl p-6 sm:p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text transition-colors" aria-label="Close form">
                    <CloseIcon className="w-6 h-6" />
                </button>

                {isSubmitted ? (
                    <div className="text-center py-8">
                        <h2 className="text-2xl font-bold text-primary mb-4">Thank You!</h2>
                        <p className="text-light-text dark:text-dark-text">Your information has been submitted successfully.</p>
                        <button onClick={onClose} className="mt-6 px-6 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-colors">Close</button>
                    </div>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-2">{title}</h2>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">{description}</p>
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Full Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="form-input" />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Email Address</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <label htmlFor="address" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Address</label>
                                    <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} required className="form-input" />
                                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                                </div>
                                <div>
                                    <label htmlFor="profession" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Profession</label>
                                    <input type="text" id="profession" name="profession" value={formData.profession} onChange={handleChange} required className="form-input" />
                                    {errors.profession && <p className="text-red-500 text-xs mt-1">{errors.profession}</p>}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="gender" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Gender</label>
                                        <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required className="form-input">
                                            <option value="" disabled>Select...</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                            <option value="prefer_not_to_say">Prefer not to say</option>
                                        </select>
                                        {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="country" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Country</label>
                                        <select id="country" name="country" value={formData.country} onChange={handleChange} required className="form-input">
                                            <option value="" disabled>Select...</option>
                                            {LEAD_FORM_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                        {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8">
                                <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-md font-semibold hover:bg-opacity-90 transition-colors">Submit</button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default LeadFormModal;