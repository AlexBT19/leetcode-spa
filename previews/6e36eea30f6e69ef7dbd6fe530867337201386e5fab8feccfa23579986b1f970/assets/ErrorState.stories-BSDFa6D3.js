import{E as s}from"./ErrorState-CsiOQL58.js";import"./iframe-cPwDRCg7.js";import"./preload-helper-7FPSAA8h.js";import"./Box-B5fQkel9.js";import"./memoTheme-BaRJUwPR.js";import"./Typography-CA4VWahe.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Alert-B2iu6Y-E.js";import"./useSlot-tjlzCYZS.js";import"./mergeSlotProps-DO2jkP5j.js";import"./useForkRef-C2aY9JHr.js";import"./createSvgIcon-DksMFfOE.js";import"./IconButton-BDdVz-o8.js";import"./ButtonBase-Bo6Y1fqW.js";import"./useTimeout-tT_QaRgv.js";import"./CircularProgress-Dn9zkOfa.js";import"./Paper-DUVCphmq.js";import"./useTheme-CQjsAK-L.js";import"./Button-BMJ7Ub41.js";const x={title:"Component Catalog/AsyncStates/ErrorState",component:s,parameters:{layout:"centered"}},t={message:"Unable to load problems. Please try again.",code:"INTERNAL_ERROR",status:500},r={args:{error:t,onRetry:()=>{}}},e={args:{error:t,requestId:"req-123456",onRetry:()=>{}}},o={args:{error:{message:"Your session has expired.",code:"UNAUTHORIZED",status:401},onRetry:()=>{}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const A=["ServerError","WithRequestId","CustomError"];export{o as CustomError,r as ServerError,e as WithRequestId,A as __namedExportsOrder,x as default};
