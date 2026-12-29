/**
 * Story UI generates screens from a text prompt with a shared server, see CONTRIBUTING.md.
 * It is added only when `STORY_UI` is `true`: by `yarn storybook:ui` and on Netlify, not for Chromatic.
 */
import { fileURLToPath } from 'url';

const PRODUCTION_HOSTS = ['storybook.spirit.design', 'spirit-design-system-storybook.netlify.app'];
const PRODUCTION_SERVER = 'https://story-ui.spirit.design';
const DEVELOPMENT_SERVER = 'https://story-ui.spirit-dev.almacareer.net';

const isStoryUi = process.env.STORY_UI === 'true';

const managerPath = '../../node_modules/@tpitre/story-ui/dist/templates/StoryUI/manager.js';
const storyUiManagerEntry = fileURLToPath(new URL(managerPath, import.meta.url));

const toScriptValue = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

/**
 * The server of the deployed Storybook, chosen in the browser by the address of the page.
 *
 * @returns {string} JavaScript expression with the address.
 */
const serverByHost = () => {
  const isProductionHost = `${toScriptValue(PRODUCTION_HOSTS)}.includes(location.hostname)`;

  return `${isProductionHost} ? ${toScriptValue(PRODUCTION_SERVER)} : ${toScriptValue(DEVELOPMENT_SERVER)}`;
};

/**
 * Tells the workspace which server to call and with which token.
 *
 * @returns {string} Script for the head of the manager.
 */
const storyUiHead = () => {
  const { STORY_UI_TOKEN: token, STORY_UI_URL: url } = process.env;

  return [
    '<script>',
    `window.__STORY_UI_EDGE_URL__ = ${url ? toScriptValue(url) : serverByHost()};`,
    token ? `window.__STORY_UI_TOKEN__ = ${toScriptValue(token)};` : '',
    '</script>',
  ].join('\n');
};

export { isStoryUi, storyUiHead, storyUiManagerEntry };
