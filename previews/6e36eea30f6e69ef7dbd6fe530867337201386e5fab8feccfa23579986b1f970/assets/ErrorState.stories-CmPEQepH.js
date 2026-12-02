import{E as t}from"./ErrorState-pXmxYd8c.js";import"./iframe-DmxwWkb-.js";import"./preload-helper-7FPSAA8h.js";import"./Box-fFgr2qiB.js";import"./memoTheme-DReWqj2f.js";import"./Typography-YJeN4Q3Y.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useSlot-Q9N5oZCT.js";import"./mergeSlotProps-Cmvly3cB.js";import"./useForkRef-DQWGx9yj.js";import"./createSvgIcon-BB6M_O4I.js";import"./IconButton-DvFSzNzF.js";import"./ButtonBase-0WUoHC50.js";import"./useTimeout-3P4Lazss.js";import"./CircularProgress-BTglHHgW.js";import"./Paper-CngA77is.js";import"./useTheme-CVKLYVgW.js";import"./Button-DjJF58fK.js";const h={title:"Component Catalog/AsyncStates/ErrorState",component:t,parameters:{layout:"centered"}},s={message:"Unable to load problems. Please try again.",code:"INTERNAL_ERROR",status:500},r={args:{error:s,onRetry:()=>{}}},e={args:{error:s,requestId:"req-123456",onRetry:()=>{}}},o={args:{error:{message:"Your session has expired.",code:"UNAUTHORIZED",status:401},onRetry:()=>{}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    error: serverError,
    onRetry: () => {}
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    error: serverError,
    requestId: 'req-123456',
    onRetry: () => {}
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    error: {
      message: 'Your session has expired.',
      code: 'UNAUTHORIZED',
      status: 401
    },
    onRetry: () => {}
  }
}`,...o.parameters?.docs?.source}}};const x=["ServerError","WithRequestId","CustomError"];export{o as CustomError,r as ServerError,e as WithRequestId,x as __namedExportsOrder,h as default};
