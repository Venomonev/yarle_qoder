# Changelog - v6.16.1.0-branch-1.0

## New Features

### 1. Configurable Line Ending Format (Issue #1)
- **Description**: Added a new configuration option to control the line ending format in generated Markdown files.
- **Options**: 
  - `auto`: Follows the operating system default (CRLF on Windows, LF on Unix/Linux/macOS)
  - `LF`: Forces Unix-style line feeds (`\n`), recommended for Obsidian compatibility
  - `CRLF`: Forces Windows-style carriage return + line feed (`\r\n`)
- **Default**: `auto` (maintains backward compatibility)
- **Benefit**: Prevents Obsidian from detecting false file changes when importing notes on Windows, preserving file modification timestamps.
- **Configuration Location**: UI Configuration panel > "Line Ending Format" dropdown

### 2. Custom Installation Directory for Windows (Issue #2)
- **Description**: Windows installer now supports custom installation directory selection.
- **Changes**: 
  - Switched from one-click silent install to wizard mode
  - Added directory selection page during installation
- **Default Path**: `%LOCALAPPDATA%\Programs\yarle` (unchanged if user doesn't specify)
- **Benefit**: Allows users to install Yarle on different drives or custom locations for enterprise deployment or personal preference.

### 3. Modified Configuration Highlighting (Issue #3)
- **Description**: Configuration items that have been modified but not yet saved are now highlighted with bold font.
- **Behavior**:
  - Modified values appear in **bold** text
  - Highlight resets after successful save
  - Highlight resets when using the "Reset" button
- **Benefit**: Improves UX by providing visual feedback on which settings have changed, reducing configuration errors.

## Technical Changes

### Files Modified
- `src/models/Options.ts`: Added `lineEndingFormat` type and field
- `src/config.ts`: Added default value for `lineEndingFormat`
- `src/utils/file-utils.ts`: Implemented line ending normalization logic
- `src/ui/components/Configuration.tsx`: 
  - Added line ending format dropdown
  - Implemented modification detection and bold highlighting
- `package.json`: Updated NSIS build configuration for custom install directory

### Build Configuration
```json
"build": {
  "nsis": {
    "oneClick": false,
    "allowToChangeInstallationDirectory": true
  }
}
```

## Breaking Changes
- None (all changes are backward compatible)

## Migration Notes
- Existing configurations will automatically use `auto` mode for line endings
- No manual migration required

## Testing Checklist
- [ ] Verify LF line endings on Windows when configured
- [ ] Verify CRLF line endings on Windows when configured  
- [ ] Verify auto mode follows OS default
- [ ] Test Windows installer directory selection
- [ ] Test configuration highlighting on modify/save/reset
- [ ] Verify Obsidian no longer detects false file changes with LF mode

---
*Release Date: 2024*
*Branch: branch-1.0*
*Base Version: 6.16.1*
