import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Text from './Text';

export default {
    title: 'Components/Text',
    component: Text,
    argTypes: {
        backgroundColor: { control: 'color' },
        content: { control: 'text' },
        disabled: { control: 'boolean' },
    },
} as Meta<typeof Text>;

const Template: StoryFn<typeof Text> = (args) => <Text {...args} />;

export const Default = Template.bind({});
Default.args = {
    content: 'This is a standard text component. You can change this content in the controls.',
    disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
    content: 'This text is currently disabled.',
    disabled: true,
};