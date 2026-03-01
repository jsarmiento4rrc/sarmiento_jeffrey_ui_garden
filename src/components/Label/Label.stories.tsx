import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Label from './Label';

export default {
    title: 'Components/Label',
    component: Label,
    argTypes: {
        backgroundColor: { control: 'color' },
        text: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof Label>;

const Template: StoryFn<typeof Label> = (args) => <Label {...args} />;

export const Default = Template.bind({});
Default.args = {
    text: 'Username',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    text: 'Username (Disabled)',
    disabled: true,
};