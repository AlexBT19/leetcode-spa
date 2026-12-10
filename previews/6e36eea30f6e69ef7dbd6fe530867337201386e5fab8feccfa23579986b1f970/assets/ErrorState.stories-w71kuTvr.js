import{E as t}from"./ErrorState-JZkdsv_9.js";import"./iframe-C23c06Mo.js";import"./preload-helper-7FPSAA8h.js";import"./Box-DTQ_aeN8.js";import"./memoTheme-DJDP_ymX.js";import"./Typography-DGFq3yMH.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useSlot-BKp9vCz8.js";import"./mergeSlotProps-C_ADDYtd.js";import"./useForkRef-BDtOxCai.js";import"./createSvgIcon-DP2jK_Dd.js";import"./IconButton-Tgh7Vygl.js";import"./ButtonBase-CZeoNgUk.js";import"./useTimeout-DsctkXqs.js";import"./CircularProgress-BNGKAkri.js";import"./Paper-DFOiUCbE.js";import"./useTheme-GaIYt9e3.js";import"./Button-gWj8tgCi.js";const h={title:"Component Catalog/AsyncStates/ErrorState",component:t,parameters:{layout:"centered"}},s={message:"Unable to load problems. Please try again.",code:"INTERNAL_ERROR",status:500},r={args:{error:s,onRetry:()=>{}}},e={args:{error:s,requestId:"req-123456",onRetry:()=>{}}},o={args:{error:{message:"Your session has expired.",code:"UNAUTHORIZED",status:401},onRetry:()=>{}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
