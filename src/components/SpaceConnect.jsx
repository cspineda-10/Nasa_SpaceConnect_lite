import React, { useState } from 'react';
import {
    Building2,
    Rocket,
    ChevronRight,
    Check,
    Upload,
    ArrowLeft,
    FileText,
    Sparkles,
    Shield,
    Users,
    Globe
} from 'lucide-react';

import {
    documentTypes,
    participantTypes,
    nationalities,
    institutions,
    countries,
    academicPrograms,
    unadZones,
    interests,
    initialFormData
} from '../constants/formData';

const SpaceConnect = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [formData, setFormData] = useState(initialFormData);

    const [showCustomInstitution, setShowCustomInstitution] = useState(false);
    const [showCustomNationality, setShowCustomNationality] = useState(false);
    const [showCustomCountry, setShowCustomCountry] = useState(false);
    const [showCustomProgram, setShowCustomProgram] = useState(false);
    const [institutionalEmailError, setInstitutionalEmailError] = useState('');

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleDocumentChange = (e) => {
        const value = e.target.value;
        if (value === '' || /^\d+$/.test(value)) {
            setFormData(prev => ({ ...prev, documentNumber: value }));
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));

        if (name === 'institutionalEmail') {
            if (value && !validateEmail(value)) {
                setInstitutionalEmailError('Por favor ingresa un correo electrónico válido');
            } else {
                setInstitutionalEmailError('');
            }
        }

        if (name === 'institution') {
            setShowCustomInstitution(value === 'Otra');
            if (value !== 'Otra') {
                setFormData(prev => ({ ...prev, customInstitution: '' }));
            }
        }

        if (name === 'nationality') {
            setShowCustomNationality(value === 'Otra');
            if (value !== 'Otra') {
                setFormData(prev => ({ ...prev, customNationality: '' }));
            }
        }

        if (name === 'institutionCountry') {
            setShowCustomCountry(value === 'Otro');
            if (value !== 'Otro') {
                setFormData(prev => ({ ...prev, customCountry: '' }));
            }
        }

        if (name === 'academicProgram') {
            setShowCustomProgram(value === 'Otro');
            if (value !== 'Otro') {
                setFormData(prev => ({ ...prev, customProgram: '' }));
            }
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            setUploadedFile(file);
            setFormData(prev => ({ ...prev, screenshot: file.name }));
        }
    };

    const validateStep = () => {
        switch (currentStep) {
            case 1:
                return formData.dataAuthorization;
            case 2:
                const nationalityValue = formData.nationality === 'Otra' ? formData.customNationality : formData.nationality;
                return formData.fullName && formData.documentType && formData.documentNumber && formData.participantType && nationalityValue;
            case 3:
                const institutionName = formData.institution === 'Otra' ? formData.customInstitution : formData.institution;
                const countryName = formData.institutionCountry === 'Otro' ? formData.customCountry : formData.institutionCountry;
                const programName = formData.academicProgram === 'Otro' ? formData.customProgram : formData.academicProgram;
                return institutionName && countryName && programName && formData.institutionalEmail && !institutionalEmailError;
            case 4:
                return formData.participationMode && formData.nasaUsername && formData.interest;
            case 5:
                return uploadedFile && formData.teamName;
            default:
                return true;
        }
    };

    const nextStep = () => {
        if (currentStep === 0) {
            setCurrentStep(1);
        } else if (validateStep()) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 0));
    };

    const handleSubmit = () => {
        if (validateStep()) {
            setCurrentStep(6);
        }
    };

    const resetForm = () => {
        setCurrentStep(0);
        setFormData(initialFormData);
        setUploadedFile(null);
    };

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Hero / Welcome Screen */}
            {currentStep === 0 && (
                <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
                    <div className="max-w-2xl text-center space-y-8">
                        <div className="inline-block p-4 bg-white rounded-2xl shadow-lg">
                            <Rocket className="w-16 h-16 text-blue-600" />
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                                Space<span className="text-blue-600">Connect</span>
                            </h1>
                            <p className="text-xl text-gray-600 max-w-lg mx-auto">
                                Sistema de inscripción validada para NASA Space Apps Challenge 2026
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <button
                                onClick={nextStep}
                                className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
                            >
                                Comenzar inscripción
                                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <a
                                href="https://www.spaceappschallenge.org"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl border-2 border-gray-200"
                            >
                                Portal NASA
                            </a>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-12 max-w-xl mx-auto">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-1">5</div>
                                <div className="text-sm text-gray-600">Pasos simples</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-1">48h</div>
                                <div className="text-sm text-gray-600">Validación</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                                <div className="text-sm text-gray-600">Seguro</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Form Steps */}
            {currentStep > 0 && currentStep < 6 && (
                <div className="min-h-screen bg-gray-50">
                    {/* Progress Header */}
                    <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                        <div className="max-w-3xl mx-auto px-6 py-6">
                            <div className="flex items-center justify-between mb-4">
                                <button
                                    onClick={prevStep}
                                    className="text-gray-600 hover:text-gray-900 flex items-center gap-2 transition-colors"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                    <span className="font-medium">Atrás</span>
                                </button>
                                <div className="text-sm text-gray-500">
                                    Paso {currentStep} de 5
                                </div>
                            </div>

                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                                    style={{ width: `${(currentStep / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Form Content */}
                    <div className="max-w-2xl mx-auto px-6 py-12">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">

                            {/* Step 1: Authorization */}
                            {currentStep === 1 && (
                                <div className="space-y-8">
                                    <div className="space-y-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                            <Shield className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Autorización de datos</h2>
                                        <p className="text-gray-600">Protección de tu información personal</p>
                                    </div>

                                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                                        <h3 className="font-semibold text-gray-900 mb-3">Política de tratamiento de datos</h3>
                                        <p className="text-sm text-gray-700 mb-4">
                                            Al continuar, autorizas el tratamiento de tus datos personales de acuerdo con la Política de tratamiento de datos de la UNAD.
                                        </p>
                                        <a
                                            href="https://sgeneral.unad.edu.co/images/documentos/capsulas/2019/POLI_TRAT_DATO_PERS_UNAD.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:text-blue-700 text-sm font-medium underline"
                                        >
                                            Consultar política completa
                                        </a>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="flex items-start gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                name="dataAuthorization"
                                                checked={formData.dataAuthorization}
                                                onChange={handleInputChange}
                                                className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                                            />
                                            <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                                                <strong>Autorizo el tratamiento de mis datos personales</strong> de acuerdo con la Política de tratamiento de datos de la UNAD y acepto que esta información será utilizada únicamente para los fines del NASA Space Apps Challenge 2026.
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Personal Info */}
                            {currentStep === 2 && (
                                <div className="space-y-8">
                                    <div className="space-y-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                            <FileText className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Datos personales</h2>
                                        <p className="text-gray-600">Información básica del participante</p>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Nombre completo del participante
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                placeholder="Juan Pérez García"
                                            />
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                    Tipo de documento
                                                </label>
                                                <select
                                                    name="documentType"
                                                    value={formData.documentType}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                >
                                                    <option value="">Selecciona</option>
                                                    {documentTypes.map((type, idx) => (
                                                        <option key={idx} value={type}>{type}</option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                    Número de documento
                                                </label>
                                                <input
                                                    type="text"
                                                    name="documentNumber"
                                                    value={formData.documentNumber}
                                                    onChange={handleDocumentChange}
                                                    className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                    placeholder="1234567890"
                                                />
                                                <p className="text-xs text-gray-500 mt-1">Solo números</p>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Tipo de participante
                                            </label>
                                            <select
                                                name="participantType"
                                                value={formData.participantType}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                            >
                                                <option value="">Selecciona</option>
                                                {participantTypes.map((type, idx) => (
                                                    <option key={idx} value={type}>{type}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Nacionalidad
                                            </label>
                                            <select
                                                name="nationality"
                                                value={formData.nationality}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                            >
                                                <option value="">Selecciona</option>
                                                {nationalities.map((nat, idx) => (
                                                    <option key={idx} value={nat}>{nat}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {showCustomNationality && (
                                            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                    Escribe tu nacionalidad
                                                </label>
                                                <input
                                                    type="text"
                                                    name="customNationality"
                                                    value={formData.customNationality}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                    placeholder="Ej: Canadiense, Japonesa, etc."
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Institution */}
                            {currentStep === 3 && (
                                <div className="space-y-8">
                                    <div className="space-y-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                            <Building2 className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Información institucional</h2>
                                        <p className="text-gray-600">Datos de tu institución educativa</p>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Institución de origen
                                            </label>
                                            <select
                                                name="institution"
                                                value={formData.institution}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                            >
                                                <option value="">Selecciona</option>
                                                {institutions.map((inst, idx) => (
                                                    <option key={idx} value={inst}>{inst}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {showCustomInstitution && (
                                            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                    Escribe el nombre de tu institución
                                                </label>
                                                <input
                                                    type="text"
                                                    name="customInstitution"
                                                    value={formData.customInstitution}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                    placeholder="Nombre completo de tu institución"
                                                />
                                            </div>
                                        )}

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                País de la institución
                                            </label>
                                            <select
                                                name="institutionCountry"
                                                value={formData.institutionCountry}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                            >
                                                <option value="">Selecciona</option>
                                                {countries.map((country, idx) => (
                                                    <option key={idx} value={country}>{country}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {showCustomCountry && (
                                            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                    Escribe el país de tu institución
                                                </label>
                                                <input
                                                    type="text"
                                                    name="customCountry"
                                                    value={formData.customCountry}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                    placeholder="Ej: Canadá, Japón, etc."
                                                />
                                            </div>
                                        )}

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Programa académico
                                            </label>
                                            <select
                                                name="academicProgram"
                                                value={formData.academicProgram}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                            >
                                                <option value="">Selecciona</option>
                                                {academicPrograms.map((program, idx) => (
                                                    <option key={idx} value={program}>{program}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {showCustomProgram && (
                                            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                    Escribe tu programa académico
                                                </label>
                                                <input
                                                    type="text"
                                                    name="customProgram"
                                                    value={formData.customProgram}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                    placeholder="Ej: Ingeniería Química, Diseño Gráfico, etc."
                                                />
                                            </div>
                                        )}

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Correo institucional
                                            </label>
                                            <input
                                                type="email"
                                                name="institutionalEmail"
                                                value={formData.institutionalEmail}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                placeholder="tu.nombre@universidad.edu.co"
                                            />
                                            {institutionalEmailError && (
                                                <p className="text-xs text-red-500 mt-1">{institutionalEmailError}</p>
                                            )}
                                        </div>

                                        {formData.institution === 'Universidad Nacional Abierta y a Distancia - UNAD' && (
                                            <>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                        Zona UNAD
                                                    </label>
                                                    <select
                                                        name="unadZone"
                                                        value={formData.unadZone}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                    >
                                                        <option value="">Selecciona</option>
                                                        {unadZones.map((zone, idx) => (
                                                            <option key={idx} value={zone}>{zone}</option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                        Centro UNAD
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="unadCenter"
                                                        value={formData.unadCenter}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                        placeholder="Nombre del centro"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                        Grupo de investigación o semillero (opcional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="researchGroup"
                                                        value={formData.researchGroup}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                        placeholder="Nombre del grupo o semillero"
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Participation & NASA */}
                            {currentStep === 4 && (
                                <div className="space-y-8">
                                    <div className="space-y-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                            <Rocket className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Modalidad y registro NASA</h2>
                                        <p className="text-gray-600">Configura tu participación</p>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-3">
                                                Modalidad de participación
                                            </label>
                                            <div className="grid grid-cols-2 gap-4">
                                                <button
                                                    type="button"
                                                    onClick={() => setFormData(prev => ({ ...prev, participationMode: 'Virtual' }))}
                                                    className={`p-4 rounded-xl border-2 transition-all ${formData.participationMode === 'Virtual'
                                                        ? 'border-blue-600 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                        }`}
                                                >
                                                    <Globe className={`w-8 h-8 mx-auto mb-2 ${formData.participationMode === 'Virtual' ? 'text-blue-600' : 'text-gray-400'}`} />
                                                    <div className="font-semibold text-gray-900">Virtual</div>
                                                    <div className="text-xs text-gray-600 mt-1">Desde casa</div>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => setFormData(prev => ({ ...prev, participationMode: 'Presencial' }))}
                                                    className={`p-4 rounded-xl border-2 transition-all ${formData.participationMode === 'Presencial'
                                                        ? 'border-blue-600 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                        }`}
                                                >
                                                    <Users className={`w-8 h-8 mx-auto mb-2 ${formData.participationMode === 'Presencial' ? 'text-blue-600' : 'text-gray-400'}`} />
                                                    <div className="font-semibold text-gray-900">Presencial</div>
                                                    <div className="text-xs text-gray-600 mt-1">En el evento</div>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                                            <h3 className="font-semibold text-gray-900 mb-3">Registro en NASA</h3>
                                            <ol className="space-y-2 text-sm text-gray-700 mb-4">
                                                <li className="flex gap-2">
                                                    <span className="font-semibold text-amber-600">1.</span>
                                                    <span>Regístrate en el portal oficial de NASA</span>
                                                </li>
                                                <li className="flex gap-2">
                                                    <span className="font-semibold text-amber-600">2.</span>
                                                    <span>Guarda tu nombre de usuario</span>
                                                </li>
                                                <li className="flex gap-2">
                                                    <span className="font-semibold text-amber-600">3.</span>
                                                    <span>Regresa aquí para continuar</span>
                                                </li>
                                            </ol>
                                            <a
                                                href="https://www.spaceappschallenge.org"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all text-sm"
                                            >
                                                Ir al Portal NASA
                                                <ChevronRight className="ml-2 w-4 h-4" />
                                            </a>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Usuario de NASA
                                            </label>
                                            <input
                                                type="text"
                                                name="nasaUsername"
                                                value={formData.nasaUsername}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                placeholder="tu_usuario_nasa"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Área de interés
                                            </label>
                                            <select
                                                name="interest"
                                                value={formData.interest}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                            >
                                                <option value="">Selecciona</option>
                                                {interests.map((interest, idx) => (
                                                    <option key={idx} value={interest}>{interest}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 5: Validation */}
                            {currentStep === 5 && (
                                <div className="space-y-8">
                                    <div className="space-y-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                            <Upload className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Validación y Resumen</h2>
                                        <p className="text-gray-600">Revisa tu información antes de enviar</p>
                                    </div>

                                    <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-bold text-lg text-gray-900">Resumen de inscripción</h3>
                                            <button
                                                type="button"
                                                onClick={() => setCurrentStep(1)}
                                                className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 transition-colors"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                                Editar datos
                                            </button>
                                        </div>

                                        <div className="space-y-3 text-sm">
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Participante</p>
                                                    <p className="font-semibold text-gray-900">{formData.fullName}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Documento</p>
                                                    <p className="font-semibold text-gray-900">{formData.documentType} - {formData.documentNumber}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Tipo</p>
                                                    <p className="font-semibold text-gray-900">{formData.participantType}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Nacionalidad</p>
                                                    <p className="font-semibold text-gray-900">{formData.nationality === 'Otra' ? formData.customNationality : formData.nationality}</p>
                                                </div>
                                                <div className="col-span-2">
                                                    <p className="text-gray-500 text-xs mb-1">Institución</p>
                                                    <p className="font-semibold text-gray-900">{formData.institution === 'Otra' ? formData.customInstitution : formData.institution}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">País institución</p>
                                                    <p className="font-semibold text-gray-900">{formData.institutionCountry === 'Otro' ? formData.customCountry : formData.institutionCountry}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Programa</p>
                                                    <p className="font-semibold text-gray-900">{formData.academicProgram === 'Otro' ? formData.customProgram : formData.academicProgram}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Correo institucional</p>
                                                    <p className="font-semibold text-gray-900 text-xs break-all">{formData.institutionalEmail}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Modalidad</p>
                                                    <p className="font-semibold text-gray-900">{formData.participationMode}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Usuario NASA</p>
                                                    <p className="font-semibold text-gray-900">{formData.nasaUsername}</p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500 text-xs mb-1">Equipo</p>
                                                    <p className="font-semibold text-gray-900">{formData.teamName || '-'}</p>
                                                </div>
                                                <div className="col-span-2">
                                                    <p className="text-gray-500 text-xs mb-1">Área de interés</p>
                                                    <p className="font-semibold text-gray-900">{formData.interest}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Nombre del equipo
                                            </label>
                                            <input
                                                type="text"
                                                name="teamName"
                                                value={formData.teamName}
                                                onChange={handleInputChange}
                                                className="w-full bg-white border-2 border-gray-200 focus:border-blue-600 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                                                placeholder="Los Innovadores Espaciales"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-3">
                                                Captura de registro NASA
                                            </label>
                                            <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors bg-gray-50">
                                                {uploadedFile ? (
                                                    <div className="space-y-3">
                                                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto">
                                                            <Check className="w-6 h-6 text-green-600" />
                                                        </div>
                                                        <p className="text-sm font-medium text-gray-900">{uploadedFile.name}</p>
                                                        <button
                                                            type="button"
                                                            onClick={() => { setUploadedFile(null); setFormData(prev => ({ ...prev, screenshot: null })); }}
                                                            className="text-sm text-gray-600 hover:text-gray-900"
                                                        >
                                                            Cambiar archivo
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="space-y-3">
                                                        <Upload className="w-12 h-12 mx-auto text-gray-400" />
                                                        <div>
                                                            <p className="text-gray-700 font-medium mb-1">
                                                                Arrastra tu imagen aquí
                                                            </p>
                                                            <p className="text-sm text-gray-500">
                                                                o haz clic para seleccionar
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleFileUpload}
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                />
                                            </div>
                                            <p className="text-sm text-gray-500 mt-2">
                                                Captura de tu perfil registrado en NASA Space Apps Challenge
                                            </p>
                                        </div>

                                        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                                            <div className="flex items-start gap-3">
                                                <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                                <div className="text-sm">
                                                    <p className="font-semibold text-gray-900 mb-1">Validación institucional</p>
                                                    <p className="text-gray-700">
                                                        Tu coordinador institucional revisará tu solicitud en 48 horas
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                                        <div className="flex items-start gap-3 mb-3">
                                            <div className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5">
                                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900 mb-2">Importante</p>
                                                <p className="text-sm text-gray-700">
                                                    Revisa cuidadosamente toda tu información antes de enviar. Si encuentras algún error, usa el botón "Editar datos" arriba. Una vez enviada, recibirás un correo de confirmación.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Next Button */}
                            <div className="pt-8">
                                {currentStep === 5 ? (
                                    <div className="space-y-3">
                                        <button
                                            onClick={handleSubmit}
                                            disabled={!validateStep()}
                                            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${validateStep()
                                                ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                }`}
                                        >
                                            <Check className="w-5 h-5" />
                                            Confirmar y Enviar Inscripción
                                        </button>
                                        <p className="text-center text-xs text-gray-500">
                                            Al hacer clic, confirmas que toda la información es correcta
                                        </p>
                                    </div>
                                ) : (
                                    <button
                                        onClick={nextStep}
                                        disabled={!validateStep()}
                                        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${validateStep()
                                            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            }`}
                                    >
                                        Continuar
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Screen */}
            {currentStep === 6 && (
                <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-green-50 to-blue-50">
                    <div className="max-w-2xl text-center space-y-8">
                        <div className="inline-block p-6 bg-white rounded-3xl shadow-xl">
                            <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                                <Check className="w-12 h-12 text-green-600" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                                ¡Inscripción completada!
                            </h1>
                            <p className="text-xl text-gray-600">
                                Tu solicitud ha sido enviada exitosamente
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-left max-w-lg mx-auto space-y-3">
                            <h3 className="font-bold text-lg text-gray-900 mb-4">Resumen de inscripción:</h3>
                            <div className="space-y-2 text-sm text-gray-700">
                                <p><span className="font-semibold">Participante:</span> {formData.fullName}</p>
                                <p><span className="font-semibold">Documento:</span> {formData.documentType} - {formData.documentNumber}</p>
                                <p><span className="font-semibold">Tipo:</span> {formData.participantType}</p>
                                <p><span className="font-semibold">Nacionalidad:</span> {formData.nationality === 'Otra' ? formData.customNationality : formData.nationality}</p>
                                <p><span className="font-semibold">Institución:</span> {formData.institution === 'Otra' ? formData.customInstitution : formData.institution}</p>
                                <p><span className="font-semibold">País institución:</span> {formData.institutionCountry === 'Otro' ? formData.customCountry : formData.institutionCountry}</p>
                                <p><span className="font-semibold">Programa:</span> {formData.academicProgram === 'Otro' ? formData.customProgram : formData.academicProgram}</p>
                                <p><span className="font-semibold">Modalidad:</span> {formData.participationMode}</p>
                                <p><span className="font-semibold">Usuario NASA:</span> {formData.nasaUsername}</p>
                                <p><span className="font-semibold">Equipo:</span> {formData.teamName}</p>
                                <p><span className="font-semibold">Área:</span> {formData.interest}</p>
                            </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 max-w-lg mx-auto text-left">
                            <h4 className="font-semibold text-gray-900 mb-3">Próximos pasos:</h4>
                            <ol className="space-y-2 text-sm text-gray-700">
                                <li className="flex gap-2">
                                    <span className="font-semibold text-blue-600">1.</span>
                                    <span>Confirmación enviada a {formData.institutionalEmail}</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="font-semibold text-blue-600">2.</span>
                                    <span>Validación institucional (48 horas)</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="font-semibold text-blue-600">3.</span>
                                    <span>Notificación de confirmación final</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="font-semibold text-blue-600">4.</span>
                                    <span>¡Prepárate para el evento! 6-7 Oct 2026</span>
                                </li>
                            </ol>
                        </div>

                        <div className="flex justify-center pt-4">
                            <button
                                onClick={resetForm}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
                            >
                                Volver al inicio
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SpaceConnect;
