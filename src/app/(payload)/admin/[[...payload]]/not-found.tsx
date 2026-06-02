import { NotFoundPage } from '@payloadcms/next/views';
import config from '@/payload.config';
import { importMap } from '../importMap';

const NotFound = ({ params, searchParams }: any) => NotFoundPage({ config, importMap, params, searchParams });

export default NotFound;
