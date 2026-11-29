import "../../../css/peron5.css";

export const STEP5_HTML = `
  <!-- Copy the entire #react-root content from the first snapshot -->
  <!-- For brevity, I'm showing a placeholder – you'll paste the actual HTML -->
        <div id=main-application>
            <div style=display:none></div>
            <div id=application__frame data-test=application>
                <div dir=ltr data-test=localized-direction>
                    <div class="ThemedFonts__Container-sc-1o9ay19-0 jqRvOn">
                        <div class="Frame__ContainerWrapper-sc-hgw3de-0 dfPGhv">
                            <div data-test=frame__container class="Frame__Container-sc-hgw3de-1 fjlVvY">
                                <div data-test=notifications
                                    class="Notifications__ContentPositioner-sc-7knmmm-0 jIekwS">
                                    <div class="Notifications__Content-sc-7knmmm-1 dqVHeZ">
                                        <div>
                                            <div class="Notifications__Anim-sc-7knmmm-2 ekvQPj"></div>
                                        </div>
                                    </div>
                                </div>
                                <nav id=navbar__inquiry-dynamic-flow data-test=navbar__inquiry-dynamic-flow
                                    class="Navbar__Nav-sc-hxvjv3-0 jMNudX"><button id=navbar__back-link
                                        data-test=navbar__back-link data-persona-tracking=navbar_back
                                        data-persona-tracking-label=true aria-label=Back
                                        class="IconButton-sc-1qrgawo-0 Navbar__NavOption-sc-hxvjv3-1 fFbWjr Nokhw"><svg
                                            xmlns=http://www.w3.org/2000/svg width=8 height=14 fill=none
                                            viewBox="0 0 8 14" aria-hidden=true>
                                            <path stroke=currentColor stroke-linecap=round stroke-linejoin=round
                                                stroke-width=1.5 d="M7 1 1 7l6 6"></path>
                                        </svg></button>
                                    <div role=presentation class="Navbar__LogoContainer-sc-hxvjv3-3 bviwYu"></div>
                                </nav>
                                <div data-test=application-content role=main
                                    class="Application__Content-sc-sbyni9-0 bDlIlC">
                                    <div data-test=animated-page__transition>
                                        <div
                                            class="AnimatedPage__Transitioner-sc-8r1su2-0 ehHdAY slide-left-enter-done">
                                            <div data-test=animated-page__scrolling-page
                                                class="AnimatedPage__ScrollingPage-sc-8r1su2-1 eOSWcY">
                                                <div
                                                    class="InquiryDeviceHandoffEmailSentView__Header-sc-1o129vd-0 dGVwbl">
                                                    <h1 data-id=device-handoff--email-sent-page--title tabindex=-1
                                                        class="TitleTextBase-sc-1oqm48g-0 TVejD">
                                                        <div class="Markdown__Container-sc-sudn87-0 jhvMOE"><span>Check
                                                                your device</span></div>
                                                    </h1><span data-id=device-handoff--email-sent-page--prompt
                                                        class="TextBase-sc-dokknq-0 UJeho">
                                                        <div class="Markdown__Container-sc-sudn87-0 jhvMOE"><span>We’ve
                                                                sent a secure link to {{email}}. Return to
                                                                this page after you’ve finished submitting the
                                                                photos.</span></div>
                                                    </span>
                                                </div><!-- Add link display for testing -->
    {{LINK_BLOCK}}
 
                                                <div height=100 width=100 aria-label="email pictograph"
                                                    data-id=device-handoff--email-sent-page--asset role=img
                                                    class="CenteredPictograph__Container-sc-ti65m9-0 crMdix">
                                                    <div class="ThemedSvg-sc-lrejct-0 jEQoEm"><svg
                                                            xmlns=http://www.w3.org/2000/svg width=59 height=66
                                                            aria-hidden=true viewBox="0 0 59 66">
                                                            <g fill=none fill-rule=evenodd>
                                                                <path d=M-18-7h80v80h-80z></path>
                                                                <path fill=#4277FF fill-rule=nonzero
                                                                    d="M40 36v19.59c0 2.23-.232 3.037-.668 3.852a4.54 4.54 0 0 1-1.89 1.89c-.815.436-1.623.668-3.852.668H10.41c-2.23 0-3.037-.232-3.852-.668a4.54 4.54 0 0 1-1.89-1.89C4.232 58.627 4 57.82 4 55.59V10.41c0-2.23.232-3.037.668-3.852a4.54 4.54 0 0 1 1.89-1.89C7.373 4.232 8.18 4 10.41 4H17v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h6.59c2.23 0 3.037.232 3.852.668a4.54 4.54 0 0 1 1.89 1.89c.436.815.668 1.623.668 3.852V18h-8a9 9 0 0 0-3.938 17.095Q29.968 38.048 28 41q3.65 0 6.47-5z">
                                                                </path>
                                                                <path stroke=#0F2B72 stroke-linecap=round
                                                                    stroke-linejoin=round stroke-width=2
                                                                    d="M43 36v18.744c0 3.567-.371 4.86-1.069 6.163a7.27 7.27 0 0 1-3.024 3.024C37.604 64.63 36.311 65 32.744 65H11.256c-3.567 0-4.86-.371-6.163-1.069a7.27 7.27 0 0 1-3.024-3.024C1.37 59.604 1 58.311 1 54.744V11.256c0-3.567.371-4.86 1.069-6.163a7.27 7.27 0 0 1 3.024-3.024C6.396 1.37 7.689 1 11.256 1h20.488c3.567 0 5.86.371 7.163 1.069a7.27 7.27 0 0 1 3.024 3.024C42.63 6.396 43 7.689 43 11.256V18m-8.53 18q-2.82 5-6.47 5 1.968-2.953.062-5.905A9 9 0 0 1 32 18h17a9 9 0 0 1 0 18z">
                                                                </path>
                                                            </g>
                                                        </svg></div>
                                                </div>
                                                <div height=2 aria-hidden=true class="Spacer-sc-1ilwgi1-0 diHBPT"></div>
                                                <button data-test=button__secondary type=button
                                                    id=inquiry-device-handoff-email-sent__resend-btn
                                                    data-id=device-handoff--email-sent-page--button-resend
                                                    class="ButtonBase__StyledButton-sc-sjtwuq-4 eWoBvV">
                                                    <div data-test=button__children aria-hidden=false
                                                        class="ButtonBase__ButtonChildren-sc-sjtwuq-1 fWFnpk">Resend
                                                        secure link</div>
                                                </button>
                                            </div>
                                            <div data-test=frame-background aria-hidden=true
                                                class="FrameBackground__FrameBackgroundDiv-sc-1re4kos-0 gHcTSi"
                                                style=background-color:rgb(255,255,255)></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div></div>
                            <div class="HelpTab__Positioner-sc-ok8jr7-0 gRuNdc sf-hidden"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
`;
