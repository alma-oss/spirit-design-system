import { routes } from '@local/domains/routing/routes';
import { redirect } from 'next/navigation';

// Colors has no page of its own. It opens its first page, so the section does not start with a list of links.
const ColorsPage = () => redirect(`${routes.design}/colors/theme-tokens`);

export default ColorsPage;
