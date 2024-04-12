'use strict';

const { lastname, age, name } = require('minimist')(process.argv);

// eslint-disable-next-line no-console
console.log(`${name} ${lastname} is ${age}`);
