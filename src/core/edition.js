// Two-colour prints. Red cells start with 8 or %. Each stack uses one ribbon half.
export const edition = [
  {
    title: 'Abendrot',
    hint: 'A und M verdichten die Tannen. Die Sonne und die drei Fenster lassen sich mit der roten Bandhälfte tippen.',
    redKeys: '8%+',
    source: `                                         %%%88888%%%
                                       %8888888888888%
                                     %%888888888888888%%
                                    %8888888888888888888%
              -v-                   %8888888888888888888%
       -v-                         %888888888888888888888%
                                   %888888888888888888888%
  -v-        A             .       %888888888888888888888%
             [AM]           '' //      %8888888888888888888%   .
             [AM]          .   /::  /  %8888888888:88888888% '' //
             [AM]     '/ '' .  ::////:: %%888888:88888888%% .  A///
            V[AM]V  '. /:  .   ..///:://  %8888:8888'888%  '  .[AM]//::/
     //     V[MW]V.'   ::..    .../:.////:  %%%:88'.%::/ .'    [AM]..://A
   ///A::// V[MW]V     ./      ......../::/     :'   ://A      [AM]...//[AM]::
 :A///[AM]:///VX[MW][AM]V    ..      .........:/[MW]=====H    ///[AM]     V[AM]V....[AM]:/
:/[AM]/::[AM]::::VX[MW][AM]V:A: ..      ..........M[MW][MW]xxxxH    ...[AM]:::::V[MW]V::::A//
/:[AM]:..[AM].....V[MW]V..[AM].::A::::::.........MM[MW][MW][MW]===H=:A::::[AM].....V[MW]V...V[AM]V.
 .[AM]. V[AM]V  VXX[MW][AM][AM]V[AM] ..[AM]..A...::::::::MMM[MW][MW][MW][MW]xxxxx[AM]...V[AM]V   VX[MW][AM]V  V[AM]V
 V[AM]V V[MW]V VXXX[MW][AM][AM][AM]V   [AM]A [AM]   .......MMMM[MW][MW][MW][MW][MW]=====   VAV   VX[MW][AM]V  V[AM]V
 V[MW]VAV[MW]V   VX[MW][AM]VV[AM]V  [AM][AM] [AM]         MMMMM[MW][MW][MW][MW][MW][MW]xxxxx  V[AM]V    V[MW]V  VV[AM]VV
  I [AM]X[MW][AM]VVXXX[MW][AM][AM][AM]V   I[AM]_--_        I       I     I   [AM]   VXX[MW][AM][AM]V V[MW]V
    [AM]X[MW][AM]VXXXX[MW][AM][AM][AM][AM]V   [AM]---__       I [%+] n [%+] I  [%+]  I   [AM]  AXXX[MW][AM][AM][AM]VV[MW]V
    [AM]V[MW]V  VXX[MW][AM][AM]V    V[AM]V-- --__    I___I_I_I_____I  V[AM]V [AM] VX[MW][AM]V VX[MW][AM]V
   V[AM]V[MW][AM]VXXXX[MW][AM][AM][AM][AM]V  V[MW]V_____- --_                  V[MW]V [AM]XXX[MW][AM][AM][AM]VX[MW][AM]V
 _VV[MW]V[MW]VXXXXX[MW][AM][AM][AM][AM][AM]V_V[MW]V    __---- --__             V[MW]VV[AM]XXX[MW][AM][AM][AM][AM]V[MW]V
   V[MW]V[MW][AM]V_VXX[MW][AM][AM]V_  VX[MW][AM]V      _- ---- --_     ____VX[MW][AM]V[AM]VXX[MW][AM][AM]VXX[MW][AM][AM]
  VX[MW][AM]VXXXXXX[MW][AM][AM][AM][AM][AM][AM]VX[MW][AM]V       _---- ---- __      VX[MW][AM]V[MW]VXX[MW][AM]VXXX[MW][AM][AM]
  VX[MW][AM]V      I        I        __--- ---- --_        I V[MW]V  I     I
   V[MW]V              ____     _ ---- ---- --_          VX[MW][AM]V
 VXX[MW][AM][AM]V                 __-- ---- ---- __      _____ VX[MW][AM]V
VXXX[MW][AM][AM][AM]V   ________ _- ---- ---- ---__                V[MW]V
____________     __--- ---- ---- --_              ___________
              __ ---- ---- ---- -__                        ________
       ________ ---- ---- ---- ---__`,
  },
  {
    title: 'Pfauenauge',
    hint: 'Vier rote Augen sitzen in den Flügeln. Im Zentrum stehen O und X auf derselben Position.',
    redKeys: '8%+',
    source: `                                  [x+]

                         o.               .o
                           ..           ..
        [MW][MW][MW][MW][MW][MW][MW][MW]             .    [x+]    .             [MW][MW][MW][MW][MW][MW][MW][MW]
      [MW]XXXXX[MW][MW][MW][MW][MW][MW][MW]           .       .           [MW][MW][MW][MW][MW][MW][MW]XXXXX[MW]
    [MW]XXX  xxx xxx[MW][MW][MW][MW][MW]         v     v         [MW][MW][MW][MW][MW]xxx xxx  XXX[MW]
   X[MX]o[MX] xx  888  xxX[MW][MW].x        v   v        x.[MW][MW]Xxx  888  xx [MX]o[MX]X
 [MX][MX][MX][MX]o[MX] x 888[O+]888 x  .[MW]xx        v v        xx[MW].  x 888[O+]888 x [MX]o[MX][MX][MX][MX]
  [MW][MX][MX]o[MX] x 88[O+][O+][O+]88 x  . xxxx       [O+]       xxxx .  x 88[O+][O+][O+]88 x [MX]o[MX][MX][MW]
    [MW]o[MX] x 888[O+]888 x .    xxxx     [MI]     xxxx    . x 888[O+]888 x [MX]o[MW]
     [MW]X xx  888  xx ----..  xx   M[MI]M   xx  ..---- xx  888  xx X[MW]
      [MW][MW]XXxxx xxx   .  ----  .xx X[MI]X xx.  ----  .   xxx xxxXX[MW][MW]
        [MW][MW][MW]XXX     .   ..  ---  [MX]M[MI]M[MX]  ---  ..   .     XXX[MW][MW][MW]
          [MW][MW][MW][MW]XXXXX.   .   .    [MX]X[MI]X[MX]    .   .   .XXXXX[MW][MW][MW][MW]
             [MW][MW][MW][MW][MW][MW][MW]XXXxxxxxxxx[MX][MX]M[MI]M[MX][MX]xxxxxxxxXXX[MW][MW][MW][MW][MW][MW][MW]
              [MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MX][MX]X[MI]X[MX][MX][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW]
            [MW][MW][MW]oxx ....... xxo[MW][MW][MX]M[MI]M[MX][MW][MW]oxx ....... xxo[MW][MW][MW]
            [MW][MW]ox ..oo888oo.. xo[MW][MW]X[MI]X[MW][MW]ox ..oo888oo.. xo[MW][MW]
    [x+]       [MW]ox .oo8888888oo. xo[MW]M[MI]M[MW]ox .oo8888888oo. xo[MW]       [x+]
           [MW][MW]ox..o88  [OX]  88o..xo[MW]X[MI]X[MW]ox..o88  [OX]  88o..xo[MW][MW]
           [MW]ox .o88  [OX][OX][OX]  88o. xoM[MI]Mox .o88  [OX][OX][OX]  88o. xo[MW]
           [MW][MW]ox..o88  [OX]  88o..xo[MW]X[MI]X[MW]ox..o88  [OX]  88o..xo[MW][MW]
            [MW]ox .oo8888888oo. xo[MW] v [MW]ox .oo8888888oo. xo[MW]
            [MW][MW]ox ..oo888oo.. xo[MW][MW] v [MW][MW]ox ..oo888oo.. xo[MW][MW]
      [x+]     [MW][MW][MW]oxx ....... xxo[MW][MW]  v  [MW][MW]oxx ....... xxo[MW][MW][MW]     [x+]
              [MW][MW]ooxxxx xxxxoo[MW][MW]       [MW][MW]ooxxxx xxxxoo[MW][MW]
                [MW][MW][MW][MW]ooooo[MW][MW][MW][MW]           [MW][MW][MW][MW]ooooo[MW][MW][MW][MW]
                     [MW][MW][MW][MW][MW]                 [MW][MW][MW][MW][MW]

                                  [x+]`,
  },
  {
    title: 'Sternenwal',
    hint: 'Die weißen Linien unter dem Rücken bilden den Bauch. Die roten Sterne setzen sich auf der Haut fort.',
    redKeys: '8%+',
    source: `   .                [+x]       o                 o
         .                        [+x]                                [MW]
                       .                                    [+x]     [MW][MW]
              [+x]                         [MW][MW][MW][MW]                   [MW][MW][MW][MW][MW]
      [+x]                    [+x]             [MW][MW][MW][MW][MW][MW][MW][MW]            [MW][MW][MW][MW][MW][MW]
  o             o                      .  [MW][MW][MW][MW][MW][MW][MW][MW][MW][MW]       [MW][MW][MW][MW][MW][MW][MW]
                                           [MW][MW][MW][MW][MW][MW][MW][MW][MW][MW]    [MW][MW][MW][MW][MW][MW][MW][MW]
        o MMMMMMMMM                .        MMMMMMMMMM  MMMMMMMM
   [+x] MMMMMMMMMMMMMMMMMMMM                [+x]     MMMMMMMM MMMMMM
   MM.MMMMMMMMMMMMMMMMMMMMMM                     MMMMMMMMMMM
  MM[MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][+x][MW][MW][MW]                    MMMMMMMM       o
  MMMMMMMMM[MW][+x][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][+x]                   MMMMMM
 -xxMMMMM[+x]MMMMMMM[MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW]                  MMMM
 __)xxxxxxxMMMMMMMMMMMMM[+x][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW]                  MMM    .
 -___ )  )xxx  [Oo]  MMMMMMMMMMMMM[MW][+x][MW][MW][MW][MW][MW]                [MW]M-
  -)________)  ) xxxxxxxMMMMMMMMMMMMM[MW][MW][MW]              [MW]M-
  --)  )  )  )  )  )  [MW][MW][MW]xxxxxxMMMMMM[MW][MW][MW][MW]            [MW][MW][MW]-.
   -)  )  )  )  )  )  x[MW][MW][MW][MW] ) xxxxxxx[MW][MW][MW][MW][MW][MW]         [MW][MW][MW]--
    -)  )  )  )  )  )  xx[MW][MW][MW][MW])  ) ...[MW][MW][MW][MW][MW][MW][MW][MW][MW]    [MW][MW][MW][MW]--
    --- )  )  )  )  )  )xxx[MW][MW][MW]  ) ...[MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][+x][MW][MW][MW][MW][MW]--
      -- )  )  )  )  )  )xxxx[MW][MW]  )...XXXXXXXXXXXXXXX--
        --  )  )  )  )  ) xxxxx[MW][MW])...XXXXXXXXXXXX---
          ---)  )  )  )  )  xxxxx[MW]...XXXXXXXXX----
             ----- )  )  )  ) xxxx[MW][MW].XXXX------
                  --------------xxxx[MW][MW]----
                                   xxx[MW][MW]


 ------------    ------                    -----------------
                                     -----
      ----------------    -------                      --------------

            ------                   -------------
                        ----                           -----`,
  },
  {
    title: 'Am Waldrand',
    hint: 'Das Geweih besteht aus M und X. Lass im Kopf ein Feld für das Auge frei und setze das Rot zuletzt.',
    redKeys: '8%+',
    source: `                                      [MX]
                                      [MX]
                                      [MX]
                          %[MX]% 8 8 8[MX]8 [MX]%%  [MX]
                       %%8 [MX][MX]8[MX]8 8 [MX] 8[MX]8 8[MX][MX]     [MX]
                     %8 8 8 [MX][MX][MX][MX]8 8[MX][MX] [MX] 8[MX][MX] 8%  [MX][MX]
                   %%8 8 8 8 8[MX][MX][MX]8 8[MX]8[MX][MX][MX][MX] 8 8%%[MX]
                  % 8 8 8 8 8[MX][MX] [MX][MX][MX] [MX][MX][MX][MX]8 8 8 8[MX][MX]
                 % 8 8 8 8 8 8[MX][MX][MX][MX][MX]8 [MX] [MX] 8 8 [MX][MX][MX] %
                 %8 8 8 8 8 8 8 8 [MX][MX][MX] 8[MX]8 [MX][MX][MX][MX]8 8%
                %8 8 8 8 8 8 8 8 8 8[MX][MX][MX][MX][MX][MX] 8 8 8 [MW]%
                % 8 8 8 8 8 8 8 8 8 8 8 [MX][MX][MX][MW][MW][MW][MW][MW][MW][MW]%
               % 8 8 8 8 8 8 8 8 8 8 XXX [MW][MW][MW] [MW][MW][MW][MW][MW] %
               %8 8 8 8 8 8 8 8 8 8 8 8XXX[MW][MW][MW][MW][MW][MW][MW] 8%
               % 8 8 8 8 8 8 8 8 8 8 8 8[MW][MW][MW][MW][MW][MW] 8 8 %
                % 8 8 8 8 8 8 8 8 8 8 8 [MW][MW][MW][MW]8 8 8 %       A
                %8 8 8 8 8 8 8 8 8 8 8[MW][MW][MW][MW][MW]8 8 8 8%       [AM]
                 %% % % % % % % % % %[MW][MW][MW][MW][MW]% % % %%        [AM]
           A     % 8 8 8 8 8 8 8 8 [MW][MW][MW][MW][MW][MW][MW] 8 8 8 %        [AM]
           [AM]      % 8 8 8[MW][MW][MW][MW] 8 [MW][MW][MW][MW][MW][MW][MW][MW][MW] 8 8 8 %        V[AM]V
           [AM]       %%%[MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW] % % %%%    A    V[MW]V
      A    [AM]     A vv[MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW][MW] % % %%      [AM]    V[MW]V
      [AM]   V[AM]V    [AM]  vvv[MW][MW]M[MW][MW][MW][MW][MW][MW][MW][MW]M[MW][MW]M[MW]             [AM]   VX[MW][AM]V
      [AM]   V[MW]V    [AM]   [MW]M[MW][MW]M[MW][MW][MW][MW][MW][MW][MW][MW]M[MW][MW]M              [AM]   VX[MW][AM]V A
      [AM]   V[MW]V    [AM]   MMMMMMMMMMMMMMMMM             V[AM]V   V[MW]V  [AM]
     V[AM]V VX[MW][AM]V  V[AM]V  M MMMMMMMMMMMMM M             V[MW]V VXX[MW][AM][AM]V[AM]
     V[MW]V VX[MW][AM]V  V[MW]V AM  MM        M  M             V[MW]VVXXX[MW][AM][AM][AM][AM]
     V[MW]V  V[MW]V   V[MW]V [AM]M  MM        M  M            VX[MW][AM]V VX[MW][AM]VV[AM]V
  A VX[MW][AM]VXX[MW]A[AM]VVX[MW][AM]VMM  M         M  MM           VX[MW][AM]VXXA[MW][AM][AM]V[MW]V
  [AM] VX[MW]VXXX[MW][AM][AM][AM]V_I_MM_  MM        M   M          A V[MW]VXXX[AM][MW][AM][AM]V[MW]V
  [AM]   I  VX[MW][AM]V__.. M[AM]V___M_       M    M         [AM]XX[MW][AM][AM]V.[AM]I.VX[MW][AM]V
  [AM]    VXXX[MW][AM][AM][AM]V   ______________________     ___[AM]. I.   [AM]  VX[MW][AM]V
 V[AM]V ___. .V[AM]V              .. ____      ________[AM]      V[AM]V   I
 V[MW]V . .   V[MW]V                 .. .______. ..   V[AM]V   ______
 V[MW]V       V[MW]V      _____          . .. .       V[MW]V     V[MW]V
  I       VX[MW][AM]V                    ___________   I     VX[MW][AM]V
________    I                                          VX[MW][AM]V
              ________                                   I
                                                  __________`,
  },
  {
    title: 'Schneestern',
    hint: 'Sechs Äste tragen feine Kristalle. Tippe die roten Punkte der inneren Rosette zuletzt.',
    redKeys: '8%+',
    source: `                               [+x][+x][+x]
                                I
                            x   I   x
                             xx I xx
                          X    xxx    X
                           XX  [+x][+x][+x]  XX
                             XX I XX
                      o       .XXX.       o
           x   X      oo  xx  . I .  xx  oo      X   x
      [+x]    xx  X      [+x][+x][+x][+x]  xx. I .xx  [+x][+x][+x][+x]      X  xx    [+x]
        XXX x  XX   x  [+x]oo   .xxIxx.   oo[+x]  x   XX  x XXX
           xxX .X   xx        . x .        xx   X. Xxx
       xxx   [+x][+x]XX ...x    xxxx.[O+][O+][O+].xxxx    x... XX[+x][+x]   xxx
             XXXXXXX x.. xx   . I .   xx ..x XXXXXXX
         XXX    .. XXxx[O+]..  oo..I..oo  ..[O+]xxXX ..    XXX
                 xxxx [O+][O+][O+]X..   .I    ..X[O+][O+][O+] xxxx
               x     ... XXX.88 I 88.XXX ...     x
                     xx  ...XXX I XXX...  xx
        [x+]   oo[+x][+x][+x]o  xx  o  88  [O+x][O+x][O+x]  88  o  xx  o[+x][+x][+x]oo   [x+]
                     xx  ...XXX I XXX...  xx
               x     ... XXX.88 I 88.XXX ...     x
                 xxxx [O+][O+][O+]X..    I    ..X[O+][O+][O+] xxxx
         XXX    .. XXxx[O+]..  oo..I..oo  ..[O+]xxXX ..    XXX
             XXXXXXX x.. xx   . I .   xx ..x XXXXXXX
       xxx   [+x][+x]XX ...x    xxxx.[O+][O+][O+].xxxx    x... XX[+x][+x]   xxx
           xxX .X   xx        . x .        xx   X. Xxx
        XXX x  XX   x  [+x]oo   .xxIxx.   oo[+x]  x   XX  x XXX
      [+x]    xx  X      [+x][+x][+x][+x]  xx. I .xx  [+x][+x][+x][+x]      X  xx    [+x]
           x   X      oo   x  . I .  x   oo      X   x
                      o       .XXX.       o
                             XX I XX
                           XX  [+x][+x][+x]  XX
                               xxx
                             xx I xx
                                I
                                I
                               [+x][+x][+x]`,
  },
  {
    title: 'Lichterfest',
    hint: 'Die roten Girlanden laufen schräg durch die Zweige. Die Spitze entsteht aus 8, X und Plus in mehreren Feldern.',
    redKeys: '8%+',
    source: `                          [8X]
                      . % [8X] %                   [x+]
    .        .        888[+x][8X][+x]888
                        % [8X] %     .
          [x+]               [8X]
     .                                      [x+]
                   [x+]    88[MW]Xv
                       v .[MW]888
                     vx ..[MW][AM] [AM]Xv.
  [x+]                    YvY[+x]YvY         [x+]
                      ...x [AM]XXv
                    8...x [MW]XXX [AM][AM]               .
               .  v .8[+x]888[MW]XX [AM][AM][AM]X
                 v ...x xx[MW]888[+x]8X Xv
.                  YvYvYvYvYvYvY88
        [x+]        ...x xx.. [AM][AM][AM]X XX[AM][AM]      .       [x+]
                ...x xx.. [+x][AM][AM]X XX[AM][AM] v
               .88[+x]88x.. x[MW][AM]X XX[AM][AM][+x]XXXv
       .    v ...x [+x]x8[+x]888[MW]X XX[AM][AM] XXXX [AM][AM]
               YvYvYvYv[+x]vYv888[+x]8vYvYvY             .
             ..x xx.. xxxx XX[AM][AM] 88[+x]88[AM][AM]v      .
    [x+]      ...x xx.. xxxx [MW]X[AM][AM] XXXX [AM]8[+x]888
          .888[+x]8x.. xxxx .[MW][AM][AM] XXXX [AM][AM]XX X[AM][+x]
         ...x xx88[+x]88xx ..[MW][AM] [+x]XXX [AM][AM]XX X[AM][AM][AM] v   [x+]
          vYvYvYvYvYv8[+x]888vYvYvYvYvYvY[+x]YvYv
         .x xx.. xxxx ..xx 888[+x]8[AM][AM]XX X[AM][AM][AM] Xv
       ..x xx.. x[+x]xx ..xx [MW]XXX [AM]88[+x]88[AM][AM][AM] XXX[AM]
     8[+x]888[+x]x.. xxxx ..xx x[+x]XX [AM][AM]XX X[AM]8[+x]888X[AM] [AM]Xv
    ...x xx888[+x]8xx ..xx x.[MW]X [AM][AM]XX X[AM][AM][AM] XXX[+x]888[+x]8
      vYvYvYvYvY88[+x]88YvYvYvYvYvYvYvYvYvYvYvYvYv
                        [MI][MI][MI][MI][MI]
                        [MI][MI][MI][MI][MI]
            ________    [MI][MI][MI][MI][MI]     ____________
____________        _______________      ____________`,
  },
];
