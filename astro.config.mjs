import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { gsap } from "gsap";

import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [react(), mdx()],

    define: {
      'process.env.GSAP': JSON.stringify(gsap)
    }
  
});