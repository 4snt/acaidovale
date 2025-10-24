import process from 'process/browser';
import { Buffer } from 'buffer';

if (typeof window !== 'undefined') {
  // Define o objeto global no navegador
  window.global = window;
  window.process = process;
  window.Buffer = Buffer;
} 