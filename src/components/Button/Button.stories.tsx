import React from 'react';
// @ts-ignore
import { Meta, StoryFn } from '@storybook/react';
import Button from './Button';

export default {
    title: 'Components/Button',
    component: Button,
    argTypes: {
        backgroundColor: { control: 'color' },
        text: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof Button>;

const Template: StoryFn<typeof Button> = (args: any) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
    text: 'Click Me',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    text: 'Not Allowed',
    disabled: true,
};