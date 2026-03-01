import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Table from './Table';

export default {
    title: 'Components/Table',
    component: Table,
    argTypes: {
        backgroundColor: { control: 'color' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof Table>;

const Template: StoryFn<typeof Table> = (args) => (
    <Table {...args}>
        <tbody>
            <tr>
                <td style={{ padding: '10px', border: '1px solid #ccc' }}>Table Content Placeholder</td>
            </tr>
        </tbody>
    </Table>
);

export const Default = Template.bind({});
Default.args = {
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    disabled: true,
};