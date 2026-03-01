import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TableRow from './TableRow';

export default {
    title: 'Components/TableRow',
    component: TableRow,
    argTypes: {
        backgroundColor: { control: 'color' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof TableRow>;

const Template: StoryFn<typeof TableRow> = (args: any) => (
    <table>
        <tbody>
            <TableRow {...args}>
                <td style={{ padding: '10px' }}>Row Data 1</td>
                <td style={{ padding: '10px' }}>Row Data 2</td>
            </TableRow>
        </tbody>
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