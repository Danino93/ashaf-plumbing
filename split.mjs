import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'app/components/ChatBot.tsx');
const dataPath = path.join(process.cwd(), 'app/lib/chatbot-data.ts');
const libDir = path.join(process.cwd(), 'app/lib');

if (!fs.existsSync(libDir)) {
  fs.mkdirSync(libDir, { recursive: true });
}

let content = fs.readFileSync(filePath, 'utf8');

const splitIndex = content.indexOf('const ChatBot: React.FC = () => {');
if (splitIndex === -1) {
  console.error("Could not find start of ChatBot component");
  process.exit(1);
}

let part1 = content.slice(0, splitIndex);
let part2 = content.slice(splitIndex);

// Process part1 - remove standard imports, add exports
part1 = part1.replace(/'use client';\n/g, '');
part1 = part1.replace(/import .*? from '.*?';\n/g, '');

part1 = part1.replace(/interface Message/g, 'export interface Message');
part1 = part1.replace(/interface QuickResponse/g, 'export interface QuickResponse');
part1 = part1.replace(/interface PriceItem/g, 'export interface PriceItem');
part1 = part1.replace(/interface Term/g, 'export interface Term');
part1 = part1.replace(/const priceList/g, 'export const priceList');
part1 = part1.replace(/const terms/g, 'export const terms');

fs.writeFileSync(dataPath, part1);

// Now for part2, we need the standard imports back, PLUS the new imports
const standardImports = `
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useChat } from 'ai/react';
import { priceList, terms, Message, PriceItem, Term, QuickResponse } from '../lib/chatbot-data';

`;

fs.writeFileSync(filePath, standardImports + part2);
console.log("Successfully split files");
