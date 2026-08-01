/** État partagé du site : chargement, menu, chapitre courant. */

export const useLoaded = () => useState<boolean>('site:loaded', () => false)
export const useMenuOpen = () => useState<boolean>('site:menu', () => false)
export const useActiveChapter = () => useState<string>('site:chapter', () => 'ouverture')
