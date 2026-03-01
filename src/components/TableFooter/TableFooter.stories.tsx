import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TableFooter from './TableFooter';

export default {
    title: 'Components/TableFooter',
    component: TableFooter,
    argTypes: {
        backgroundColor: { control: 'color' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof TableFooter>;

const Template: StoryFn<typeof TableFooter> = (args: any) => (
    <table>
        <TableFooter {...args}>
            <tr>
                <td style={{ padding: '10px' }}>Total</td>
                <td style={{ padding: '10px' }}>$100.00</td>
            </tr>
        </TableFooter>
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