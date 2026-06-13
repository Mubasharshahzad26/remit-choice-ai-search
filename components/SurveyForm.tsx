import React, { useState } from 'react';

export const SurveyForm: React.FC = () => {
    const [formData, setFormData] = useState({
        overallExperience: '',
        easeOfUse: '',
        likedMost: '',
        improvements: '',
        recommend: '',
        email: '',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = (): boolean => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.overallExperience) newErrors.overallExperience = 'Please rate your overall experience.';
        if (!formData.easeOfUse) newErrors.easeOfUse = 'Please rate the ease of use.';
        if (!formData.recommend) newErrors.recommend = 'This field is required.';
        if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Survey Submitted:', formData);
            setIsSubmitted(true);
        }
    };

    return (
        <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            {isSubmitted ? (
                <div className="text-center py-8">
                    <h2 className="text-2xl font-bold text-primary mb-4">Thank You!</h2>
                    <p className="text-light-text dark:text-dark-text">Your feedback has been submitted successfully.</p>
                </div>
            ) : (
                <>
                    <h2 className="text-2xl font-bold text-center text-light-text dark:text-dark-text mb-2">Share Your Feedback</h2>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary text-center mb-6">Help us improve your experience.</p>
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="overallExperience" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">How was your overall experience?</label>
                                    <select id="overallExperience" name="overallExperience" value={formData.overallExperience} onChange={handleChange} required className="form-input">
                                        <option value="" disabled>Select...</option>
                                        <option value="excellent">Excellent</option>
                                        <option value="good">Good</option>
                                        <option value="average">Average</option>
                                        <option value="poor">Poor</option>
                                    </select>
                                    {errors.overallExperience && <p className="text-red-500 text-xs mt-1">{errors.overallExperience}</p>}
                                </div>
                                <div>
                                    <label htmlFor="easeOfUse" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">How easy was it to use our service?</label>
                                    <select id="easeOfUse" name="easeOfUse" value={formData.easeOfUse} onChange={handleChange} required className="form-input">
                                        <option value="" disabled>Select...</option>
                                        <option value="very_easy">Very Easy</option>
                                        <option value="easy">Easy</option>
                                        <option value="neutral">Neutral</option>
                                        <option value="difficult">Difficult</option>
                                    </select>
                                    {errors.easeOfUse && <p className="text-red-500 text-xs mt-1">{errors.easeOfUse}</p>}
                                </div>
                            </div>
                            <div>
                                <label htmlFor="likedMost" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">What did you like most? (Optional)</label>
                                <textarea id="likedMost" name="likedMost" value={formData.likedMost} onChange={handleChange} rows={3} className="form-input" />
                            </div>
                            <div>
                                <label htmlFor="improvements" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">How can we improve? (Optional)</label>
                                <textarea id="improvements" name="improvements" value={formData.improvements} onChange={handleChange} rows={3} className="form-input" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Would you recommend us to a friend?</label>
                                <div className="flex items-center gap-x-6 mt-2">
                                    <label className="flex items-center gap-x-2 cursor-pointer">
                                        <input type="radio" name="recommend" value="yes" onChange={handleChange} checked={formData.recommend === 'yes'} className="h-4 w-4 border-gray-300 text-primary focus:ring-primary" />
                                        Yes
                                    </label>
                                    <label className="flex items-center gap-x-2 cursor-pointer">
                                        <input type="radio" name="recommend" value="no" onChange={handleChange} checked={formData.recommend === 'no'} className="h-4 w-4 border-gray-300 text-primary focus:ring-primary" />
                                        No
                                    </label>
                                </div>
                                {errors.recommend && <p className="text-red-500 text-xs mt-1">{errors.recommend}</p>}
                            </div>
                             <div>
                                <label htmlFor="survey-email" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Your Email (Optional)</label>
                                <input type="email" id="survey-email" name="email" value={formData.email} onChange={handleChange} placeholder="So we can follow up on your feedback" className="form-input" />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>
                        </div>
                        <div className="mt-8">
                            <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-md font-semibold hover:bg-opacity-90 transition-colors">Submit Feedback</button>
                        </div>
                    </form>
                </>
            )}
        </div>
    );
};
