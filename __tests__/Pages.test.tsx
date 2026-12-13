/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import {expect, jest, test} from '@jest/globals';
import {LandingPage} from '../src/Pages/LandingPage';
import {Settings} from '../src/Pages/Settings';

jest.mock('expo-router', () => ({
  useRouter: () => ({push: jest.fn()}),
}));
test('Settings renders correctly', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<Settings />);
  });
  expect(JSON.stringify(renderer!.toJSON())).toContain('Settings');
});

test('LandingPage lists the Loan List entry', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<LandingPage />);
  });
  expect(JSON.stringify(renderer!.toJSON())).toContain('Loan List');
});
