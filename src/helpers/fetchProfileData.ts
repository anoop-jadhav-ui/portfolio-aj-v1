import { child, get, getDatabase, ref } from 'firebase/database'
import testProfileData from '../data/testData.json'
import firebaseApp from './firebaseApp'
import { ProfileData } from '../types/profileDataTypes'

export default async function fetchProfileData(): Promise<ProfileData> {
    try {
        if (import.meta.env.MODE === 'development') {
            console.log('Loading local data. Skipping the api call.')
            return testProfileData
        } else {
            const dbRef = ref(getDatabase(firebaseApp))
            const snapshot = await get(child(dbRef, '/'))
            if (snapshot.exists()) {
                return snapshot.val()
            } else {
                throw new Error('Firebase profile snapshot is empty.')
            }
        }
    } catch (err) {
        console.error(
            'Failed to load Firebase profile; using the local snapshot:',
            err
        )
        return testProfileData
    }
}
