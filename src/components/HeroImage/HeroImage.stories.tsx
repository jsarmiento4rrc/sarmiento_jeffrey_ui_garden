import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import HeroImage from './HeroImage';

export default {
    title: 'Components/HeroImage',
    component: HeroImage,
    argTypes: {
        backgroundColor: { control: 'color' },
        backgroundImage: { control: 'text' },
        title: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof HeroImage>;

const Template: StoryFn<typeof HeroImage> = (args) => <HeroImage {...args} />;

export const Default = Template.bind({});
Default.args = {
    title: 'Welcome to the Site',
    backgroundImage: 'https://via.placeholder.com/1200x300',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    title: 'Currently Unavailable',
    backgroundImage: 'https://via.placeholder.com/1200x300',
    disabled: true,
};