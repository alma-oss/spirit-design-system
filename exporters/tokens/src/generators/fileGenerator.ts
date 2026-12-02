import { FileData } from '../config/fileConfig';
import type { FormatGenerator } from '../formats';
import type { FontReplacement, FontSizeBaseMap, DesignToken, DeviceDimensionMap, TokenIndex } from '../core/types';
import { generateFileContent } from './contentGenerator';

type GenerateFilesOptions = {
  tokens: Array<DesignToken>;
  tokenIndex: TokenIndex;
  filesData: FileData[];
  deviceDimensions?: DeviceDimensionMap;
  format: FormatGenerator;
  fontSizeBaseMap?: FontSizeBaseMap;
  fontReplacements?: FontReplacement[];
};

export const generateFiles = ({
  tokens,
  tokenIndex,
  filesData,
  deviceDimensions,
  format,
  fontSizeBaseMap,
  fontReplacements,
}: GenerateFilesOptions) => {
  return filesData.map((fileData) => {
    const fileContent = generateFileContent({
      tokens,
      tokenIndex,
      fileData,
      format,
      deviceDimensions,
      fontSizeBaseMapOverride: fontSizeBaseMap,
      fontReplacements,
    });
    const fileName = format.outputName(fileData.fileName);

    return {
      fileName,
      ...fileContent,
    };
  });
};
