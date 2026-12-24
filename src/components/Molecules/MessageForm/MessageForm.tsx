import './MessageForm.css'

import { zodResolver } from '@hookform/resolvers/zod'
import { LoaderCircle, SendHorizontal } from 'lucide-react'
import React, { useId, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { useAlertBanner } from '../../../context/AlertBannerContext'
import axiosInstance from '../../../helpers/axios'
import { fieldA11y, fieldErrorId } from '../../../helpers/fieldA11y'
import Button from '../../Atoms/Button/Button'

type MessageFormType = {
    name: string
    email: string
    message: string
}

const defaultValues: MessageFormType = {
    name: '',
    email: '',
    message: '',
}

export const MessageForm = () => {
    const { t } = useTranslation()
    const formId = useId()
    const ids = {
        name: `${formId}-name`,
        email: `${formId}-email`,
        message: `${formId}-message`,
    }

    const messageFormSchema = z.object({
        name: z.string().min(1, {
            message: t('common.validations.required', {
                name: t('inputs.fullName'),
            }),
        }),
        email: z
            .string()
            .min(1, {
                message: t('common.validations.required', {
                    name: t('inputs.emailAddress'),
                }),
            })
            .max(50, {
                message: t('common.validations.maxEmailLengthReached'),
            })
            .email({
                message: t('common.validations.invalidEmailError'),
            }),
        message: z.string().min(1, {
            message: t('common.validations.required', {
                name: t('inputs.message'),
            }),
        }),
    })

    const methods = useForm<MessageFormType>({
        resolver: zodResolver(messageFormSchema),
        defaultValues,
    })
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = methods

    const { showAlertBanner } = useAlertBanner()
    const [isLoading, setLoading] = useState(false)

    const successHandler: SubmitHandler<MessageFormType> = async (data) => {
        const { name, email, message } = data
        try {
            setLoading(true)
            const response = await axiosInstance.post('/mail', {
                email,
                message,
                name,
                section: 'Get In Touch',
            })

            if (response.data.msg === 'success') {
                showAlertBanner('success', t('messageSentSuccess'))
                reset()
            } else if (response.data.msg === 'fail') {
                showAlertBanner('error', t('sorryCouldntSendMsg'))
            }
        } catch (e: unknown) {
            showAlertBanner('error', t('sorryCouldntSendMsg'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(successHandler)} noValidate>
            <div className="primary-color body-text message-form">
                <div className="input-form-control">
                    <label htmlFor={ids.name}>{t('inputs.fullName')}</label>
                    <input
                        {...register('name')}
                        {...fieldA11y(ids.name, errors.name?.message)}
                        placeholder={t('inputs.placeholders.fullName')}
                        autoComplete="name"
                        className={errors.name ? 'highlight-error' : ''}
                    />
                    {errors.name && (
                        <span
                            id={fieldErrorId(ids.name)}
                            role="alert"
                            className="error-message-label"
                        >
                            {errors.name?.message}
                        </span>
                    )}
                </div>
                <div className="input-form-control">
                    <label htmlFor={ids.email}>
                        {t('inputs.emailAddress')}
                    </label>
                    <input
                        {...register('email')}
                        {...fieldA11y(ids.email, errors.email?.message)}
                        placeholder={t('inputs.placeholders.emailAddress')}
                        type="email"
                        autoComplete="email"
                        className={errors.email ? 'highlight-error' : ''}
                    />
                    {errors.email && (
                        <span
                            id={fieldErrorId(ids.email)}
                            role="alert"
                            className="error-message-label"
                        >
                            {errors.email?.message}
                        </span>
                    )}
                </div>
                <div className="input-form-control">
                    <label htmlFor={ids.message}>{t('inputs.message')}</label>
                    <textarea
                        {...register('message')}
                        {...fieldA11y(ids.message, errors.message?.message)}
                        placeholder={t('inputs.placeholders.message')}
                        className={errors.message ? 'highlight-error' : ''}
                    />
                    {errors.message && (
                        <span
                            id={fieldErrorId(ids.message)}
                            role="alert"
                            className="error-message-label"
                        >
                            {errors.message?.message}
                        </span>
                    )}
                </div>
            </div>
            <div
                style={{
                    marginTop: '1.5rem',
                }}
            >
                <Button
                    className={isLoading ? 'loading' : ''}
                    disabled={isLoading}
                    type="submit"
                    label={t('button.send')}
                    endIcon={isLoading ? <LoaderCircle /> : <SendHorizontal />}
                />
            </div>
        </form>
    )
}

export default MessageForm
