import{C as o}from"./iframe-cPwDRCg7.js";import{E as s}from"./EmptyState-CKhbPKct.js";import{B as a}from"./Button-BMJ7Ub41.js";import"./preload-helper-7FPSAA8h.js";import"./Box-B5fQkel9.js";import"./memoTheme-BaRJUwPR.js";import"./Typography-CA4VWahe.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Bo6Y1fqW.js";import"./useTimeout-tT_QaRgv.js";import"./useForkRef-C2aY9JHr.js";import"./CircularProgress-Dn9zkOfa.js";const C={title:"Component Catalog/AsyncStates/EmptyState",component:s,parameters:{layout:"centered"}},r={args:{title:"No problems found",description:"Try changing your search filters."}},t={args:{title:"No results",description:"There are no results matching your search.",icon:"🔎",action:o.jsx(a,{variant:"outlined",onClick:()=>{},children:"Clear filters"})}},e={args:{title:"Your collection is empty",description:"Items you add will appear here."}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'No problems found',
    description: 'Try changing your search filters.'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'No results',
    description: 'There are no results matching your search.',
    icon: '🔎',
    action: <Button variant="outlined" onClick={() => {}}>
        Clear filters
      </Button>
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Your collection is empty',
    description: 'Items you add will appear here.'
  }
}`,...e.parameters?.docs?.source}}};const E=["NoProblems","WithIconAndAction","EmptyCollection"];export{e as EmptyCollection,r as NoProblems,t as WithIconAndAction,E as __namedExportsOrder,C as default};
