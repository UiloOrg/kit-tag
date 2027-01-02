import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UTag',
      slug: 'tag',
      siteId: 'kit',
      sitePath: 'components/tag',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      since: '1.0.1',
      examplesOrder: ['BasicDemo', 'FeaturesDemo'],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
