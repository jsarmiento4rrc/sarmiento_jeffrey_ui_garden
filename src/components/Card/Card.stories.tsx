import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Card from './Card';

export default {
    title: 'Components/Card',
    component: Card,
    argTypes: {
        backgroundColor: { control: 'color' },
        title: { control: 'text' },
        content: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof Card>;

const Template: StoryFn<typeof Card> = (args) => <Card {...args} />;

export const Default = Template.bind({});
Default.args = {
    title: 'Standard Card',
    content: 'Here is some text inside the card. You can use cards to display grouped information.',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    title: 'Disabled Card',
    content: 'This card is currently disabled and inactive.',
    disabled: true,
};