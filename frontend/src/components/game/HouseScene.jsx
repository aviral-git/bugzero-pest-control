/* The five cutaway buildings. The game engine shows one at a time and draws the pests on top. */
export default function HouseScene() {
  return (
    <svg
      id="house"
      viewBox="0 24 900 690"
      role="group"
      aria-label="Cutaway of a building with pests hiding in it"
    >
      <defs>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#C9704B" />
          <stop offset="1" stopColor="#A9522F" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#A6744A" />
          <stop offset="1" stopColor="#8C5D38" />
        </linearGradient>
        <linearGradient id="kit" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FBF8F2" />
          <stop offset="1" stopColor="#EFE9DE" />
        </linearGradient>
        <linearGradient id="bed" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#DCE7E3" />
          <stop offset="1" stopColor="#C9D8D3" />
        </linearGradient>
        <linearGradient id="att" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#E9DCC8" />
          <stop offset="1" stopColor="#F3EADB" />
        </linearGradient>
        <pattern id="tile" width="26" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 4Q13 22 26 4" fill="none" stroke="#8E4123" strokeOpacity=".45" strokeWidth="2.5" />
        </pattern>
        <radialGradient id="glow">
          <stop stopColor="#FFE9B0" stopOpacity=".95" />
          <stop offset="1" stopColor="#FFE9B0" stopOpacity="0" />
        </radialGradient>
        <clipPath id="bc">
          <path d="M486 274H800V548H486Z" />
        </clipPath>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#A07A54" />
          <stop offset=".45" stopColor="#83603F" />
          <stop offset="1" stopColor="#67482F" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#E3E7E8" />
          <stop offset="1" stopColor="#BAC2C5" />
        </linearGradient>
        <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#A9DCE8" />
          <stop offset="1" stopColor="#5FB1C6" />
        </linearGradient>
        <linearGradient id="conc" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#D3D2CD" />
          <stop offset="1" stopColor="#B7B5AE" />
        </linearGradient>
        <radialGradient id="beam">
          <stop offset=".35" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="dark" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="720">
          <rect width="900" height="720" fill="#fff" />
          <circle id="spot" cx="450" cy="380" r="125" fill="url(#beam)" />
        </mask>
      </defs>
      <g className="scene" id="s-house">
        <rect x="0" y="562" width="900" height="160" fill="url(#soil)" />
        <path d="M0 600Q220 588 450 602T900 596V640Q660 628 430 642T0 634Z" fill="#fff" opacity=".06" />
        <ellipse cx="58" cy="612" rx="17" ry="9" fill="#B99C78" />
        <ellipse cx="182" cy="682" rx="22" ry="10" fill="#A58A69" />
        <ellipse cx="330" cy="694" rx="13" ry="7" fill="#B99C78" />
        <ellipse cx="620" cy="690" rx="20" ry="9" fill="#A58A69" />
        <ellipse cx="846" cy="640" rx="18" ry="10" fill="#B99C78" />
        <ellipse cx="772" cy="696" rx="14" ry="7" fill="#A58A69" />
        <ellipse cx="26" cy="676" rx="12" ry="7" fill="#A58A69" />
        <rect x="0" y="560" width="900" height="11" fill="#C6BFAD" />
        <path
          d="M98 566C96 596 78 610 70 640M98 566C106 600 128 612 130 650M98 566C92 590 60 590 42 604"
          fill="none"
          stroke="#7A5A3C"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M470 652C410 652 380 612 322 612S246 600 214 570"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M500 650C580 660 626 616 706 618S776 596 790 570"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M440 660C360 684 260 668 236 640"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="470" cy="652" rx="74" ry="31" fill="#4A3220" />
        <ellipse cx="470" cy="652" rx="62" ry="22" fill="#5B402A" />
        <ellipse cx="436" cy="648" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="452" cy="660" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="474" cy="643" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="492" cy="658" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="510" cy="649" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="464" cy="655" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="480" cy="566" rx="430" ry="13" fill="#2B211B" opacity=".08" />
        <path d="M84 562C98 452 90 342 60 238L74 236C108 344 116 452 108 562Z" fill="#9A8064" />
        <g stroke="#7F674D" strokeWidth="3" strokeLinecap="round">
          <path d="M95 500H110M97 450H112M95 400H109M90 350H104M82 300H95" />
        </g>
        <path
          d="M66 236C30 190-10 196-34 226 4 214 34 222 66 236ZM66 236C74 176 110 150 150 158 108 172 88 200 66 236ZM66 236C40 244 14 268 10 304 28 276 46 254 66 236Z"
          fill="#5F8F5A"
        />
        <path
          d="M66 236C60 180 24 156-14 160 24 174 46 200 66 236ZM66 236C104 200 148 208 166 244 130 226 100 226 66 236ZM66 236C96 246 120 270 122 306 106 278 90 254 66 236Z"
          fill="#477A48"
        />
        <circle cx="58" cy="248" r="10" fill="#8A6B45" />
        <circle cx="76" cy="251" r="10" fill="#785A37" />
        <path d="M146 266L298 82H702L854 266Z" fill="url(#roof)" />
        <path d="M146 266L298 82H702L854 266Z" fill="url(#tile)" />
        <path d="M290 74H710Q718 74 718 82T710 91H290Q282 91 282 82T290 74Z" fill="#8E4123" />
        <path d="M218 250L327 118H673L782 250Z" fill="url(#att)" />
        <path d="M218 250L327 118H673L782 250L770 250L667 128H333L230 250Z" fill="#6E3219" opacity=".28" />
        <g fill="url(#wood)">
          <path d="M320 126H336V250H320ZM492 118H508V250H492ZM664 126H680V250H664ZM262 194H740V207H262Z" />
        </g>
        <g>
          <path d="M560 206H638V250H560Z" fill="#C79A66" />
          <path d="M592 206H606V250H592Z" fill="#E3C49A" />
          <path d="M560 206H638V212H560Z" fill="#A97C4B" />
          <path d="M700 226H742V250H700Z" fill="#B7864F" />
        </g>
        <path d="M186 262H816V562H186Z" fill="#FFFDF8" />
        <path d="M140 258H860V272H140Z" fill="#8C5D38" />
        <path d="M186 272H816V278H186Z" fill="#2B211B" opacity=".08" />
        <path d="M186 546H816V562H186Z" fill="#A85B3C" />
        <g stroke="#8E4123" strokeOpacity=".5" strokeWidth="2">
          <path d="M240 546V562M300 546V562M360 546V562M420 546V562M480 546V562M540 546V562M600 546V562M660 546V562M720 546V562M780 546V562" />
        </g>
        <path d="M202 278H470V546H202Z" fill="url(#kit)" />
        <path d="M486 278H800V546H486Z" fill="url(#bed)" />
        <path d="M202 536H470V546H202ZM486 536H800V546H486Z" fill="#B98B5E" />
        <path d="M202 372H384V438H202Z" fill="#fff" />
        <g stroke="#DDD6C8" strokeWidth="2">
          <path d="M202 394H384M202 416H384M232 372V438M262 372V438M292 372V438M322 372V438M352 372V438" />
        </g>
        <path d="M210 296H346V356H210Z" fill="#B8C4B4" />
        <path d="M210 350H346V356H210Z" fill="#9DAA99" />
        <path d="M278 296V356" stroke="#9DAA99" strokeWidth="3" />
        <g fill="#6F7B6B">
          <circle cx="270" cy="342" r="3" />
          <circle cx="286" cy="342" r="3" />
        </g>
        <path d="M202 450H384V538H202Z" fill="#B8C4B4" />
        <path d="M196 436H390V452H196Z" fill="#F7F5F1" />
        <path d="M196 449H390V453H196Z" fill="#CFC8BA" />
        <path d="M292 453V538" stroke="#9DAA99" strokeWidth="3" />
        <g fill="#6F7B6B">
          <path d="M276 470H282V494H276ZM302 470H308V494H302Z" />
        </g>
        <path
          d="M360 436V400C360 382 334 382 334 398"
          fill="none"
          stroke="#8B9296"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path d="M216 436V414H254V436Z" fill="#4C5357" />
        <path d="M211 412H259" stroke="#30363A" strokeWidth="5" strokeLinecap="round" />
        <path d="M230 408H240" stroke="#30363A" strokeWidth="6" strokeLinecap="round" />
        <path d="M402 326H460V538H402Z" fill="url(#wood)" />
        <path
          d="M411 338H451V416H411ZM411 430H451V524H411Z"
          fill="none"
          stroke="#6E4526"
          strokeOpacity=".55"
          strokeWidth="3"
        />
        <circle cx="450" cy="423" r="4.5" fill="#E8C98E" />
        <g clipPath="url(#bc)">
          <circle cx="734" cy="350" r="110" fill="url(#glow)" />
        </g>
        <path d="M516 304H616V398H516Z" fill="#fff" />
        <path d="M524 312H608V390H524Z" fill="#CFE5F0" />
        <path d="M524 390V368Q546 352 566 368T608 362V390Z" fill="#7FA77A" />
        <path d="M563 312H569V390H563ZM524 348H608V354H524Z" fill="#fff" />
        <path d="M510 398H622V405H510Z" fill="#E6DECF" />
        <path d="M734 278V322" stroke="#4C5357" strokeWidth="3" />
        <path d="M714 346L722 322H746L754 346Z" fill="#fff" />
        <path d="M714 346H754V350H714Z" fill="#F2D58F" />
        <path d="M776 424H794V538H776Z" fill="#8C5D38" />
        <path d="M514 462H526V538H514Z" fill="#8C5D38" />
        <path d="M520 500H784V524H520Z" fill="#A6744A" />
        <path d="M526 474Q526 464 538 464H776V502H526Z" fill="#fff" />
        <path d="M526 478Q560 470 592 474T676 470V508H526Z" fill="#7C98A6" />
        <path d="M526 496H676V508H526Z" fill="#68838F" />
        <path d="M704 452Q706 444 716 444H764Q774 444 774 454V470H704Z" fill="#F3EFE7" />
        <path d="M704 464H774V470H704Z" fill="#DCD5C7" />
        <path
          d="M206 562C202 520 210 500 204 470S209 430 204 396"
          fill="none"
          stroke="#7A5636"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M796 562C800 536 792 516 797 492"
          fill="none"
          stroke="#7A5636"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(156 562) scale(1)">
          <path d="M-26 -40C-34 -24 -28 0 -16 0H16C28 0 34 -24 26 -40Z" fill="#B5653F" />
          <rect x="-30" y="-48" width="60" height="10" fill="#9A5130" />
          <ellipse cx="0" cy="-47" rx="25" ry="3.5" fill="#9CC3D2" />
        </g>
        <rect x="816" y="544" width="64" height="18" fill="#C9C0AE" />
        <g transform="translate(856 544) scale(1)">
          <path d="M-14 -44H14L9 0H-9Z" fill="#B5653F" />
          <path
            d="M0 -42C-24 -58 -22 -80 -18 -92 -6 -80 0 -64 0 -42ZM0 -42C24 -58 26 -80 20 -92 8 -80 2 -64 0 -42ZM0 -42C-6 -68 -2 -90 2 -100 8 -84 8 -62 0 -42Z"
            fill="#5F8F5A"
          />
        </g>
      </g>
      <g className="scene" id="s-flat" display="none">
        <rect x="20" y="250" width="70" height="312" fill="#E7E4DE" />
        <rect x="800" y="190" width="84" height="372" fill="#E7E4DE" />
        <rect x="96" y="330" width="50" height="232" fill="#E7E4DE" />
        <rect x="0" y="562" width="900" height="160" fill="#8D8A84" />
        <rect x="0" y="560" width="900" height="11" fill="#C6BFAD" />
        <ellipse cx="480" cy="566" rx="430" ry="13" fill="#2B211B" opacity=".08" />
        <rect x="160" y="72" width="600" height="492" fill="#FBF8F2" />
        <rect x="148" y="58" width="624" height="18" fill="#5E6A6E" rx="3" />
        <rect x="600" y="34" width="90" height="26" fill="#8B9296" rx="3" />
        <rect x="612" y="24" width="20" height="12" fill="#5E6A6E" />
        <rect x="174" y="84" width="496" height="212" fill="url(#bed)" />
        <rect x="174" y="316" width="496" height="232" fill="url(#kit)" />
        <rect x="684" y="84" width="62" height="620" fill="#CFCBC2" />
        <path
          d="M702 84V690"
          fill="none"
          stroke="#8B9296"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M728 84V690"
          fill="none"
          stroke="#B7864F"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="696" y="170" width="40" height="6" fill="#6F7679" />
        <rect x="696" y="300" width="40" height="6" fill="#6F7679" />
        <rect x="696" y="430" width="40" height="6" fill="#6F7679" />
        <rect x="696" y="580" width="40" height="6" fill="#6F7679" />
        <rect x="214" y="122" width="80" height="84" fill="#fff" rx="2" />
        <rect x="221" y="129" width="66" height="70" fill="#CFE5F0" />
        <rect x="251.0" y="129" width="6" height="70" fill="#fff" />
        <rect x="210" y="356" width="80" height="84" fill="#fff" rx="2" />
        <rect x="217" y="363" width="66" height="70" fill="#CFE5F0" />
        <rect x="247.0" y="363" width="6" height="70" fill="#fff" />
        <circle cx="470" cy="142" r="80" fill="url(#glow)" />
        <path
          d="M470 84V128"
          fill="none"
          stroke="#4C5357"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M450 152L458 128H482L490 152Z" fill="#fff" />
        <rect x="450" y="151" width="40" height="4" fill="#F2D58F" />
        <rect x="564" y="184" width="18" height="104" fill="#8C5D38" rx="3" />
        <rect x="330" y="224" width="12" height="64" fill="#8C5D38" rx="3" />
        <rect x="334" y="252" width="240" height="22" fill="#A6744A" />
        <rect x="340" y="216" width="224" height="38" fill="#fff" rx="8" />
        <path d="M340 230Q380 220 420 226T480.0 222V258H340Z" fill="#C98A6B" />
        <rect x="492" y="198" width="68" height="28" fill="#F3EFE7" rx="8" />
        <rect x="610" y="150" width="50" height="146" fill="#A6744A" rx="3" />
        <path
          d="M635 156V290"
          fill="none"
          stroke="#6E4526"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="174" y="288" width="496" height="8" fill="#B98B5E" />
        <rect x="160" y="296" width="600" height="20" fill="#E6E0D4" />
        <circle cx="560" cy="360" r="80" fill="url(#glow)" />
        <path
          d="M560 316V346"
          fill="none"
          stroke="#4C5357"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M540 370L548 346H572L580 370Z" fill="#fff" />
        <rect x="540" y="369" width="40" height="4" fill="#F2D58F" />
        <rect x="340" y="462" width="190" height="86" fill="#B8C4B4" />
        <path
          d="M435.0 464V546"
          fill="none"
          stroke="#9DAA99"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="421.0" y="480" width="5" height="22" fill="#6F7B6B" rx="2" />
        <rect x="444.0" y="480" width="5" height="22" fill="#6F7B6B" rx="2" />
        <rect x="334" y="448" width="202" height="16" fill="#F7F5F1" />
        <rect x="334" y="461" width="202" height="4" fill="#CFC8BA" />
        <rect x="352" y="360" width="160" height="50" fill="#B8C4B4" rx="3" />
        <path
          d="M432 362V408"
          fill="none"
          stroke="#9DAA99"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M500 448V416C500 400 476 400 476 414"
          fill="none"
          stroke="#8B9296"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="566" y="372" width="76" height="174" fill="#E3E7E8" rx="6" />
        <path
          d="M566 432H642"
          fill="none"
          stroke="#BAC2C5"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M576 392V416M576 446V480"
          fill="none"
          stroke="#8B9296"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="196" y="484" width="118" height="44" fill="#7C98A6" rx="10" />
        <rect x="188" y="498" width="20" height="42" fill="#68838F" rx="8" />
        <rect x="302" y="498" width="20" height="42" fill="#68838F" rx="8" />
        <rect x="200" y="460" width="110" height="34" fill="#8CA7B4" rx="10" />
        <rect x="174" y="540" width="496" height="8" fill="#B98B5E" />
        <rect x="76" y="300" width="98" height="12" fill="#D8D2C5" />
        <rect x="76" y="548" width="98" height="14" fill="#D8D2C5" />
        <path
          d="M82 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M96 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M110 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M124 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M138 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M152 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M166 242V300"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M82 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M96 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M110 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M124 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M138 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M152 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M166 490V548"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M78 240H172M78 488H172"
          fill="none"
          stroke="#5E6A6E"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="174" y="574" width="496" height="130" fill="#6F6C67" />
        <rect x="286" y="574" width="16" height="130" fill="#8D8A84" />
        <rect x="520" y="574" width="16" height="130" fill="#8D8A84" />
        <rect x="174" y="690" width="496" height="14" fill="#5B5854" />
        <rect x="200" y="694" width="40" height="4" fill="#E8D28A" />
        <rect x="330" y="694" width="40" height="4" fill="#E8D28A" />
        <rect x="400" y="694" width="40" height="4" fill="#E8D28A" />
        <rect x="570" y="694" width="40" height="4" fill="#E8D28A" />
        <g transform="translate(400 690) scale(1)">
          <path d="M-84 0V-24Q-82 -34 -66 -36L-44 -60H24L52 -36Q82 -34 84 -20V0Z" fill="#C9704B" />
          <path d="M-52 -38L-37 -54H-10V-38ZM-3 -54H20L38 -38H-3Z" fill="#CFE5F0" />
          <circle cx="-48" cy="0" r="16" fill="#2B2B2B" />
          <circle cx="48" cy="0" r="16" fill="#2B2B2B" />
          <circle cx="-48" cy="0" r="7" fill="#C9C9C9" />
          <circle cx="48" cy="0" r="7" fill="#C9C9C9" />
        </g>
        <rect x="196" y="624" width="70" height="66" fill="#5F8F9E" rx="8" />
        <path
          d="M196 642H266M196 662H266"
          fill="none"
          stroke="#4A7683"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(124 548) scale(1)">
          <path d="M-26 -40C-34 -24 -28 0 -16 0H16C28 0 34 -24 26 -40Z" fill="#B5653F" />
          <rect x="-30" y="-48" width="60" height="10" fill="#9A5130" />
          <ellipse cx="0" cy="-47" rx="25" ry="3.5" fill="#9CC3D2" />
        </g>
      </g>
      <g className="scene" id="s-cafe" display="none">
        <rect x="0" y="562" width="900" height="160" fill="url(#soil)" />
        <path d="M0 600Q220 588 450 602T900 596V640Q660 628 430 642T0 634Z" fill="#fff" opacity=".06" />
        <ellipse cx="58" cy="612" rx="17" ry="9" fill="#B99C78" />
        <ellipse cx="182" cy="682" rx="22" ry="10" fill="#A58A69" />
        <ellipse cx="330" cy="694" rx="13" ry="7" fill="#B99C78" />
        <ellipse cx="620" cy="690" rx="20" ry="9" fill="#A58A69" />
        <ellipse cx="846" cy="640" rx="18" ry="10" fill="#B99C78" />
        <ellipse cx="772" cy="696" rx="14" ry="7" fill="#A58A69" />
        <ellipse cx="26" cy="676" rx="12" ry="7" fill="#A58A69" />
        <rect x="0" y="560" width="900" height="11" fill="#C9C5BC" />
        <ellipse cx="480" cy="566" rx="430" ry="13" fill="#2B211B" opacity=".08" />
        <rect x="96" y="190" width="716" height="372" fill="#FFFDF8" />
        <rect x="84" y="176" width="740" height="18" fill="#8E4123" rx="3" />
        <rect x="110" y="204" width="300" height="344" fill="#F3EADB" />
        <rect x="424" y="204" width="210" height="344" fill="#EEF1F0" />
        <rect x="648" y="204" width="150" height="344" fill="#E6DCCB" />
        <rect x="424" y="236" width="210" height="2" fill="#D5DBDA" />
        <rect x="424" y="266" width="210" height="2" fill="#D5DBDA" />
        <rect x="424" y="296" width="210" height="2" fill="#D5DBDA" />
        <rect x="424" y="326" width="210" height="2" fill="#D5DBDA" />
        <rect x="424" y="356" width="210" height="2" fill="#D5DBDA" />
        <rect x="424" y="386" width="210" height="2" fill="#D5DBDA" />
        <rect x="424" y="416" width="210" height="2" fill="#D5DBDA" />
        <rect x="454" y="204" width="2" height="232" fill="#D5DBDA" />
        <rect x="484" y="204" width="2" height="232" fill="#D5DBDA" />
        <rect x="514" y="204" width="2" height="232" fill="#D5DBDA" />
        <rect x="544" y="204" width="2" height="232" fill="#D5DBDA" />
        <rect x="574" y="204" width="2" height="232" fill="#D5DBDA" />
        <rect x="604" y="204" width="2" height="232" fill="#D5DBDA" />
        <rect x="132" y="232" width="150" height="118" fill="#fff" rx="3" />
        <rect x="140" y="240" width="134" height="102" fill="#CFE5F0" />
        <path d="M140 342V318Q180 300 214 316T274 308V342Z" fill="#7FA77A" />
        <rect x="204" y="240" width="5" height="102" fill="#fff" />
        <circle cx="178" cy="242" r="80" fill="url(#glow)" />
        <path
          d="M178 204V228"
          fill="none"
          stroke="#4C5357"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M158 252L166 228H190L198 252Z" fill="#fff" />
        <rect x="158" y="251" width="40" height="4" fill="#F2D58F" />
        <circle cx="340" cy="242" r="80" fill="url(#glow)" />
        <path
          d="M340 204V228"
          fill="none"
          stroke="#4C5357"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M320 252L328 228H352L360 252Z" fill="#fff" />
        <rect x="320" y="251" width="40" height="4" fill="#F2D58F" />
        <rect x="156" y="470" width="88" height="9" fill="#8C5D38" rx="4" />
        <rect x="196" y="478" width="8" height="66" fill="#4C5357" />
        <rect x="176" y="540" width="48" height="6" fill="#4C5357" rx="3" />
        <rect x="120" y="500" width="36" height="8" fill="#A6744A" rx="4" />
        <path
          d="M125 508V545M151 508V545"
          fill="none"
          stroke="#6E4526"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="119.5" y="440" width="7" height="62" fill="#A6744A" rx="3" />
        <rect x="244" y="500" width="36" height="8" fill="#A6744A" rx="4" />
        <path
          d="M249 508V545M275 508V545"
          fill="none"
          stroke="#6E4526"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="274.5" y="440" width="7" height="62" fill="#A6744A" rx="3" />
        <rect x="177" y="456" width="18" height="14" fill="#fff" rx="4" />
        <path
          d="M195 460Q203 463 195 467"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="213" y="456" width="18" height="14" fill="#fff" rx="4" />
        <path
          d="M231 460Q239 463 231 467"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="306" y="448" width="96" height="98" fill="#8C5D38" rx="4" />
        <rect x="300" y="440" width="108" height="10" fill="#6E4526" rx="3" />
        <rect x="314" y="396" width="82" height="44" fill="#CFE5F0" rx="5" opacity=".85" />
        <rect x="314" y="396" width="82" height="5" fill="#6E4526" rx="2" />
        <path d="M326 438Q328 420 342 420T358 438Z" fill="#C9704B" />
        <path d="M364 438V424H388V438Z" fill="#F2D58F" />
        <rect x="364" y="424" width="24" height="5" fill="#fff" />
        <path d="M470 262H590L610 306H450Z" fill="url(#steel)" />
        <rect x="506" y="204" width="48" height="60" fill="#BAC2C5" />
        <rect x="436" y="444" width="188" height="102" fill="url(#steel)" rx="3" />
        <rect x="430" y="436" width="200" height="11" fill="#8B9296" rx="3" />
        <rect x="452" y="464" width="76" height="64" fill="#4C5357" rx="5" />
        <rect x="460" y="474" width="60" height="34" fill="#F2B25C" rx="4" opacity=".8" />
        <path
          d="M548 470H608M548 492H608M548 514H608"
          fill="none"
          stroke="#8B9296"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="470" y="410" width="50" height="26" fill="#4C5357" rx="4" />
        <path
          d="M462 408H528"
          fill="none"
          stroke="#30363A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="560" y="418" width="46" height="18" fill="#C9704B" rx="4" />
        <rect x="660" y="300" width="128" height="8" fill="#A6744A" />
        <rect x="660" y="380" width="128" height="8" fill="#A6744A" />
        <rect x="660" y="460" width="128" height="8" fill="#A6744A" />
        <rect x="668" y="262" width="30" height="38" fill="#C79A66" rx="3" />
        <rect x="704" y="272" width="30" height="28" fill="#C9704B" rx="3" />
        <rect x="742" y="256" width="34" height="44" fill="#F3EFE7" rx="3" />
        <rect x="670" y="344" width="42" height="36" fill="#B8C4B4" rx="3" />
        <rect x="724" y="338" width="26" height="42" fill="#7C98A6" rx="3" />
        <rect x="756" y="350" width="28" height="30" fill="#C79A66" rx="3" />
        <path
          d="M664 546V508Q670 494 694 496T722 510V546ZM722 546V512Q732 498 754 500T784 514V546Z"
          fill="#D9C49C"
        />
        <path
          d="M682 498L694 488 704 498M744 502L754 492 764 502"
          fill="none"
          stroke="#B79C6C"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="96" y="546" width="716" height="16" fill="#B9B3A6" />
        <path
          d="M96 176H424V206Q403 226 383 206 362 226 342 206 321 226 301 206 280 226 260 206 239 226 219 206 198 226 178 206 157 226 137 206 117 226 96 206Z"
          fill="#F79E1B"
        />
        <path d="M137 176H178V206Q157 226 137 206Z" fill="#fff" />
        <path d="M219 176H260V206Q239 226 219 206Z" fill="#fff" />
        <path d="M301 176H342V206Q321 226 301 206Z" fill="#fff" />
        <path d="M383 176H424V206Q403 226 383 206Z" fill="#fff" />
        <rect x="500" y="140" width="170" height="38" fill="#2B211B" rx="6" />
        <text
          x="585"
          y="167"
          textAnchor="middle"
          fontFamily="Figtree,Arial,sans-serif"
          fontWeight="600"
          fontSize="22"
          letterSpacing="3"
          fill="#fff"
        >
          CAFE
        </text>
        <path
          d="M520 562V628H60M700 562V628H520"
          fill="none"
          stroke="#4A3220"
          strokeWidth="44"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M520 562V628H60M700 562V628H520"
          fill="none"
          stroke="#8B9296"
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M520 562V628H60M700 562V628H520"
          fill="none"
          stroke="#5C6569"
          strokeWidth="27"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M60 638H690"
          fill="none"
          stroke="#7FA9B5"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="150" y="606" width="8" height="44" fill="#A9B1B4" rx="2" />
        <rect x="300" y="606" width="8" height="44" fill="#A9B1B4" rx="2" />
        <rect x="430" y="606" width="8" height="44" fill="#A9B1B4" rx="2" />
        <rect x="600" y="606" width="8" height="44" fill="#A9B1B4" rx="2" />
        <rect x="494" y="556" width="52" height="8" fill="#5C6569" />
        <rect x="674" y="556" width="52" height="8" fill="#5C6569" />
        <path d="M826 480H888L880 560H834Z" fill="#4C7A5A" />
        <rect x="820" y="470" width="74" height="12" fill="#3B6248" rx="4" />
        <path
          d="M846 494L849 548M868 494L865 548"
          fill="none"
          stroke="#3B6248"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(52 560) scale(1.1)">
          <path d="M-14 -44H14L9 0H-9Z" fill="#B5653F" />
          <path
            d="M0 -42C-24 -58 -22 -80 -18 -92 -6 -80 0 -64 0 -42ZM0 -42C24 -58 26 -80 20 -92 8 -80 2 -64 0 -42ZM0 -42C-6 -68 -2 -90 2 -100 8 -84 8 -62 0 -42Z"
            fill="#5F8F5A"
          />
        </g>
      </g>
      <g className="scene" id="s-villa" display="none">
        <rect x="0" y="562" width="900" height="160" fill="url(#soil)" />
        <path d="M0 600Q220 588 450 602T900 596V640Q660 628 430 642T0 634Z" fill="#fff" opacity=".06" />
        <ellipse cx="58" cy="612" rx="17" ry="9" fill="#B99C78" />
        <ellipse cx="182" cy="682" rx="22" ry="10" fill="#A58A69" />
        <ellipse cx="330" cy="694" rx="13" ry="7" fill="#B99C78" />
        <ellipse cx="620" cy="690" rx="20" ry="9" fill="#A58A69" />
        <ellipse cx="846" cy="640" rx="18" ry="10" fill="#B99C78" />
        <ellipse cx="772" cy="696" rx="14" ry="7" fill="#A58A69" />
        <ellipse cx="26" cy="676" rx="12" ry="7" fill="#A58A69" />
        <rect x="0" y="560" width="900" height="11" fill="#A9BF8F" />
        <path
          d="M650 662C600 654 560 622 500 618S440 600 432 570"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M680 656C740 640 770 610 830 604S862 588 866 570"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M640 668C560 696 470 690 420 660"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="660" cy="660" rx="74" ry="31" fill="#4A3220" />
        <ellipse cx="660" cy="660" rx="62" ry="22" fill="#5B402A" />
        <ellipse cx="626" cy="656" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="642" cy="668" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="664" cy="651" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="682" cy="666" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="700" cy="657" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="654" cy="663" rx="7" ry="4.5" fill="#F3E6CC" />
        <path d="M84 562C98 452 90 342 60 238L74 236C108 344 116 452 108 562Z" fill="#9A8064" />
        <g stroke="#7F674D" strokeWidth="3" strokeLinecap="round">
          <path d="M95 500H110M97 450H112M95 400H109M90 350H104M82 300H95" />
        </g>
        <path
          d="M66 236C30 190-10 196-34 226 4 214 34 222 66 236ZM66 236C74 176 110 150 150 158 108 172 88 200 66 236ZM66 236C40 244 14 268 10 304 28 276 46 254 66 236Z"
          fill="#5F8F5A"
        />
        <path
          d="M66 236C60 180 24 156-14 160 24 174 46 200 66 236ZM66 236C104 200 148 208 166 244 130 226 100 226 66 236ZM66 236C96 246 120 270 122 306 106 278 90 254 66 236Z"
          fill="#477A48"
        />
        <circle cx="58" cy="248" r="10" fill="#8A6B45" />
        <circle cx="76" cy="251" r="10" fill="#785A37" />
        <path d="M60 548H372V640Q372 660 350 660H190L60 600Z" fill="#E9E4DA" />
        <path d="M74 562H358V636Q358 646 346 646H194L74 590Z" fill="url(#pool)" />
        <path
          d="M90 572Q104 566 118 572T146 572 174 572M230 580Q244 574 258 580T286 580"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity=".8"
        />
        <path
          d="M318 540V604M340 540V604M318 566H340M318 586H340"
          fill="none"
          stroke="#8B9296"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="396" y="120" width="440" height="20" fill="#F4F1EA" rx="2" />
        <rect x="410" y="140" width="412" height="200" fill="#FFFDF8" />
        <rect x="384" y="336" width="474" height="18" fill="#F4F1EA" rx="2" />
        <rect x="396" y="354" width="446" height="208" fill="#FFFDF8" />
        <rect x="396" y="136" width="440" height="5" fill="#D8D2C5" />
        <rect x="384" y="352" width="474" height="5" fill="#D8D2C5" />
        <rect x="424" y="150" width="384" height="186" fill="url(#bed)" />
        <rect x="410" y="366" width="220" height="182" fill="#EFE9DE" />
        <rect x="644" y="366" width="186" height="182" fill="#DDE8EA" />
        <rect x="644" y="392" width="186" height="2" fill="#C5D5D8" />
        <rect x="644" y="418" width="186" height="2" fill="#C5D5D8" />
        <rect x="644" y="444" width="186" height="2" fill="#C5D5D8" />
        <rect x="644" y="470" width="186" height="2" fill="#C5D5D8" />
        <rect x="644" y="496" width="186" height="2" fill="#C5D5D8" />
        <rect x="644" y="522" width="186" height="2" fill="#C5D5D8" />
        <rect x="670" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="696" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="722" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="748" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="774" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="800" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="826" y="366" width="2" height="182" fill="#C5D5D8" />
        <rect x="444" y="178" width="104" height="92" fill="#fff" rx="2" />
        <rect x="451" y="185" width="90" height="78" fill="#CFE5F0" />
        <rect x="493.0" y="185" width="6" height="78" fill="#fff" />
        <circle cx="640" cy="194" r="80" fill="url(#glow)" />
        <path
          d="M640 150V180"
          fill="none"
          stroke="#4C5357"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M620 204L628 180H652L660 204Z" fill="#fff" />
        <rect x="620" y="203" width="40" height="4" fill="#F2D58F" />
        <rect x="780" y="224" width="18" height="104" fill="#8C5D38" rx="3" />
        <rect x="560" y="264" width="12" height="64" fill="#8C5D38" rx="3" />
        <rect x="564" y="292" width="226" height="22" fill="#A6744A" />
        <rect x="570" y="256" width="210" height="38" fill="#fff" rx="8" />
        <path d="M570 270Q610 260 650 266T701.6 262V298H570Z" fill="#6E9C86" />
        <rect x="708" y="238" width="68" height="28" fill="#F3EFE7" rx="8" />
        <rect x="424" y="328" width="384" height="8" fill="#B98B5E" />
        <rect x="424" y="384" width="120" height="162" fill="#CFE5F0" />
        <path
          d="M424 384H544V546M484 384V546"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="560" y="470" width="64" height="14" fill="#A6744A" rx="4" />
        <path
          d="M568 484V546M616 484V546"
          fill="none"
          stroke="#6E4526"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="574" y="442" width="20" height="28" fill="#C9704B" rx="5" />
        <path
          d="M584 444C570 430 572 414 576 406 584 416 586 430 584 444ZM584 444C598 430 598 416 592 408 584 418 582 432 584 444Z"
          fill="#5F8F5A"
        />
        <rect x="668" y="496" width="144" height="38" fill="#fff" rx="16" />
        <rect x="660" y="490" width="160" height="11" fill="#F3EFE7" rx="5" />
        <path
          d="M800 490V462C800 450 784 450 784 460"
          fill="none"
          stroke="#8B9296"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="724" cy="430" r="28" fill="#fff" />
        <circle cx="724" cy="430" r="23" fill="#CFE5F0" />
        <rect x="396" y="546" width="446" height="16" fill="#B98B5E" />
        <path
          d="M430 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M464 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M498 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M532 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M566 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M600 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M634 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M668 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M702 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M736 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M770 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M804 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M838 548V560"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="372" y="546" width="24" height="16" fill="#B98B5E" />
        <g transform="translate(34 562) scale(1)">
          <path d="M-26 -40C-34 -24 -28 0 -16 0H16C28 0 34 -24 26 -40Z" fill="#B5653F" />
          <rect x="-30" y="-48" width="60" height="10" fill="#9A5130" />
          <ellipse cx="0" cy="-47" rx="25" ry="3.5" fill="#9CC3D2" />
        </g>
        <g transform="translate(872 560) scale(1.15)">
          <path d="M-14 -44H14L9 0H-9Z" fill="#B5653F" />
          <path
            d="M0 -42C-24 -58 -22 -80 -18 -92 -6 -80 0 -64 0 -42ZM0 -42C24 -58 26 -80 20 -92 8 -80 2 -64 0 -42ZM0 -42C-6 -68 -2 -90 2 -100 8 -84 8 -62 0 -42Z"
            fill="#5F8F5A"
          />
        </g>
        <path
          d="M842 562V354"
          fill="none"
          stroke="#8C5D38"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="scene" id="s-site" display="none">
        <rect x="0" y="562" width="900" height="160" fill="url(#soil)" />
        <path d="M0 600Q220 588 450 602T900 596V640Q660 628 430 642T0 634Z" fill="#fff" opacity=".06" />
        <ellipse cx="58" cy="612" rx="17" ry="9" fill="#B99C78" />
        <ellipse cx="182" cy="682" rx="22" ry="10" fill="#A58A69" />
        <ellipse cx="330" cy="694" rx="13" ry="7" fill="#B99C78" />
        <ellipse cx="620" cy="690" rx="20" ry="9" fill="#A58A69" />
        <ellipse cx="846" cy="640" rx="18" ry="10" fill="#B99C78" />
        <ellipse cx="772" cy="696" rx="14" ry="7" fill="#A58A69" />
        <ellipse cx="26" cy="676" rx="12" ry="7" fill="#A58A69" />
        <rect x="0" y="560" width="900" height="11" fill="#B99C78" />
        <rect x="288" y="540" width="24" height="96" fill="url(#conc)" />
        <rect x="260" y="632" width="80" height="24" fill="url(#conc)" rx="2" />
        <path
          d="M272 644H328M295 548V640M305 548V640"
          fill="none"
          stroke="#8E4123"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="488" y="540" width="24" height="96" fill="url(#conc)" />
        <rect x="460" y="632" width="80" height="24" fill="url(#conc)" rx="2" />
        <path
          d="M472 644H528M495 548V640M505 548V640"
          fill="none"
          stroke="#8E4123"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="688" y="540" width="24" height="96" fill="url(#conc)" />
        <rect x="660" y="632" width="80" height="24" fill="url(#conc)" rx="2" />
        <path
          d="M672 644H728M695 548V640M705 548V640"
          fill="none"
          stroke="#8E4123"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M400 676C360 668 330 684 262 670S214 600 230 572"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M430 668C470 640 560 676 610 640S628 590 640 570"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M400 664C396 630 420 610 410 572"
          fill="none"
          stroke="#4A3220"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="405" cy="668" rx="74" ry="31" fill="#4A3220" />
        <ellipse cx="405" cy="668" rx="62" ry="22" fill="#5B402A" />
        <ellipse cx="371" cy="664" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="387" cy="676" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="409" cy="659" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="427" cy="674" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="445" cy="665" rx="7" ry="4.5" fill="#F3E6CC" />
        <ellipse cx="399" cy="671" rx="7" ry="4.5" fill="#F3E6CC" />
        <path
          d="M812 562V60"
          fill="none"
          stroke="#D9A32E"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M560 78H884M812 40L620 78M812 40L870 78"
          fill="none"
          stroke="#D9A32E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="796" y="78" width="30" height="26" fill="#D9A32E" rx="3" />
        <path
          d="M600 78V150"
          fill="none"
          stroke="#4C5357"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M592 150H608V162Q600 172 592 162"
          fill="none"
          stroke="#4C5357"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="289" y="188" width="22" height="166" fill="url(#conc)" />
        <rect x="289" y="370" width="22" height="192" fill="url(#conc)" />
        <rect x="489" y="188" width="22" height="166" fill="url(#conc)" />
        <rect x="489" y="370" width="22" height="192" fill="url(#conc)" />
        <rect x="689" y="188" width="22" height="166" fill="url(#conc)" />
        <rect x="689" y="370" width="22" height="192" fill="url(#conc)" />
        <rect x="264" y="172" width="474" height="20" fill="url(#conc)" />
        <rect x="264" y="352" width="474" height="20" fill="url(#conc)" />
        <rect x="264" y="546" width="474" height="16" fill="url(#conc)" />
        <path
          d="M293 172V134M300 172V126M307 172V134"
          fill="none"
          stroke="#8E4123"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M493 172V134M500 172V126M507 172V134"
          fill="none"
          stroke="#8E4123"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M693 172V134M700 172V126M707 172V134"
          fill="none"
          stroke="#8E4123"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="511" y="528" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="541" y="528" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="571" y="528" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="601" y="528" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="631" y="528" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="661" y="528" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="526" y="511" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="556" y="511" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="586" y="511" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="616" y="511" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="646" y="511" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="511" y="494" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="541" y="494" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="571" y="494" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="601" y="494" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="631" y="494" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="661" y="494" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="526" y="477" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="556" y="477" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="586" y="477" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="616" y="477" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="646" y="477" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="511" y="460" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="541" y="460" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="571" y="460" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="601" y="460" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="631" y="460" width="28" height="15" fill="#B5653F" rx="1" />
        <rect x="661" y="460" width="28" height="15" fill="#B5653F" rx="1" />
        <path
          d="M212 562V150M252 562V150M212 210H252M212 330H252M212 450H252M212 330L252 210M212 450L252 330M212 562L252 450"
          fill="none"
          stroke="#8B9296"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="198" y="322" width="70" height="8" fill="#A6744A" />
        <rect x="198" y="202" width="70" height="8" fill="#A6744A" />
        <rect x="326" y="336" width="150" height="13" fill="url(#wood)" rx="2" />
        <rect x="332" y="321" width="138" height="13" fill="url(#wood)" rx="2" />
        <rect x="338" y="306" width="126" height="13" fill="url(#wood)" rx="2" />
        <rect x="344" y="291" width="114" height="13" fill="url(#wood)" rx="2" />
        <path d="M20 562Q70 470 110 490T186 562Z" fill="#DCC28E" />
        <path d="M20 562Q76 520 118 516T186 562Z" fill="#C9AC74" opacity=".6" />
        <rect x="330" y="526" width="42" height="19" fill="#BDB8AC" rx="6" />
        <rect x="374" y="526" width="42" height="19" fill="#CFCBC2" rx="6" />
        <rect x="418" y="526" width="42" height="19" fill="#BDB8AC" rx="6" />
        <rect x="348" y="506" width="42" height="19" fill="#CFCBC2" rx="6" />
        <rect x="392" y="506" width="42" height="19" fill="#BDB8AC" rx="6" />
        <rect x="436" y="506" width="42" height="19" fill="#CFCBC2" rx="6" />
        <rect x="330" y="486" width="42" height="19" fill="#BDB8AC" rx="6" />
        <rect x="374" y="486" width="42" height="19" fill="#CFCBC2" rx="6" />
        <rect x="756" y="482" width="76" height="80" fill="#3F7F95" rx="5" />
        <ellipse cx="794" cy="482" rx="38" ry="9" fill="#2F6476" />
        <ellipse cx="794" cy="482" rx="31" ry="6" fill="#9CC3D2" />
        <path
          d="M756 508H832M756 536H832"
          fill="none"
          stroke="#2F6476"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g id="workers" aria-hidden="true" />
      <g id="bugs" />
      <g id="fx" aria-hidden="true" />
      <rect
        id="night"
        width="900"
        height="720"
        fill="#0B1014"
        opacity=".94"
        mask="url(#dark)"
        pointerEvents="none"
        display="none"
      />
    </svg>
  );
}
