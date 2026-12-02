import{C as o}from"./iframe-DmxwWkb-.js";import{E as s}from"./EmptyState-BmahpA57.js";import{B as a}from"./Button-DjJF58fK.js";import"./preload-helper-7FPSAA8h.js";import"./Box-fFgr2qiB.js";import"./memoTheme-DReWqj2f.js";import"./Typography-YJeN4Q3Y.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-0WUoHC50.js";import"./useTimeout-3P4Lazss.js";import"./useForkRef-DQWGx9yj.js";import"./CircularProgress-BTglHHgW.js";const C={title:"Component Catalog/AsyncStates/EmptyState",component:s,parameters:{layout:"centered"}},r={args:{title:"No problems found",description:"Try changing your search filters."}},t={args:{title:"No results",description:"There are no results matching your search.",icon:"🔎",action:o.jsx(a,{variant:"outlined",onClick:()=>{},children:"Clear filters"})}},e={args:{title:"Your collection is empty",description:"Items you add will appear here."}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
