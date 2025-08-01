// App.tsx
import React, { useState, useCallback } from 'react';
import styles from './App.module.scss';

type CompanyType = 'ООО' | 'ИП' | 'ОАО' | 'ЗАО';

interface FormData {
    companyName: string;
    companyType: CompanyType | '';
    campaignName: string;
    campaignType: string;
    targetAudience: string;
    budget: string;
    location: string;
    adText: string;
}

function App() {
    const [formData, setFormData] = useState<FormData>({
        companyName: '',
        companyType: '',
        campaignName: '',
        campaignType: '',
        targetAudience: 'all',
        budget: '',
        location: '',
        adText: ''
    });

    const handleInputChange = useCallback((field: keyof FormData) => {
        return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
            setFormData(prev => ({
                ...prev,
                [field]: e.target.value
            }));
        };
    }, []);

    const companyTypes: CompanyType[] = ['ООО', 'ИП', 'ОАО', 'ЗАО'];
    const campaignTypes = [
        { value: 'display', label: 'Медийная реклама' },
        { value: 'search', label: 'Поисковая реклама' },
        { value: 'video', label: 'Видеореклама' },
        { value: 'social', label: 'Социальные сети' }
    ];

    return (
        <div className={styles.App}>
            {/* Sidebar */}
            <div className={styles.aside}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>🚀</div>
                        <div className={styles.userDetails}>
                            <div className={styles.userName}>Имя фамилия</div>
                            <div className={styles.userRole}>Дом</div>
                        </div>
                    </div>
                </div>

                <nav className={styles.navigation}>
                    <div className={styles.navItem}>
                        <span className={styles.navIcon}>🏠</span>
                        <span>Главная</span>
                    </div>
                    <div className={`${styles.navItem} ${styles.active}`}>
                        <span className={styles.navIcon}>📊</span>
                        <span>Мои кампании</span>
                    </div>
                    <div className={styles.navItem}>
                        <span className={styles.navIcon}>📈</span>
                        <span>Статистика</span>
                    </div>
                    <div className={styles.navItem}>
                        <span className={styles.navIcon}>⚙️</span>
                        <span>Настройки</span>
                    </div>
                </nav>

                <div className={styles.sidebarFooter}>
                    <div className={styles.support}>Поддержка</div>
                    <button className={styles.logoutBtn}>Выйти</button>
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.main}>
                {/* Navigation Bar */}
                <div className={styles.nav}>
                    <div className={styles.breadcrumb}>
                        <span>Мои кампании</span>
                        <span className={styles.separator}>/</span>
                        <span>Создание рекламной кампании</span>
                    </div>
                    <div className={styles.pageTitle}>
                        Добавить рекламную кампанию
                    </div>
                    <div className={styles.navActions}>
                        <button className={styles.deleteBtn}>Удалить</button>
                        <button className={styles.draftBtn}>Сохранить черновик</button>
                        <button className={styles.publishBtn}>Опубликовать</button>
                    </div>
                </div>

                {/* Content Area */}
                <div className={styles.content}>
                    <div className={styles.contentGrid}>
                        {/* Left Column - Form Fields */}
                        <div className={styles.formSection}>
                            {/* Company Name */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Название компании</label>
                                <input
                                    className={styles.input}
                                    type="text"
                                    placeholder="Введите название компании"
                                    value={formData.companyName}
                                    onChange={handleInputChange('companyName')}
                                />
                            </div>

                            {/* Company Type */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Тип компании</label>
                                <select
                                    className={styles.input}
                                    value={formData.companyType}
                                    onChange={handleInputChange('companyType')}
                                >
                                    <option value="">Выберите тип компании</option>
                                    {companyTypes.map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Campaign Name */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Название кампании</label>
                                <input
                                    className={styles.input}
                                    type="text"
                                    placeholder="Введите название кампании"
                                    value={formData.campaignName}
                                    onChange={handleInputChange('campaignName')}
                                />
                            </div>

                            {/* Campaign Type */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Тип кампании</label>
                                <select
                                    className={styles.input}
                                    value={formData.campaignType}
                                    onChange={handleInputChange('campaignType')}
                                >
                                    <option value="">Выберите тип кампании</option>
                                    {campaignTypes.map(type => (
                                        <option key={type.value} value={type.value}>{type.label}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Target Audience */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Целевая аудитория</label>
                                <div className={styles.radioGroup}>
                                    {[
                                        { value: 'all', label: 'Все' },
                                        { value: 'male', label: 'Мужчина' },
                                        { value: 'female', label: 'Женщина' },
                                        { value: 'other', label: 'Другое' }
                                    ].map(option => (
                                        <label key={option.value} className={styles.radioLabel}>
                                            <input
                                                type="radio"
                                                name="targetAudience"
                                                value={option.value}
                                                checked={formData.targetAudience === option.value}
                                                onChange={handleInputChange('targetAudience')}
                                                className={styles.radioInput}
                                            />
                                            {option.label}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Budget */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Бюджет</label>
                                <input
                                    className={styles.input}
                                    type="text"
                                    placeholder="Введите бюджет"
                                    value={formData.budget}
                                    onChange={handleInputChange('budget')}
                                />
                                <small className={styles.budgetInfo}>Доступно: 0 сум</small>
                            </div>

                            {/* Location */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Геолокация</label>
                                <input
                                    className={styles.input}
                                    type="text"
                                    placeholder="Введите геолокацию"
                                    value={formData.location}
                                    onChange={handleInputChange('location')}
                                />
                            </div>
                        </div>

                        {/* Right Column - Ad Content */}
                        <div className={styles.mediaSection}>
                            {/* Ad Text */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Текст объявления</label>
                                <textarea
                                    className={`${styles.input} ${styles.textarea}`}
                                    placeholder="Введите текст объявления"
                                    value={formData.adText}
                                    onChange={handleInputChange('adText')}
                                    rows={6}
                                />
                            </div>

                            {/* Media Upload */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>Добавить медиа</label>
                                <div className={styles.uploadArea}>
                                    <button className={styles.uploadBtn}>Выберите файл</button>
                                    <span className={styles.uploadText}>Файл не выбран</span>
                                </div>
                            </div>

                            {/* Preview */}
                            <div className={styles.company_form}>
                                <label className={styles.label}>👁️ Предварительный просмотр</label>
                                <div className={styles.previewBox}>
                                    {formData.adText || 'Предварительный просмотр появится здесь'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;

/* ===== App.module.scss ===== */