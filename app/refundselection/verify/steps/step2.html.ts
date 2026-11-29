import "../../../css/peron2.css";

export const STEP2_HTML = `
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
                                    class="Navbar__Nav-sc-hxvjv3-0 jMNudX">
                                    <div role=presentation class="Navbar__LogoContainer-sc-hxvjv3-3 bviwYu"></div>
                                </nav>
                                <div data-test=application-content role=main
                                    class="Application__Content-sc-sbyni9-0 bDlIlC">
                                    <div data-test=animated-page__transition>
                                        <div
                                            class="AnimatedPage__Transitioner-sc-8r1su2-0 ehHdAY slide-left-enter-done">
                                            <div data-test=animated-page__scrolling-page
                                                class="AnimatedPage__ScrollingPage-sc-8r1su2-1 eOSWcY">
                                                <form data-test=inquiry-ui-view__form
                                                    class="InquiryUiView__Form-sc-e8wtsw-0 bDHfuw">
                                                    <h1 data-test=title tabindex=-1
                                                        class="TitleTextBase-sc-1oqm48g-0 TVejD">
                                                        <div class="Markdown__Container-sc-sudn87-0 jhvMOE"><span>What
                                                                country is your unexpired government ID from?</span>
                                                        </div>
                                                    </h1><span data-test=text class="TextBase-sc-dokknq-0 UJeho">
                                                        <div class="Markdown__Container-sc-sudn87-0 jhvMOE"><span>This
                                                                helps us determine the best way to verify your
                                                                identity.</span></div>
                                                    </span>
                                                    <div data-test=spacer height=24px aria-hidden=true
                                                        class="Spacer__SpacerDiv-sc-vj0pq0-0 dTQkbG"></div>
                                                    <div
                                                        class="ThemedFormSelect__OutlinedContainer-sc-14x9c3j-0 kfOqKF">
                                                        <div class="Select__Wrapper-sc-plsfst-1 bbEVdk"><select
                                                                name=input_country_select
                                                                data-field-key=selected_country_code
                                                                id=input_country_select aria-invalid=false
                                                                aria-errormessage=input_country_select--error
                                                                aria-describedby=input_country_select--error
                                                                aria-label="Select a country"
                                                                class="Select__InnerSelect-sc-plsfst-0 bDKujs">
                                                                <option value disabled>Select a country
                                                                <option value=AF>Afghanistan
                                                                <option value=AX>Åland Islands
                                                                <option value=AL>Albania
                                                                <option value=DZ>Algeria
                                                                <option value=AS>American Samoa
                                                                <option value=AD>Andorra
                                                                <option value=AO>Angola
                                                                <option value=AI>Anguilla
                                                                <option value=AQ>Antarctica
                                                                <option value=AG>Antigua and Barbuda
                                                                <option value=AR>Argentina
                                                                <option value=AM>Armenia
                                                                <option value=AW>Aruba
                                                                <option value=AU>Australia
                                                                <option value=AT>Austria
                                                                <option value=AZ>Azerbaijan
                                                                <option value=BS>Bahamas
                                                                <option value=BH>Bahrain
                                                                <option value=BD>Bangladesh
                                                                <option value=BB>Barbados
                                                                <option value=BY>Belarus
                                                                <option value=BE>Belgium
                                                                <option value=BZ>Belize
                                                                <option value=BJ>Benin
                                                                <option value=BM>Bermuda
                                                                <option value=BT>Bhutan
                                                                <option value=BO>Bolivia
                                                                <option value=BQ>Bonaire, Sint Eustatius and Saba
                                                                <option value=BA>Bosnia and Herzegovina
                                                                <option value=BW>Botswana
                                                                <option value=BV>Bouvet Island
                                                                <option value=BR>Brazil
                                                                <option value=IO>British Indian Ocean Territory
                                                                <option value=BN>Brunei Darussalam
                                                                <option value=BG>Bulgaria
                                                                <option value=BF>Burkina Faso
                                                                <option value=BI>Burundi
                                                                <option value=CV>Cabo Verde
                                                                <option value=KH>Cambodia
                                                                <option value=CM>Cameroon
                                                                <option value=CA>Canada
                                                                <option value=KY>Cayman Islands
                                                                <option value=CF>Central African Republic
                                                                <option value=TD>Chad
                                                                <option value=CL>Chile
                                                                <option value=CN>China
                                                                <option value=CX>Christmas Island
                                                                <option value=CC>Cocos (Keeling) Islands
                                                                <option value=CO>Colombia
                                                                <option value=KM>Comoros
                                                                <option value=CG>Congo
                                                                <option value=CD>Congo, The Democratic Republic of the
                                                                <option value=CK>Cook Islands
                                                                <option value=CR>Costa Rica
                                                                <option value=CI>Côte d'Ivoire
                                                                <option value=HR>Croatia
                                                                <option value=CU>Cuba
                                                                <option value=CW>Curaçao
                                                                <option value=CY>Cyprus
                                                                <option value=CZ>Czechia
                                                                <option value=DK>Denmark
                                                                <option value=DJ>Djibouti
                                                                <option value=DM>Dominica
                                                                <option value=DO>Dominican Republic
                                                                <option value=EC>Ecuador
                                                                <option value=EG>Egypt
                                                                <option value=SV>El Salvador
                                                                <option value=GQ>Equatorial Guinea
                                                                <option value=ER>Eritrea
                                                                <option value=EE>Estonia
                                                                <option value=SZ>Eswatini
                                                                <option value=ET>Ethiopia
                                                                <option value=FK>Falkland Islands (Malvinas)
                                                                <option value=FO>Faroe Islands
                                                                <option value=FJ>Fiji
                                                                <option value=FI>Finland
                                                                <option value=FR>France
                                                                <option value=GF>French Guiana
                                                                <option value=PF>French Polynesia
                                                                <option value=TF>French Southern Territories
                                                                <option value=GA>Gabon
                                                                <option value=GM>Gambia
                                                                <option value=GE>Georgia
                                                                <option value=DE>Germany
                                                                <option value=GH>Ghana
                                                                <option value=GI>Gibraltar
                                                                <option value=GR>Greece
                                                                <option value=GL>Greenland
                                                                <option value=GD>Grenada
                                                                <option value=GP>Guadeloupe
                                                                <option value=GU>Guam
                                                                <option value=GT>Guatemala
                                                                <option value=GG>Guernsey
                                                                <option value=GN>Guinea
                                                                <option value=GW>Guinea-Bissau
                                                                <option value=GY>Guyana
                                                                <option value=HT>Haiti
                                                                <option value=HM>Heard Island and McDonald Islands
                                                                <option value=VA>Holy See (Vatican City State)
                                                                <option value=HN>Honduras
                                                                <option value=HK>Hong Kong
                                                                <option value=HU>Hungary
                                                                <option value=IS>Iceland
                                                                <option value=IN>India
                                                                <option value=ID>Indonesia
                                                                <option value=IR>Iran
                                                                <option value=IQ>Iraq
                                                                <option value=IE>Ireland
                                                                <option value=IM>Isle of Man
                                                                <option value=IL>Israel
                                                                <option value=IT>Italy
                                                                <option value=JM>Jamaica
                                                                <option value=JP>Japan
                                                                <option value=JE>Jersey
                                                                <option value=JO>Jordan
                                                                <option value=KZ>Kazakhstan
                                                                <option value=KE>Kenya
                                                                <option value=KI>Kiribati
                                                                <option value=XK>Kosovo
                                                                <option value=KW>Kuwait
                                                                <option value=KG>Kyrgyzstan
                                                                <option value=LA>Lao People's Democratic Republic
                                                                <option value=LV>Latvia
                                                                <option value=LB>Lebanon
                                                                <option value=LS>Lesotho
                                                                <option value=LR>Liberia
                                                                <option value=LY>Libya
                                                                <option value=LI>Liechtenstein
                                                                <option value=LT>Lithuania
                                                                <option value=LU>Luxembourg
                                                                <option value=MO>Macao
                                                                <option value=MG>Madagascar
                                                                <option value=MW>Malawi
                                                                <option value=MY>Malaysia
                                                                <option value=MV>Maldives
                                                                <option value=ML>Mali
                                                                <option value=MT>Malta
                                                                <option value=MH>Marshall Islands
                                                                <option value=MQ>Martinique
                                                                <option value=MR>Mauritania
                                                                <option value=MU>Mauritius
                                                                <option value=YT>Mayotte
                                                                <option value=MX>Mexico
                                                                <option value=FM>Micronesia, Federated States of
                                                                <option value=MD>Moldova
                                                                <option value=MC>Monaco
                                                                <option value=MN>Mongolia
                                                                <option value=ME>Montenegro
                                                                <option value=MS>Montserrat
                                                                <option value=MA>Morocco
                                                                <option value=MZ>Mozambique
                                                                <option value=MM>Myanmar
                                                                <option value=NA>Namibia
                                                                <option value=NR>Nauru
                                                                <option value=NP>Nepal
                                                                <option value=NL>Netherlands
                                                                <option value=NC>New Caledonia
                                                                <option value=NZ>New Zealand
                                                                <option value=NI>Nicaragua
                                                                <option value=NE>Niger
                                                                <option value=NG>Nigeria
                                                                <option value=NU>Niue
                                                                <option value=NF>Norfolk Island
                                                                <option value=KP>North Korea
                                                                <option value=MK>North Macedonia
                                                                <option value=MP>Northern Mariana Islands
                                                                <option value=NO>Norway
                                                                <option value=OM>Oman
                                                                <option value=PK>Pakistan
                                                                <option value=PW>Palau
                                                                <option value=PS>Palestine, State of
                                                                <option value=PA>Panama
                                                                <option value=PG>Papua New Guinea
                                                                <option value=PY>Paraguay
                                                                <option value=PE>Peru
                                                                <option value=PH>Philippines
                                                                <option value=PN>Pitcairn
                                                                <option value=PL>Poland
                                                                <option value=PT>Portugal
                                                                <option value=PR>Puerto Rico
                                                                <option value=QA>Qatar
                                                                <option value=RE>Réunion
                                                                <option value=RO>Romania
                                                                <option value=RU>Russian Federation
                                                                <option value=RW>Rwanda
                                                                <option value=BL>Saint Barthélemy
                                                                <option value=SH>Saint Helena, Ascension and Tristan da
                                                                    Cunha
                                                                <option value=KN>Saint Kitts and Nevis
                                                                <option value=LC>Saint Lucia
                                                                <option value=MF>Saint Martin (French part)
                                                                <option value=PM>Saint Pierre and Miquelon
                                                                <option value=VC>Saint Vincent and the Grenadines
                                                                <option value=WS>Samoa
                                                                <option value=SM>San Marino
                                                                <option value=ST>Sao Tome and Principe
                                                                <option value=SA>Saudi Arabia
                                                                <option value=SN>Senegal
                                                                <option value=RS>Serbia
                                                                <option value=SC>Seychelles
                                                                <option value=SL>Sierra Leone
                                                                <option value=SG>Singapore
                                                                <option value=SX>Sint Maarten (Dutch part)
                                                                <option value=SK>Slovakia
                                                                <option value=SI>Slovenia
                                                                <option value=SB>Solomon Islands
                                                                <option value=SO>Somalia
                                                                <option value=ZA>South Africa
                                                                <option value=GS>South Georgia and the South Sandwich
                                                                    Islands
                                                                <option value=KR>South Korea
                                                                <option value=SS>South Sudan
                                                                <option value=ES>Spain
                                                                <option value=LK>Sri Lanka
                                                                <option value=SD>Sudan
                                                                <option value=SR>Suriname
                                                                <option value=SJ>Svalbard and Jan Mayen
                                                                <option value=SE>Sweden
                                                                <option value=CH>Switzerland
                                                                <option value=SY>Syrian Arab Republic
                                                                <option value=TW>Taiwan
                                                                <option value=TJ>Tajikistan
                                                                <option value=TZ>Tanzania
                                                                <option value=TH>Thailand
                                                                <option value=TL>Timor-Leste
                                                                <option value=TG>Togo
                                                                <option value=TK>Tokelau
                                                                <option value=TO>Tonga
                                                                <option value=TT>Trinidad and Tobago
                                                                <option value=TN>Tunisia
                                                                <option value=TR>Türkiye
                                                                <option value=TM>Turkmenistan
                                                                <option value=TC>Turks and Caicos Islands
                                                                <option value=TV>Tuvalu
                                                                <option value=UG>Uganda
                                                                <option value=UA>Ukraine
                                                                <option value=AE>United Arab Emirates
                                                                <option value=GB>United Kingdom
                                                                <option value=US selected>United States
                                                                <option value=UM>United States Minor Outlying Islands
                                                                <option value=UY>Uruguay
                                                                <option value=UZ>Uzbekistan
                                                                <option value=VU>Vanuatu
                                                                <option value=VE>Venezuela
                                                                <option value=VN>Vietnam
                                                                <option value=VG>Virgin Islands, British
                                                                <option value=VI>Virgin Islands, U.S.
                                                                <option value=WF>Wallis and Futuna
                                                                <option value=EH>Western Sahara
                                                                <option value=YE>Yemen
                                                                <option value=ZM>Zambia
                                                                <option value=ZW>Zimbabwe
                                                            </select><svg xmlns=http://www.w3.org/2000/svg width=10
                                                                height=6 fill=none viewBox="0 0 10 6"
                                                                styles="[object Object]" theme="[object Object]"
                                                                class="Select__StyledIconCaretDown-sc-plsfst-2 kpIMHV">
                                                                <path fill=#000
                                                                    d="M1.414 0h7.172c.89 0 1.337 1.077.707 1.707L5.707 5.293a1 1 0 0 1-1.414 0L.707 1.707C.077 1.077.523 0 1.414 0">
                                                                </path>
                                                            </svg></div>
                                                        <div aria-live=polite role=alert id=input_country_select--error
                                                            class="FormError__FormErrorContainer-sc-1p5wybl-0 cShxtN sf-hidden">
                                                        </div>
                                                    </div><button data-test=button__primary type=submit id=button_submit
                                                        data-persona-tracking=button_submit
                                                        data-persona-tracking-label=true
                                                        class="ButtonBase__StyledButton-sc-sjtwuq-4 lbpIiH">
                                                        <div data-test=button__children aria-hidden=false
                                                            class="ButtonBase__ButtonChildren-sc-sjtwuq-1 fWFnpk">Select
                                                        </div>
                                                    </button><span></span>
                                                </form>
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
