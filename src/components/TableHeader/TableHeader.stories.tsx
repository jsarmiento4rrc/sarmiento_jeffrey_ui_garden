import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TableHeader from './TableHeader';

export default {
    title: 'Components/TableHeader',
    component: TableHeader,
    argTypes: {
        backgroundColor: { control: 'color' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof TableHeader>;

/* We explicitly assign 'any' to args to satisfy strict TypeScript rules */
const Template: StoryFn<typeof TableHeader> = (args: any) => (
    <table>
        <TableHeader {...args}>
            <tr>
                <th style={{ padding: '10px', textAlign: 'left' }}>Header Column 1</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Header Column 2</th>
            </tr>
        </TableHeader>
    </table>
);

export const Default = Template.bind({});
Default.args = {
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    disabled: true,
};