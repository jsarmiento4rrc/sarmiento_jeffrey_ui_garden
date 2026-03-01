import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import RadioButton from './RadioButton';

export default {
    title: 'Components/RadioButton',
    component: RadioButton,
    argTypes: {
        backgroundColor: { control: 'color' },
        label: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof RadioButton>;

const Template: StoryFn<typeof RadioButton> = (args) => <RadioButton {...args} />;

export const Default = Template.bind({});
Default.args = {
    label: 'Option 1',
    name: 'exampleGroup',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    label: 'Option 2 (Disabled)',
    name: 'exampleGroup',
    disabled: true,
};