import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';
function Demo({ page, pageCount }: { page: number; pageCount: number }) { const [p, set] = useState(page); return <Pagination page={p} pageCount={pageCount} onPageChange={set} />; }
const meta: Meta<typeof Pagination> = { title: 'Navigation/Pagination', component: Pagination, args: { page: 1, pageCount: 6 }, render: (a) => <Demo key={`${a.page}-${a.pageCount}`} {...a} /> };
export default meta;
export const Default: StoryObj<typeof Pagination> = {};
