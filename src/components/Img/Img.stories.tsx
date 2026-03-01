import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Img from './Img';

export default {
    title: 'Components/Img',
    component: Img,
    argTypes: {
        backgroundColor: { control: 'color' },
        src: { control: 'text' },
        alt: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof Img>;

const Template: StoryFn<typeof Img> = (args) => <Img {...args} />;

export const Default = Template.bind({});
Default.args = {
    src: 'https://via.placeholder.com/300',
    alt: 'Default image',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    src: 'https://via.placeholder.com/300',
    alt: 'Disabled image',
    disabled: true,
};