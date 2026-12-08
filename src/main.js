import { Game } from './game.js';

// Compass Thermopile entry point

const canvas = document.querySelector('#game');
const game = new Game(canvas);
game.start();
