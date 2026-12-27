import { downloadFile } from './downloadFile'

export const getCVUrl = async () => {
    return `${import.meta.env.BASE_URL}resume/Resume-AnoopJadhav.pdf`
}

export const downloadCV = async () => {
    const url = await getCVUrl()
    downloadFile(url, 'ResumeAnoopJadhav.pdf')
}
