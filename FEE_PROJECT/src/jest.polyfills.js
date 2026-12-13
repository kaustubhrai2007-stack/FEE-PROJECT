// jsdom does not provide these, but react-router v7 needs them
const { TextEncoder, TextDecoder } = require('util');

Object.assign(global, { TextEncoder, TextDecoder });
