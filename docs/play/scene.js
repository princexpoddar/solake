// Original Mumbai illustration. The two 9:16 views reuse this scene and the same moving subject.
document.getElementById("stage").innerHTML = `<svg id="world" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 608" role="img" aria-label="Illustrated traveller facing the Gateway of India in Mumbai at sunset">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#79bfce"/><stop offset=".5" stop-color="#f8dbc0"/><stop offset="1" stop-color="#ffbd7e"/></linearGradient>
<linearGradient id="sea" x2="0" y2="1"><stop stop-color="#4a93a2"/><stop offset="1" stop-color="#246775"/></linearGradient>
<linearGradient id="quay" x2=".2" y2="1"><stop stop-color="#e6ae79"/><stop offset="1" stop-color="#eec896"/></linearGradient>
<linearGradient id="stone" x1="0" y1="0" x2=".95" y2=".27"><stop stop-color="#99593d"/><stop offset=".5" stop-color="#bf7a45"/><stop offset="1" stop-color="#de9d58"/></linearGradient>
<linearGradient id="sunlight"><stop stop-color="#fad99d" stop-opacity="0"/><stop offset="1" stop-color="#fff1be" stop-opacity=".95"/></linearGradient>
<radialGradient id="day"><stop stop-color="#ffe5aa" stop-opacity=".9"/><stop offset="1" stop-color="#ffdfb2" stop-opacity="0"/></radialGradient>
<pattern id="wall" width="42" height="20" patternUnits="userSpaceOnUse"><path d="M0 0H42M21 0V10M0 10H42M0 10V20" stroke="#5f3928" stroke-width="1.2" fill="none" opacity=".22"/>
<path d="M0 1H42M0 11H42" stroke="#ffcf86" opacity=".18"/></pattern>
<pattern id="carve" width="16" height="17" patternUnits="userSpaceOnUse"><path fill="#77412e" d="M2 17V7Q3 3 8 0Q14 3 14 7V17Z"/>
<path d="M5 16V8L9 4V16" fill="#b47541"/></pattern>
<g id="turret"><path d="M-27 0V-22L-20-29H19L26-22V0" fill="#724035"/>
<path d="M-23-25Q-22-43 0-51Q20-44 23-25" fill="url(#stone)"/>
<path d="M0-51Q15-39 14-25H23Q23-41 0-51" fill="#ffd687"/>
<path d="M-1-50v-12" stroke="#674336" stroke-width="3"/><circle cy="-56" r="3" fill="#794230"/>
<path d="M-33-25H33L29-20H-29M-30-5H30L31 0H-31" fill="#edb76a" stroke="#693c2b" stroke-width="1.5"/>
<path d="M-24-20H-20V-5H-24M-10-20H-6V-5H-10M6-20H10V-5H6M20-20H24V-5H20" fill="#eaab5f"/></g>
<g id="pylon"><path d="M-32 0H32V285H-32" fill="#b36c40"/>
<path d="M-32 0H-15V285H-32" fill="#864936"/>
<path d="M14 0H32V285H14" fill="#e9a85d"/>
<path d="M-32 0H32V285H-32" fill="url(#wall)"/>
<path d="M-26 8H26V38H-26Z" fill="#874d32"/>
<path d="M-15 10H14V37H-15Z" fill="url(#carve)"/>
<path d="M-35 44H35M-34 58H34M-33 179H33M-34 240H34M-39 279H39" stroke="#623731" stroke-width="7"/>
<path d="M-37 40H37M-35 54H35M-34 175H34M-35 236H35M-39 275H39" stroke="#f2b96b" stroke-width="5"/>
<path d="M-11 154V86Q-9 80 0 73Q10 80 11 86V154Z" fill="#93502f" stroke="#f1b774" stroke-width="2"/>
<path d="M-6 154V89L2 82V154" fill="#673a2e"/>
<path d="M-14 166H14" stroke="#6b402d" stroke-width="4"/>
<use href="#turret"/></g>
<g id="wing"><path d="M244 224H414V436H354V332Q354 310 332 300Q307 311 307 332V436H244Z" fill="url(#stone)"/>
<path d="M244 224H414V436H354V332Q354 310 332 300Q307 311 307 332V436H244Z" fill="url(#wall)"/>
<path d="M300 436V330Q300 301 332 290Q361 301 363 330V436" stroke="#673f31" stroke-width="5" fill="none"/>
<path d="M240 229H414M240 263H414M241 272H414" stroke="#6d3c2f" stroke-width="6"/>
<rect x="244" y="238" width="163" height="16" fill="url(#carve)"/>
<path d="M231 223H416L408 210H241Z" fill="#eab56e" stroke="#844931" stroke-width="3"/>
<use href="#pylon" transform="translate(260 217) scale(.78)"/></g>
<g id="boat"><path d="M-46 0H46L28 11H-32Z" fill="#543333"/>
<path d="M-31-3H25V-16H-31Z" fill="#ffdfab"/>
<path d="M-37-17H24L33-13H-39" fill="#bd5932"/>
<path d="M-25-10H19" stroke="#234d55" stroke-width="6" stroke-dasharray="6 3"/>
<path d="M0-17V-36L13-32L0-28" fill="#e85e34" stroke="#874329" stroke-width="1.5"/>
<path d="M-49 14L4 15M-18 19H29" stroke="#ffd498" stroke-width="2"/></g>
<path id="gull" d="M-15 0Q-7-3 0 5Q5-4 16-6Q5-2 1 9Q-8 2-15 0" fill="#334b50"/>
</defs>
<g id="art">
<path d="M0 0H1080V380H0" fill="url(#sky)"/>
<circle cx="905" cy="186" r="240" fill="url(#day)"/><circle cx="905" cy="186" r="60" fill="#fff1bf"/>
<path d="M0 110L179 119L63 119L125 127H0M785 155L949 151L1028 137L1080 139V149L965 152L919 156ZM-10 176L215 191H0M810 223L1080 198V206L898 222" fill="#fff7da" opacity=".63"/>
<path d="M0 302L52 282L85 290L144 267L193 284L258 286L326 315L560 333L761 302L837 316L932 286L976 289L1080 244V360H0" fill="#ac9180" opacity=".38"/>
<path d="M0 334V310H37V297H62V322H84V304H99V287H112V308H122V299H145V320H164V308H173V319H192V312H221V345H840V320H858V308H870V329H907V316H934V326H951V302H960V323H988V291H1004V323H1047V299H1070V314H1080V360H0Z" fill="#8c7870" opacity=".65"/>
<path d="M0 338H1080V451H0" fill="url(#sea)"/>
<path d="M804 338H1080V426H746Z" fill="url(#sunlight)" opacity=".45"/>
<path d="M0 377h36" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.40"/>
<path d="M954 357h15" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.62"/>
<path d="M840 356h51" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.61"/>
<path d="M134 342h48" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.55"/>
<path d="M66 384h50" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.71"/>
<path d="M797 368h55" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.71"/>
<path d="M499 364h12" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.51"/>
<path d="M656 385h13" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.22"/>
<path d="M103 351h52" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.71"/>
<path d="M725 376h19" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.27"/>
<path d="M798 370h42" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.36"/>
<path d="M360 365h41" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.69"/>
<path d="M1078 366h33" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.20"/>
<path d="M998 352h43" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.57"/>
<path d="M878 404h7" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.38"/>
<path d="M658 365h32" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.22"/>
<path d="M890 370h31" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.77"/>
<path d="M435 371h10" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.66"/>
<path d="M413 367h43" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.70"/>
<path d="M870 366h7" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.65"/>
<path d="M915 342h30" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.53"/>
<path d="M438 365h53" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.68"/>
<path d="M1028 352h37" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.75"/>
<path d="M960 350h8" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.45"/>
<path d="M284 343h48" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.51"/>
<path d="M305 351h23" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.60"/>
<path d="M569 359h43" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.73"/>
<path d="M34 396h11" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.69"/>
<path d="M867 365h65" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.24"/>
<path d="M64 386h59" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.47"/>
<path d="M7 350h22" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.45"/>
<path d="M394 370h38" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.25"/>
<path d="M992 401h10" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.41"/>
<path d="M247 402h63" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.25"/>
<path d="M1055 403h46" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.43"/>
<path d="M1003 344h62" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.20"/>
<path d="M573 403h35" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.61"/>
<path d="M202 404h56" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.53"/>
<path d="M97 377h12" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.41"/>
<path d="M162 360h48" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.58"/>
<path d="M874 400h22" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.71"/>
<path d="M536 362h38" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.48"/>
<path d="M409 346h39" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.74"/>
<path d="M120 357h21" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.27"/>
<path d="M290 397h61" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.22"/>
<path d="M818 392h18" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.77"/>
<path d="M372 401h54" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.77"/>
<path d="M11 389h34" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.49"/>
<path d="M901 401h37" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.59"/>
<path d="M777 384h46" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.52"/>
<path d="M680 391h58" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.77"/>
<path d="M984 369h24" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.34"/>
<path d="M110 368h51" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.26"/>
<path d="M781 354h36" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.77"/>
<path d="M500 351h22" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.59"/>
<path d="M1048 352h52" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.62"/>
<path d="M843 341h51" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.19"/>
<path d="M605 383h18" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.37"/>
<path d="M936 356h44" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.22"/>
<path d="M1044 356h53" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.35"/>
<path d="M618 385h15" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.77"/>
<path d="M144 379h61" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.49"/>
<path d="M521 355h10" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.23"/>
<path d="M59 340h12" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.64"/>
<path d="M64 397h10" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.54"/>
<path d="M415 400h25" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.30"/>
<path d="M251 366h55" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.66"/>
<path d="M144 354h53" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.41"/>
<path d="M331 384h60" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.78"/>
<path d="M393 403h17" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.68"/>
<path d="M74 404h58" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.49"/>
<path d="M514 348h7" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.20"/>
<path d="M960 376h59" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.71"/>
<path d="M1013 381h39" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.75"/>
<path d="M332 395h21" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.74"/>
<path d="M290 356h61" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.63"/>
<path d="M1044 381h64" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.21"/>
<path d="M632 361h13" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.36"/>
<path d="M803 388h7" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.70"/>
<path d="M635 354h48" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.60"/>
<path d="M612 340h8" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.67"/>
<path d="M981 373h27" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.63"/>
<path d="M638 399h52" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.53"/>
<path d="M632 361h58" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.26"/>
<path d="M624 397h38" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.39"/>
<path d="M126 373h20" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.25"/>
<path d="M461 348h38" stroke="#fff1c4" stroke-width="2" stroke-opacity="0.62"/>
<use href="#boat" transform="translate(119,378) scale(.96)"/><use href="#boat" transform="translate(980,365) scale(.59)"/><use href="#boat" transform="translate(874,391) scale(.77)"/>
<use href="#gull" transform="translate(156 158) scale(.9)"/><use href="#gull" transform="translate(202 144) scale(.7)"/><use href="#gull" transform="translate(125 126) scale(.5)"/><use href="#gull" transform="translate(802 96) scale(.8)"/><use href="#gull" transform="translate(848 111) scale(.5)"/>
<path d="M0 417H1080V608H0" fill="url(#quay)"/>
<path d="M0 451H1080M0 491H1080M0 565H1080M67 608L412 416M277 608L474 416M520 608L537 416M770 608L595 416M1030 608L656 416M0 510L342 416M1080 510L734 416" stroke="#ac7651" opacity=".35" stroke-width="2"/>
<path d="M0 417H1080M0 408H1080" stroke="#663e33" stroke-width="5"/>
<path d="M0 412H1080" stroke="#f4b875" stroke-width="4"/>
<path d="M0 414H1080" stroke="#693d2e" stroke-width="19" stroke-dasharray="8 29"/>
<path d="M214 422H861L725 452L632 446L452 467L263 448L0 462V451Z" fill="#764532" opacity=".39"/>
<use href="#wing"/><use href="#wing" transform="translate(1080 0) scale(-1 1)"/>
<path d="M379 125H701V436H617V293Q617 249 540 209Q463 249 463 293V436H379Z" fill="url(#stone)"/>
<path d="M379 125H701V436H617V293Q617 249 540 209Q463 249 463 293V436H379Z" fill="url(#wall)"/>
<path d="M456 436V291Q456 246 540 201Q624 246 624 291V436" stroke="#6e3b2b" stroke-width="12" fill="none"/>
<path d="M444 436V287Q444 236 540 190Q636 236 636 287V436" stroke="#ffce84" stroke-width="5" fill="none"/>
<path d="M463 295V436H477V296Q477 251 540 209Q463 248 463 295" fill="#77412e"/>
<path d="M377 126H703V163H377Z" fill="#9c6239"/>
<path d="M397 159H683M394 179H686" stroke="#754434" stroke-width="8"/>
<path d="M400 155H688M393 174H686" stroke="#ffc97b" stroke-width="4"/>
<rect x="394" y="136" width="285" height="17" fill="url(#carve)"/>
<path d="M370 130H710L696 116H384Z" fill="#f1b672" stroke="#824932" stroke-width="3"/>
<path d="M438 113H644" stroke="#ad6638" stroke-width="12" stroke-dasharray="10 5"/>
<use href="#pylon" transform="translate(400 146) scale(1.025)"/><use href="#pylon" transform="translate(680 146) scale(1.025)"/>
<path d="M220 432H478M603 432H860" stroke="#774630" stroke-width="10"/>
<path d="M214 438H866" stroke="#c88a53" stroke-width="7"/>
<path d="M207 442H873" stroke="#f6ca89" stroke-width="4"/>
<path d="M194 448H886" stroke="#966143" stroke-width="7"/>
<path d="M0 590L211 604H0M0 480L128 469L54 488L0 490M1080 508L906 514L1080 490M1080 578L841 566L1080 547" fill="#866042" opacity=".22"/>
</g>
<defs>
<g id="auto">
<ellipse cx="-7" cy="6" rx="125" ry="11" fill="#451c19" opacity=".28"/>
<path fill="#1e262d" d="M-117-9l-3-85 15-56q4-12 21-12H26q31 0 44 34l23 56-20 61Z"/>
<path d="M-111-126Q-108-160-85-160H22Q43-160 58-135Z" fill="#f9b62e"/>
<path fill="#ffc135" d="M-120-96l5-24H51l29 66-13 30-23 8h-162Z"/>
<path d="M-107-112H-55V-74H-107Z" fill="#34474b"/>
<path d="M-46-111H11L17-23H-46Z" fill="#131f26"/>
<path d="M22-112H49L70-69H26Z" fill="#536065"/>
<path d="M-120-50h73v34h-74M15-67h63l23 52H15Z" fill="#1b292f"/>
<path d="M-118-54h70M22-52h56" stroke="#ffd969" stroke-width="5"/>
<path d="M22-113H49L72-70H61L33-113" fill="#a2c2bc"/>
<circle cx="40" cy="-88" r="12" fill="#472f24"/>
<path d="M30-80q18-8 22 14H28Z" fill="#f5dab0"/>
<path d="M65-134l27 69M62-68l27 44" stroke="#172129" stroke-width="6"/>
<path d="M62-66Q88-77 98-58l4 24-36-2Z" fill="#e0941a"/>
<path d="M73-62l25-1 2 11H72Z" fill="#f6f4c7"/>
<g fill="#d9d8cd" stroke="#13191f" stroke-width="13"><circle cx="-76" cy="-16" r="20"/><circle cx="85" cy="-16" r="20"/></g>
<path d="M64-23q18-34 46-7" stroke="#ffb526" stroke-width="8" fill="none"/>
<path fill="#fa4642" d="M-121-40h9v15h-9z"/>
</g></defs><g id="person" transform="translate(540 194) scale(1.14)"><path d="M-35 292L-205 364L-108 364L35 296Z" fill="#533229" opacity=".36"/><ellipse cy="296" rx="62" ry="7" fill="#452d2d" opacity=".28"/><g>
  <defs>
    <linearGradient id="hikerDenim" x1="0" x2="1" y1=".55" y2=".4">
      <stop stop-color="#122538"/><stop offset=".51" stop-color="#203b50"/><stop offset=".89" stop-color="#334d5c"/><stop offset="1" stop-color="#5b6362"/>
    </linearGradient>
    <linearGradient id="hikerCotton" x1="0" y1=".6" x2="1" y2=".2">
      <stop stop-color="#a0491f"/><stop offset=".38" stop-color="#db731d"/><stop offset=".8" stop-color="#f6a32c"/><stop offset="1" stop-color="#ffca57"/>
    </linearGradient>
    <linearGradient id="hikerSkin" x1="0" y1=".6" x2="1" y2=".57">
      <stop stop-color="#74382a"/><stop offset=".53" stop-color="#a95530"/><stop offset=".93" stop-color="#d78248"/><stop offset="1" stop-color="#f1a453"/>
    </linearGradient>
    <linearGradient id="hikerCanvas" x1="0" y1=".81" x2="1" y2=".17">
      <stop stop-color="#112d38"/><stop offset=".48" stop-color="#15505a"/><stop offset=".87" stop-color="#217775"/><stop offset="1" stop-color="#569787"/>
    </linearGradient>
    <linearGradient id="hikerFlap" x1=".2" y1="1" x2=".77" y2="0">
      <stop stop-color="#145157"/><stop offset=".65" stop-color="#278581"/><stop offset="1" stop-color="#69a994"/>
    </linearGradient>
  </defs>
  <g id="legL">
    <path fill="#362832" d="M-28 273l13 1-1 15-15-1z"/>
    <path fill="#ded1b8" d="M-30 282q6-2 14 1l1 8-1 7-22 .6q-4-1-2-6l7-6z"/>
    <path fill="#fcf4da" d="M-16 283q1 5 1 10l-16 .5 1-6q8 1 14-4z"/>
    <path fill="#936342" d="M-31 282l5 .5-.6 5-7 1.5z"/>
    <path fill="#256264" d="M-21 283l4 1 .5 5-4-.2z"/>
    <path fill="#fff3d8" d="M-40 293l10 1 15-.5v4l-21 .8q-5-.5-4-5z"/>
    <path fill="#835e44" d="M-40 296l8 1.3 17-.8-.7 2.7-15.4.8-7.2-.9z"/>
    <path fill="url(#hikerDenim)" d="M-28 143l30 3 1 25-4 17-5 32-2 5 .2 8-4.5 32 1.5 7-2.8 6.6-18.6-1.3 1-9.4-1-30.3 1.7-14.3-1-6.5L-30 189q-2-29 2-46z"/>
    <path fill="#112638" d="M-28 145l28 5 1 27-3 16-5 28-11-3 8 6-8 2 5 2-2 15-4 25-5-11 2-27-4-7 8-7 3-17 6-18-6-9-9-7-6-2z"/>
    <path fill="#3d5866" d="M-28 171l7 24-5 20 2-25zM-29 220l14-5-8 6 8 4-10-1zM-26 238l5-9-1 24-5 12z"/>
    <path fill="#617077" d="M-5 192l-2 20-3 4zM-10 231l-1 15-3 8z"/>
    <path fill="#1a2f43" d="M-31 268l18-5-6 6 7 2-4 6-15-1z"/>
    <path fill="#3c5262" d="M-32 272l20 1-1.3 7-19-1.6z"/>
    <path fill="#8e8070" d="M-32 277l18.4 1.4-.2 1.6-18.7-1.3z"/>
  </g>
  <g id="legR">
    <path fill="#4e322d" d="M14 272l12-1 2 16-14 1z"/>
    <path fill="#ebdfc7" d="M14 281l13-.7 5 6 7 4q3 2 1 6l-26 2q-3-3 0-17z"/>
    <path fill="#fbf4df" d="M18 288l9-3 12 6-5 3-16-.7z"/>
    <path fill="#a26540" d="M23 281l4-1 5 6-6 1.5z"/>
    <path fill="#347273" d="M14 282h4l1 6-5 1z"/>
    <path fill="#fff6df" d="M13 292l12 1 16-.8-.2 3.4-12 2-16-.5z"/>
    <path fill="#925e37" d="M13 296l14 .3 14-1.4-.7 2.4-9 1.6-17.6.1z"/>
    <path fill="url(#hikerDenim)" d="M-1 145l28-2q5 12 4 31l-1 26 .8 16-1 7 2 25-2 16 1.7 8-2.3 5-17.5.8-2.7-7.5 1.6-6.5-4.2-29.5.1-10-2-8-3.2-27Q.5 178-2 172l-1-14z"/>
    <path fill="#142b40" d="M-1 146l29 4-3 11-15 8 10 2-13 3 4 9-1 26 9 9-10-4 12 11-9-1 6 13-2 18 3 11-8-4-4-28v-9l-3-12-4-33-3-11z"/>
    <path fill="#405d6d" d="M30 176l-5 26 3 11-9 4 9 2-13 1 13 3 2 11-1-11 2-8zM30 235l-5 12-1 17-4 5 9-4z"/>
    <path fill="#be8151" d="M30 165q1 6 1 14l-.4 37-1 5 .8 8-2-6 1-7-1-15zM31 235l1 13-2 18-1-4z"/>
    <path fill="#172c40" d="M10 264l9 3 8-1-11 4 13 .5-2 6-16 1-2-7z"/>
    <path fill="#405766" d="M10 272l21-1 .5 6.5-20 1.5z"/>
    <path fill="#ab906a" d="M11 277l20-1.3.5 1.8-20 1.5z"/>
  </g>
  <path fill="url(#hikerSkin)" d="M-47 100l12 1q1 13-2 23l-1.4 18 2 9.5 1 9.5q-2 1-3-1l-1-4 .8 9.3q-2 2.1-3 0-3.5 1.8-5-2l-2.5-7.2 1.2-12.4-2.4-28.3z"/>
  <path fill="#7d3b26" d="M-48 105l13-1-2 9-5 6-3-5 1 25-3-11zM-49 153l4 8 2 3-3-.4z"/>
  <path fill="#16313b" d="M-48 141l10-1.7.6 5-11 1.5z"/>
  <rect x="-48.4" y="139.7" width="6.4" height="6.8" fill="#32535b" stroke="#142c3c" stroke-width="1" rx="1.5"/>
  <path fill="url(#hikerSkin)" d="M34 102l13-2 2.2 14-1.7 14-2 16 1 11-3 8q-1.5 3-3.6 2-2.8 1.4-3.8-1.4l.8-8-2.3 3.4q-2.1-.1-1-5l1.7-7 1-4-1.4-14-1.4-13z"/>
  <path fill="#ef9c4b" d="M46.8 106l2.4 8-3.7 30 1 11-2.8 7 .6-7.4-.4-12.5 2.6-26z"/>
  <path fill="#703326" d="M35 116l-1-11 12-1-5 8-2 8-1 14zM35 163l2-7 1 8-1 1z"/>
  <path fill="url(#hikerCotton)" d="M-11 41l-20 8q-6 2-9 9l-4 15-2.6 12-1 10-1 10 13 4 4-11 2-9 2 21-2 20-2 9 .6 8 8 4 14 3 29-1 12-5-1-9 .7-10-3.5-21 2-20 4 19 15.2-3-1.3-10-.1-9-2-8-2-11q-1-13-11-17l-23-8z"/>
  <path fill="#a84d1d" d="M-34 51q8 6 7 21l8 46 7 26 19 6-11 3-19-2-8-4 3-8 6-3-7-2 2-24-3-20-5 12-3-7-3-16 5 8 5-19z"/>
  <path fill="#e38c21" d="M-43 71l3-12 5-6-1 17-4 9-2 6-3-4zM-31 138l8-2 6 6-6-1-7 5z"/>
  <path fill="#ffc24a" d="M-39 59l5-6-1.4 10-4.8 9zM-42 81l4 7-6-2z"/>
  <path fill="#b55820" d="M29 62l6 11-2 11 8 12-8-3-2-5-2 21 3 20-7 5 6 5-12 5 10 3-20 4 13-11-3-54z"/>
  <path fill="#ffcc56" d="M33 53l6 6 3 13-6-5 6 13-8 3 9 1 2 9-7-2 6 7 4-2-1-11-3-12-1-11-4-7zM26 117l4 11-5 3zM28 139l3 1 .3 6-12 4z"/>
  <path fill="#ffdc75" d="M29 49l7 2q7 5 7 14l3 15-4-9-4-12zM45 84l3 7-1.6 3z"/>
  <path fill="#853f1f" d="M-48 96l14 3 .5 10-2 3-13-4zM34 100l14-4 1 10-13 4z"/>
  <path fill="#e29736" d="M-49 96l14 2 1 10-14-3z"/>
  <path fill="#f9b83a" d="M-47 96l12 2 .4 3-12-2zM33 98l15-3 1 9-14 3z"/>
  <path fill="#ffda71" d="M34 98l14-3 .4 3-11 2 9 1-6 2-6 1z"/>
  <path fill="#a8542c" d="M-9 29l18 1 2 13 4 4-12 9-16-11 3-5z"/>
  <path fill="#733326" d="M-10 29l19 2-.2 6-9 9-10-5z"/>
  <path fill="#e79345" d="M9 31l2 10 3 5-4 2-3-9z"/>
  <path fill="#ad521e" d="M-15 45l4-6q11 3.5 22 .4l4 6-5 7h-19z"/>
  <path fill="#f5a847" d="M-13 40q13 3.5 25-.4l2 6q-9 4-27 .3z"/>
  <path fill="#ffda74" d="M-2 42q8 0 14-2l1 2.5-11 1z"/>
  <path fill="url(#hikerSkin)" d="M-15 16l29-1-.5 6q4-3 3 2l-2 6-2 1q-1 5-6 8l-14-.6q-6-3-7-8l-2-1-1-6q0-2 2-2z"/>
  <path fill="#211d22" d="M-14 24q-4-5-2-13l1-3 2 .6q-2-3-1-5l4 1Q-8 1-2 .5l4 .7 3-1q7 1 8 6 5 3 3 12l-2 5-1-1-1 7-4 5-3 .4-5.5 1.3-7-1-3-3-2.5-4z"/>
  <path fill="#372b2b" d="M-15 12q6-8 15-8L-6 7Q3 0 10 4L7 5q9-1 8 9l-3 5-2-8-7 3 4-4-10 4 3-4Q-6 14-15 12z"/>
  <path fill="#845239" d="M1 1l4-.8q7 1 8 6 4 2 3 10l-2 3q.7-7-3-11l-3-2 2-1z"/>
  <path fill="#ffae54" d="M7 1q5 1 6 5 4 2 3 10l-1 2q1-7-3-11.5z"/>
  <path fill="none" stroke="#132d36" stroke-width="8" stroke-linecap="round" d="M-14 76l-6-25-3-2-5 4-1 28 4 19M14 76l5-25 3-2 4 4 2 24-4 25"/>
  <path fill="none" stroke="#2e6968" stroke-width="2.4" d="M-21 51l-3-1-2 4-1 21M26 78l-1-19-3-8-2 1"/>
  <path fill="none" stroke="#182e31" stroke-width="3.6" d="M-9 59q0-9 4-10h8q5 0 5 10"/>
  <path fill="#683e23" opacity=".53" d="M-26 70l44 2 9 58-6 11-33 4-13-4-4-35z"/>
  <path fill="#182f39" d="M-28 83q0-26 14-27L3 54q18-1 21 14l3 44-1 18q-1 6-8 8l-35 .8q-11-1-12-12z"/>
  <path fill="url(#hikerCanvas)" d="M-26 78q-.1-17 11-20l18-2.5q16-.5 18 12l3.5 40 .2 18q-1 9-10 10l-30 .5q-10 0-11-9z"/>
  <path fill="#193643" d="M-28 95l9 2 .5 33-8 .5-3-5z"/>
  <path fill="#2a6669" d="M-29 93l9 3v25l-6.5-2zM16 97l11-3-1 26-7 3z"/>
  <path fill="#51927d" d="M19 96l8-2-1.5 19-2 4z"/>
  <path fill="#0e3540" d="M-24 73l2 15q23 8 42-2l3-13-16-10z"/>
  <path fill="url(#hikerFlap)" d="M-25 82l1-11q1-10 10-12l17-3q16 0 18 11l1 14q-5 5-22 6-16 1-25-5z"/>
  <path fill="none" stroke="#97b392" stroke-width=".9" d="M-23 81q19 8 43-.6L19 68"/>
  <path fill="#91b69a" d="M-8 59l10-3q16-1 19 11l-4-4-8-3z"/>
  <path fill="#102c35" d="M-17 87l6 1-1 21-4 1zM8 87l6-.4-1 22-4 2z"/>
  <path fill="#b76432" d="M-17 76l5 .3-.6 28-4-.2zM8.5 76l5-.3.2 27-4.7.6z"/>
  <path fill="#f0a655" d="M-14 76h2l-.5 21-1.5 1zM11 76l2-.3.4 26-1.7.4z"/>
  <path fill="none" stroke="#ecd7a2" stroke-width="1.6" d="M-18 88h7v6h-7zM8 88h7v6H8z"/>
  <path fill="#0a2934" d="M-19 107l32-2 4 22-4 3-29-1z"/>
  <path fill="url(#hikerCanvas)" d="M-17 107l28-2q5 0 5 5l.3 13q0 4-5 4l-23 1q-6-.5-6-5z"/>
  <path fill="none" stroke="#93b091" stroke-width="1.1" d="M-17 112l32-1.3M-15 126l28-.5"/>
  <path fill="#e2954f" d="M9 110h3l1 7-3 .7z"/>
  <path fill="#ad6034" d="M-6 69l5-4 5 4-5 6z"/>
  <path fill="#f2c375" d="M-6 69l5-4 5 4-5 3z"/>
  <path fill="#20323a" d="M-27 127q21 7 51-1l-.6 6-7 5-28 .7-12-2z"/>
  <path fill="#b56b32" d="M-23 133q23 5 46-1l-2 3-5 2-28 .7-9-2z"/>
  <path fill="#dda559" d="M7 135l16-3-3 3-8 1.6z"/>
</g></g>

<g id="traffic" visibility="hidden">
<use id="car1" href="#auto"/><use id="car2" href="#auto"/>
</g></svg>
<svg id="overlay" viewBox="0 0 1080 608" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<g id="photoGuides" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path id="arch" d="M478 418V292Q478 247 540 216Q602 247 602 292V418Z" stroke-dasharray="12 10" stroke-width="5"/>
<g id="target" stroke="#ffe576">
<rect id="ghost" x="-60" y="-12" width="120" height="324" rx="14" stroke-dasharray="9 7" stroke-width="3" fill="#ffe57619"/>
<path stroke-width="6" d="M-63 18v-32h34M29-14h34v32M63 280v34h-34M-29 314h-34v-34"/>
<path d="M-27 299H27" stroke-width="4"/>
</g>
<path id="move" stroke="white" stroke-width="8" d="M0 0h57M35-22L57 0L35 22"/></g>
<path id="corners" d="M72 24H24V72 M1008 24H1056V72 M24 536V584H72 M1008 584H1056V536" fill="none" stroke="white" stroke-width="6"/>
<g id="cropGuides" visibility="hidden"><path d="M369 0V608M711 0V608" fill="none" stroke="white" stroke-width="4" stroke-dasharray="12 9"/><rect id="track" width="336" y="3" height="602" x="371" fill="#9affd618" stroke="#007752" stroke-width="6"/></g>
</svg><span id="label"></span><span id="feedback"></span>`;
