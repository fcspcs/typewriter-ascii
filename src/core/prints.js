// One group per carriage position. Leading spaces are part of the drawing.
export const prints = [
  {
    title: 'Stille Nacht',
    hint: 'Die Schattenseite des Dachs trägt ein M über dem A. Die beiden Fenster bleiben als helle Kreuze stehen.',
    source: `               [+x]         .
       .               .           .--.    [+x]
  [+x]          .              [+x]     (   )
         A         [+x]               '--'  .
       ..:..          .A        .
     ..  .: ..   .  ..    .            .A     .
   ..  A   .::..  ..     :..      [+x].... :..
 ..    [AV]  ...  :A.        s:..  ...       :..A
A      [AV]  A  ...          H  [AV][AM].        ...A [AV].
 A     [AV]  [AV]  A.           H [AV][AV][AM]       A  . [AV].[AV]:
 [AV]    v[AV]v [AV]  [AV]   A        H[AV][AV][AV][AM][AM]      [AV]    [AV].[AV]
 [AV]    v[AV]v [AV]  [AV]   [AV]  A     [AV][AV][AV][AV][AM][AM][AM]     [AV]    [AV]v[AV]v
 [AV] A vx[AV][Xv]v[AV]v [AV]   [AV]__[AV]__  [AV][AV][AV][AV][AV][AM][AM][AM][AM]    [AV]   v[AV]v[AV]v
.[I=]_[AV]   [I=] v[AV]v [I=]__.[I=]  [I=]    I [O+] n [O+] I  A [I=]   v[AV]v[I=]_
   [AV].___vx[AV][Xv]v_       _- _I___I___I__[AV]___.vx[AV][Xv]v
   [AV]   vxx[AV][Xv][Xv]v    _  - _            [AV]   vxx[AV][Xv][Xv]v
  v[AV]v   vx[AV][Xv]v  _ -  _               [AV]    vx[AV][Xv]v
  v[AV]v vxxx[AV][Xv][Xv][Xv]v _  -  -_           v[AV]v vxxx[AV][Xv][Xv][Xv]
 vx[AV][Xv]vvxxx[AV][Xv][Xv][Xv]v     _-  -  - _     v[AV]v vxxx[AV][Xv][Xv][Xv]
   [I=]      [I=]             _ -  -  - _ [I=]      [I=]
     ___  ___          _ -  -  -  -_   ___
___     ___       _  -  -  -  -  _ ___     ___`,
  },
  {
    title: 'Nachtfalter',
    hint: 'Beide Flügel spiegeln sich. Lass die Flächen um die vier dunklen Augen frei, damit der Rand leicht wirkt.',
    source: `                o           o
  [MX]Xxx[MX]           .       .           [MX]xxX[MX]
 [MX]+X .  xx[MX]        .     .        [MX]xx  . X+[MX]
 [MX]oX  ooo  xx[MX]      .   .      [MX]xx  ooo  Xo[MX]
 [MX]+Xoo [OX] oo   xx[MX]    . .    [MX]xx   oo [OX] ooX+[MX]
  [MX]oo [OX][OX][OX] o.    xx[MX]   [O+]   [MX]xx    .o [OX][OX][OX] oo[MX]
  [MX]+oo [OX] oo  .   xx[MX]  I  [MX]xx   .  oo [OX] oo+[MX]
   [MX]oXooo      .  xx[MX] [IO] [MX]xx  .      oooXo[MX]
     [MX]+X  .      .vxx[MX][IX][MX]xxv.      .  X+[MX]
       [MX]oXxxxxxxxxvvv[MX][IX][MX]vvvxxxxxxxxXo[MX]
          [MX]+X-----vvv[MX][IX][MX]vvv-----X+[MX]
        [MX]oooo  :  vvv[MX][IX][MX]vvv  :  oooo[MX]
      [MX]+oo [OX] oo   vv[MX] [IX] [MX]vv   oo [OX] oo+[MX]
     [MX]oXo [OX][OX][OX] o  :vv[MX] [Io] [MX]vv:  o [OX][OX][OX] oXo[MX]
     [MX]+Xoo [OX] oo : v[MX]  [Io]  [MX]v : oo [OX] ooX+[MX]
      [MX]oX ooo  :  [MX]   I   [MX]  :  ooo Xo[MX]
       [MX]+X:   :  [MX]    v    [MX]  :   :X+[MX]
         [MX]oX : [MX]             [MX] : Xo[MX]
          [MX]+[MX]                   [MX]+[MX]`,
  },
  {
    title: 'Wacht am Meer',
    hint: 'Der Lichtkegel bleibt frei. In den Streifen des Turms liegt das M nur auf der rechten Schattenseite.',
    source: ` .. .                          I
     . .. .. .                 A     [+x]
              . .. .. ..     [AV][AV][AV][AV][AV]
                         .. .I [+x] I
                            -I   I          [+x]
                       - -- =======
                   -- -      I [O+]:I
              - --           XXX[MX][MX]
          -- -               XXX[MX][MX]
     - --     -v-           I    :I    [+x]
 ---v-                      I  [O+] :I
                  -v-       I    :I
          -v-         [+x]     XXXX[MX][MX][MX]
                            XXXX[MX][MX][MX]
                           I      :I
                           I   [IM]  :I
.______.______.______._____I [MX][MX][MX][MX][MX]:I______.____
 ----       ----       -[MX][MX][MX][MX][MX]xxxxx[MX][MX][MX][MX][MX]      --
   ====       ==== [MX][MX][MX][MX][MX]xxxxx.....xxxxx[MX][MX][MX][MX][MX]
     ----       --[MX]xxxxx...............xxxxx[MX][MX][MX]
       ====       ====       ====       ====`,
  },
  {
    title: 'Eisblume',
    hint: 'Zwölf Spitzen umringen die Rosette. Die dunklen Hälften entstehen aus X und Gleichheitszeichen.',
    source: `                      [+x]

            [+x]        .x[X=]        [+x]
             xx      .x[X=]      xx
             .x[X=][X=]... .+[X=] ...o.x[X=]
              .+[X=][X=]   .+[X=]   o.+[X=]
     [+x]      .  .+[X=][X=]  o[O+][X=]  o.+[X=]  .      [+x]
       xx[X=][X=].    o[O+][X=][X=] o[O+][X=] o.[O+][X=]    ...xx
        ..++[X=][X=][X=]  o[O+][X=][X=]o[O+][X=]oo[O+][X=]  oo.++[X=][X=]
         . o.+[O+][X=][X=][X=]o[O+]xxxxx[O+][X=]oo.[O+]+[X=][X=] .
        ..   oo.[O+][X=]xx [o+][o+][o+] xx.[O+][X=][X=][X=]   ..
        .[X=][X=][X=][X=][X=][X=][X=]ox [o+][o+]ooo[o+][o+] x[X=]ooooooo.
  [+x]  xxxx++++[O+][O+][O+][O+]x [o+] o[O+x]o [o+] x[O+][O+][O+][O+]++++xxxx  [+x]
        .ooooooo[X=]x [o+][o+]ooo[o+][o+] xo[X=][X=][X=][X=][X=][X=][X=].
        ..   [X=][X=][X=][O+].xx [o+][o+][o+] xx[X=][O+].oo   ..
         . [X=][X=]+[O+].oo[X=][O+]xxxxx[O+]o[X=][X=][X=][O+]+.o .
        [X=][X=]++.oo  [X=][O+]oo[X=][O+]o[X=][X=][O+]o  [X=][X=][X=]++..
       xx...    [X=][O+].o [X=][O+]o [X=][X=][O+]o    .[X=][X=]xx
     [+x]      .  [X=]+.o  [X=][O+]o  [X=][X=]+.  .      [+x]
              [X=]+.o   [X=]+.   [X=][X=]+.
             [X=]x.o... [X=]+. ...[X=][X=]x.
             xx      [X=]x.      xx
            [+x]        [X=]x.        [+x]

                      [+x]`,
  },
  {
    title: 'Am Heiligabend',
    hint: 'Kleine o bilden die Girlande. Die rechte Seite der Tanne bekommt durch A und v ein dichteres Nadelkleid.',
    source: `               -[+x]-
       [+x]       . .            [+x]
                A
               A[Av][O+]     [+x]
 [+x]            A[O+][XV][Av]v
             [O+]xxoooo
          [+x]   oo[XV][Av][O+]
            oxxx[O+][XV][Av][XV]v    [+x]
           Axx[O+]x[XV][Av][XV][Av][XV][O+]
     [+x]    Ax[O+]xxx[Av][XV][Av][O+]ooo
            Axxxoooov
          Axxooo[Av][XV][Av][XV][Av][XV][O+]
         Aooo[O+]xx[XV][Av][XV][Av][O+][Av][XV]v      [+x]
       ooox[O+]xxxx[Av][XV][O+][XV][Av][XV][Av]ooo
    [+x]    [O+]xxxxxx[O+][Av][XV][Av]ooo[O+]
       [O+]xxxxxx[O+]xoooo[Av][O+][Av][XV][Av]v
     [O+]xxxxxx[O+]ooo[XV][Av][XV][O+][XV][Av][XV][Av][XV][Av][O+]v
    Axxxxxoooxxx[Av][O+][Av][XV][Av][XV][Av][XV][O+][XV]ooo
  ()() vYvYvYvYvYvYvYvYvY  ()()
 =====  (X)    [I=][I=][I=]       =======
 I I I======   [I=][I=][I=]       I  I  I
 I_I_II__I_I_____________I__I__I`,
  },
  {
    title: 'Sternenwal',
    hint: 'Die Rückenlinie beginnt dunkel und läuft zum Bauch in Punkte aus. Das Auge ist ein O mit einem Punkt.',
    source: `        .           [+x]                         .
    [+x]         .               .      [+x]
                                [Vx]
   .-    -.            .   [+x]     [Vx]     .      [Vx]
     '    ' [+x]     .              x[Vx][Vx][Vx]       [Vx][Vx]
[+x]     .  .                      . xxx[Vx]   [Vx][Vx][Vx]xx
    [XM][XM][XM][XM][XM][XM][XM][XM][XM][XM]                    xxxx[Vx][Vx][Vx]xxxx
  [XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM]                   xxxxxxx
 [XM][XM]XXXX[XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM]         [XM][XM][XM]XXXxxx
 xxxxxxXXXXXXXXX[XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM][XM]XXXXXX
   ..xxxxx  [O.]  xXXXXXXXXXXXxxx. xxxxXX
 __)  ...--   xxxxxxxxxx.. ) ___  __
  -------) ...[Xv][Xv].... )  ) ___
   __ )  )  )  v[Xv][Xv])  ) ___
     __  )  )  )vv[Xv][Xv] __
       __)  )  )vvvv[Xv][Xv]
         ________ vvvv[Xv][Xv]
                    vvv
----    ------    ------    ------    ------
    ======    ======    ======    ======    ===`,
  },
];
