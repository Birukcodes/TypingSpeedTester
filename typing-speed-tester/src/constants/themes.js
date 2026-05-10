/**
 * Theme palettes — colour roles mapped from the specified design tokens.
 *
 * Dark Mode tokens : #F0ECDD  #8BA3C5  #495B7D  #23354D  #02122F
 * Light Mode tokens: #0C1519  #162127  #3A3534  #724B39  #CF9D7B
 */

export const THEMES = {
  dark: {
    bg:        '#02122F',   // darkest  – page background
    surface:   '#0c1e38',   // slightly lighter – card background
    card:      '#23354D',   // mid dark – secondary surfaces
    border:    '#495B7D',   // UI borders / dividers
    text:      '#F0ECDD',   // primary text
    muted:     '#8BA3C5',   // secondary text / labels
    dim:       '#2d4565',   // very dim – hints, progress tracks
    accent:    '#8BA3C5',   // interactive accent
    correct:   '#7ecfb0',   // correct chars
    incorrect: '#e07070',   // incorrect chars
    cursor:    '#F0ECDD',   // typing cursor
    untyped:   '#334f70',   // not-yet-typed chars
  },
  light: {
    bg:        '#FAF3EC',   // warm off-white – page background
    surface:   '#F0E4D5',   // warm cream – card background
    card:      '#EAD9C8',   // warm tan – secondary surfaces
    border:    '#CF9D7B',   // warm brown borders  (#CF9D7B)
    text:      '#0C1519',   // near-black text     (#0C1519)
    muted:     '#724B39',   // brown muted text    (#724B39)
    dim:       '#c8a882',   // light dim           (#CF9D7B tint)
    accent:    '#724B39',   // warm-brown accent   (#724B39)
    correct:   '#4a8c63',   // correct chars
    incorrect: '#c0392b',   // incorrect chars
    cursor:    '#724B39',   // cursor              (#724B39)
    untyped:   '#c0966e',   // untyped             (#CF9D7B dark)
  },
};
