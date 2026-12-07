// CampusStore design tokens — "Notebook & ink" theme.
// Every colour, spacing, radius and font size in the app comes from here.

export const Colors = {
  paper: '#FBF6EA', // screen background
  paperDeep: '#F3EAD3', // image placeholder, pressed state, chips
  card: '#FFFDF7', // cards and inputs
  ink: '#1B2A4A', // primary text, header, buttons
  inkSoft: '#5B6785', // secondary text, placeholders
  inkFaint: '#AEB6C8', // secondary text on the ink header
  line: '#D9CDB4', // borders, ruled lines
  highlight: '#FFE45C', // highlighter accent
  margin: '#D9534F', // notebook margin line, "not found"
  white: '#FFFFFF',
};

export const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const Radius = { sm: 8, md: 14, lg: 24, pill: 999 };

export const FontSize = {
  caption: 12,
  body: 14,
  bodyLg: 16,
  title: 20,
  heading: 26,
  display: 34,
};

// Solid "block" shadow: an ink-coloured copy of the card, offset down and right,
// like a sticker on a notebook page.
export const BlockShadow = '3px 3px 0px #1B2A4A';

// Extra bottom padding so scroll content is not hidden behind the tab bar.
export const TabBarSpace = 96;
