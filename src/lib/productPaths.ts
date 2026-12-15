/** Stable human-readable product URLs on anshdeepofficial1.tech. */
export const PRODUCT_ROUTES = {
 'anidash-go':'AniDash-Go',
 anidash:'AniDash',
 'zylo-web':'ZYLO-Web',
 zylo:'ZYLO',
 copycloud:'CopyCloud',
 socialboost:'SocialBoost',
 vybe:'VYBE',
 zmb:'ZMB',
 darkanimewalls:'DarkAnimeWalls',
 tubeiq:'TubeIQ',
 snapstream:'SnapStream',
 fueltracker:'FuelTracker',
 deepfake:'DeepGuard'
} as const;
export const productPath=(key:string):string=>(PRODUCT_ROUTES as Record<string,string>)[key] ? '/'+(PRODUCT_ROUTES as Record<string,string>)[key] : '/projects/'+key;
