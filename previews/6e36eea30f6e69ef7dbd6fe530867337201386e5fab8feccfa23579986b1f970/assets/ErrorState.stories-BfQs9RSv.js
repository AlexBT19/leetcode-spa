import{E as t}from"./ErrorState-Cd2U3yFc.js";import"./iframe-HKcApICf.js";import"./preload-helper-7FPSAA8h.js";import"./Box-lL6N6MI8.js";import"./memoTheme-BgeNhYPD.js";import"./Typography-lhEaEUNn.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useSlot-PPs_tVL3.js";import"./mergeSlotProps-C44GMiKj.js";import"./useForkRef-BaXoQJYc.js";import"./createSvgIcon-CLZFVS5X.js";import"./IconButton-DSd51zGA.js";import"./ButtonBase-wCOSCx2K.js";import"./useTimeout-CfRtpXtC.js";import"./CircularProgress-DjdnA7Gd.js";import"./Paper-D9nVORlX.js";import"./useTheme-BXGsE7hR.js";import"./Button-CqOMULrI.js";const h={title:"Component Catalog/AsyncStates/ErrorState",component:t,parameters:{layout:"centered"}},s={message:"Unable to load problems. Please try again.",code:"INTERNAL_ERROR",status:500},r={args:{error:s,onRetry:()=>{}}},e={args:{error:s,requestId:"req-123456",onRetry:()=>{}}},o={args:{error:{message:"Your session has expired.",code:"UNAUTHORIZED",status:401},onRetry:()=>{}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
