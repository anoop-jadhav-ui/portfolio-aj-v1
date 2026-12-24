import { RecentArticle } from '../types/profileDataTypes'

export const hashnodeBlogUrl =
    import.meta.env.VITE_HASHNODE_BLOG_URL || 'https://blog.anoopjadhav.in'

export const getRecentArticles = async (): Promise<Array<RecentArticle>> => {
    const response = await fetch(`${import.meta.env.BASE_URL}articles.json`)
    if (!response.ok) {
        throw new Error(`Article snapshot request failed (${response.status}).`)
    }
    const articles: RecentArticle[] = await response.json()
    if (!Array.isArray(articles)) {
        throw new Error(
            'The article snapshot must contain an array of articles.'
        )
    }
    return articles
}
