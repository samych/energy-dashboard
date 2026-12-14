# Accessibility — implementation and validation

This document records source-level features, not a WCAG conformance claim. No assistive-technology or browser audit was performed for this review. Validate against the Parliament's applicable accessibility requirements before publication.

## Implemented features

| Area | Current implementation |
|---|---|
| Filters | Native select controls with wrapping text labels |
| Structure | Main, header, labelled KPI section, chart articles, headings and footer |
| Line chart | Focusable SVG group; Tab, Left/Right, Home/End, Escape; hidden instructions; polite live status for keyboard-selected values; legend buttons with aria-pressed |
| Area chart | Focusable SVG group, equivalent year navigation and live status |
| Bar chart | Each source is a focusable SVG group with accessible name including consumption, share and rank; pointer/focus tooltip; Escape dismisses tooltip |
| Treemap | Positive-value rectangles are focusable groups with accessible value/share names; native SVG title and live detail caption |
| Visual focus | CSS focus-visible outlines; selected bar/treemap strokes |
| Responsive | ResizeObserver-based SVG width, responsive card grid and typography |

Visual tooltips are hidden from assistive technology; equivalent information is provided through accessible names or live regions. Decorative SVG elements are generally marked aria-hidden.

## Keyboard test procedure

- Tab through country and year selectors, line chart, legend buttons, bar groups, area chart, treemap groups and source link. Verify logical order, visible focus and no keyboard traps.
- On line/area charts, use Left/Right to explore annual records, Home/End to jump and Escape to dismiss details. Check spoken announcements and behaviour after changing filters.
- Toggle line series using Space/Enter; verify pressed state and announced values.
- Tab through all nine bars (including zero values); verify value, share, rank and Escape behaviour.
- Tab through treemap rectangles; verify accessible details even where visible text is omitted.

## Outstanding validation

- Test VoiceOver/Safari and an institutional Windows screen-reader/browser combination; verify SVG group support and live-region announcements.
- Check text and non-text contrast, colour-independent identification of series, focus contrast and inactive legend states. The very low gridline opacity and dark treemap labels deserve specific review.
- Assess hover/focus content against applicable dismissible, hoverable and persistent requirements. Tooltips currently use `pointer-events: none`; Escape handling is on focused chart elements, so pointer-only dismissal and hoverability require review.
- Test touch interaction, 320 CSS px width, 200% text zoom and 400% browser zoom/reflow; check labels, focus outlines, clipping and tooltip placement.
- Provide an accessible data table or equivalent downloadable data and explanatory summary if required; neither is implemented in this snapshot. Verify that chart information is available without relying on colour or pointer interaction alone.
- Test zero totals, missing data, all legend series hidden and filter changes while chart focus is active.

Record results, remediation and approval separately. Automated checks can supplement but not replace manual keyboard and assistive-technology testing.

## Custom dropdown accessibility

Country and year filters use a custom dropdown
component with keyboard interaction and ARIA
attributes.

### Keyboard interactions

| Key | Action |
| --- | --- |
| Tab | Navigate between controls |
| Enter / Space | Open or confirm selection |
| Arrow Up / Down | Navigate through options |
| Home / End | Navigate to first or last option |
| Escape | Close the dropdown |
| Alphanumeric keys | Type-ahead navigation |

The selected option is visually identified by a
circular indicator.

### Validation requirements

- Verify keyboard-only operation.
- Verify visible focus indicators.
- Verify screen reader announcements.
- Verify selected and expanded states.
- Verify focus management when closing the dropdown.
- Verify colour contrast.
- Verify mobile and touch interactions.
- Test across supported browsers.

Formal accessibility compliance remains subject
to technical validation.
