import type { NextConfig } from 'next';
import { PRODUCT_ROUTES } from './src/lib/productPaths';
const aliases=Object.entries(PRODUCT_ROUTES).map(([key,name])=>({source:'/'+name,destination:'/projects/'+key}));
const config: NextConfig={
 poweredByHeader:false,
 images:{unoptimized:true},
 async rewrites(){return aliases},
 async redirects(){return [
  {source:'/RESUME.pdf',destination:'/resumes/resume_coding.pdf',permanent:true},
  {source:'/RESUME_CODING.pdf',destination:'/resumes/resume_coding.pdf',permanent:true},
  {source:'/RESUME_EDITING.pdf',destination:'/resumes/resume_editing.pdf',permanent:true},
  {source:'/app',destination:'/coding',permanent:false},
  {source:'/app/:path*',destination:'/coding',permanent:false},
  {source:'/coding/index.html',destination:'/coding',permanent:false},
  {source:'/editing/index.html',destination:'/editing',permanent:false},
  {source:'/blog/:path*',destination:'/work',permanent:false},
  {source:'/projects/anidash-web',destination:'/AniDash-Go',permanent:true},
  {source:'/projects/socialboost-app',destination:'/SocialBoost',permanent:true}
 ]}
};export default config;
