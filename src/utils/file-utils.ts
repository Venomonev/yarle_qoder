import * as fs from 'fs';
import * as os from 'os';

import { setFileDates } from './content-utils';
import { logger } from './../utils/logger';
import { yarleOptions } from './../yarle';
import { isLogseqJournal } from './is-logseq-journal';
import {getCreationTime} from './content-utils'
import { EvernoteNoteData } from './../models';

const getEOL = (): string => {
  const format = yarleOptions.lineEndingFormat || 'auto';
  
  if (format === 'LF') {
    return '\n';
  }
  if (format === 'CRLF') {
    return '\r\n';
  }
  // auto: use system default
  return os.EOL;
};

const normalizeLineEndings = (content: string, eol: string): string => {
  // First normalize all line endings to LF
  const normalized = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  // Then convert to target EOL
  return normalized.replace(/\n/g, eol);
};

export const writeFile = (absFilePath: string, noteContent: string, pureNoteData: EvernoteNoteData): void => {
    try {
      const eol = getEOL();
      const normalizedContent = normalizeLineEndings(noteContent, eol);
      
      if (isLogseqJournal(yarleOptions) && fs.existsSync(absFilePath)){
        // put the title as a first line
        const compoundJournalNoteTitle = `# Journal Note for ${getCreationTime(pureNoteData)}`
        const currentContent = fs.readFileSync(absFilePath, 'UTF-8')
        if (!currentContent.startsWith(compoundJournalNoteTitle)){
          const updatedContent = `${compoundJournalNoteTitle}\n\n${currentContent}`
          fs.writeFileSync(absFilePath, updatedContent)
        }

        fs.appendFileSync(absFilePath, normalizedContent)

      }
      else {
        fs.writeFileSync(absFilePath, normalizedContent);
        setFileDates(absFilePath, pureNoteData.created, pureNoteData.updated);
      }
    } catch (e) {
      // tslint:disable-next-line: no-console
      logger.error('Cannot write file ', e);
      throw e;
    }
  };

  export const updateFileContentSafely = (filePath: string, updatedContent: string): void => {
    const {birthtime, mtime} = fs.statSync(filePath)
    console.log(`replaced output written to: ${filePath}`);
    fs.writeFileSync(filePath, updatedContent);
    setFileDates(filePath, birthtime, mtime)
}
