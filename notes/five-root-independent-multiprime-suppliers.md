# Five-root independent modular suppliers: same-slot CRT, p-active closure, and projection-order no-goes

**Branch:** `research/five-root-multiprime-raw-supplier`  
**Status:** one unconditional terminal theorem + one already-realized p-active supplier + three exact obstructions. The unrestricted scalar eighth remains OPEN.

## 0. Purpose and source pins

The current literal five-root decoder
(`notes/support-native-five-root-singular-modular-crt-and-rectangle-gate.md`,
commit `b9fc93ffdee0154e4182fddb38aaf730d58e0333`) is a terminal:
after exposing one actual source quartet and one actual positive root of the
target quartet, sufficiently many **prefix-measurable** raw-moment tests pay
the original fifth scale.

It is not a supplier theorem.  In particular the critical-height
Heath--Brown--Moroz family in
`notes/support-five-root-native-moment-obstruction.md`,
commit `505c4d50abc22634ff4deb6358e1378494a327d7`, gives
(gg n^{2/9}) different raw moment words above the same five true roots at
one clean native (qasymp n), (qmid t), with (Masymp n^2).
Therefore a short menu at one native prime is unavailable in general.

This note isolates the weakest genuinely independent replacement that is
enough at critical height.  The key distinction is **projection order**:
every modular test below must be determined by the same five exposed roots
before any of the other three target roots are read.

The positive score-row source is the p-active strip result
`notes/support-p-active-five-root-strip-decoder.md`,
commit `ea93c73dc1233d5dcab2bcb49afe183caa4a7925` on
`research/support-integration`.  The native p/q support grid used there is
C08's `checkpoints/c08-eight-divisor-pq-support-grid.md`.

## 1. Same-slot score-row CRT terminal

Work with a fixed integral cubic
[
        P(X)=aX^3+bX^2+cX+d,qquad a
e0,
]
and physical roots in an interval of length (O(M)).
Expose an actual source quartet (r), hence its exact nonzero scalar level
(t), and expose one actual positive target root (x).  Write the target as
[
        r'=(x,w;y,z),qquad
        P(x)+P(w)-P(y)-P(z)=t.
]

Let (m_1,ldots,m_k) be pairwise coprime squarefree moduli, all coprime to
the fixed leading discriminant data.  For each (i), before (w,y,z) are
read, the five-root prefix supplies a menu (mathcal U_i) of at most
(B_i) possible residues for the **same target upper pair score**
[
        U'=P(x)+P(w)pmod {m_i}.
]
The modulus and the menu may depend arbitrarily on the source quartet, the
exposed root (x), and (m_i), but not on (w,y,z).

Put
[
        R=prod_i m_i,qquad B=prod_i B_i .
]

### Proposition 1 — same-slot product criterion

The number of actual target rows compatible with all these supplied
measurements is
[
   ll_{P,epsilon}
   M^epsilon,B,3^{omega(R)}
   left(1+rac{M}{R}ight),
   	ag{1}
]
apart from the standard reflected-pair component, which is either excluded
by the signed-clean mask or paid once globally by the existing five-root
terminal.

In particular, for a fixed number of prime tests and subpower (B),

* one genuine score-row prime (pgg M/M^{o(1)}) pays the target;
* two independent primes (p_1,p_2asymp sqrt M) with
  (p_1p_2gg M/M^{o(1)}) pay the target;
* at the critical height (Masymp n^2), two genuinely independent
  root-scale primes (p_1,p_2asymp n) on the **same unread positive slot**
  are enough.

Thus such score-row measurements are a valid **raw-moment supplier**:
after the target rows have been reduced to the list (1), simply compute
their original raw linear/quadratic moment defects.  The resulting raw
moment menu is itself subpower and may be fed to the literal five-root CRT
terminal; in fact the direct row count is already as strong.

### Proof

Fix one menu choice (u_iinmathcal U_i) for every (i).
Then
[
        P(w)equiv u_i-P(x)pmod {m_i}.
]
At each prime divisor (ellmid R), a cubic congruence has at most three
roots unless the leading coefficient vanishes, which was excluded.
Therefore one complete score-menu choice produces at most
(3^{omega(R)}) residue classes for (wmod R).  CRT combines the
primewise classes because the moduli are coprime.  Each residue class has
(O(1+M/R)) integer representatives in the physical root interval.  After
summing over the (B) menu choices,
[
   #{w}ll B,3^{omega(R)}(1+M/R).
   	ag{2}
]

Fix one such actual (w).  The opposite exact pair score is now fixed:
[
        C=P(y)+P(z)=P(x)+P(w)-t.
   	ag{3}
]
Depress the cubic by (X_{m dep}=3aX+b).  With
[
 kappa=9ac-3b^2,qquad
 delta=2b^3-9abc+27a^2d,
]
the pair-sum factorization is
[
 Lambda(C):=27a^2C-2delta
 =(Y_{m dep}+Z_{m dep})
  (Y_{m dep}^2-Y_{m dep}Z_{m dep}
     +Z_{m dep}^2+kappa).
 	ag{4}
]
When (Lambda(C)
e0), the first factor is an integer divisor of the
fixed nonzero integer (Lambda(C)), of polynomial height.  There are
(M^epsilon) choices.  Once the sum
(s=Y_{m dep}+Z_{m dep}) is fixed, the second factor in (4) fixes the
product (Y_{m dep}Z_{m dep}), hence at most two ordered roots.
This gives the (M^epsilon) factor in (1).

When (Lambda(C)=0), either the depressed roots are reflected
((Y_{m dep}+Z_{m dep}=0)) or they lie on the fixed positive-definite
quadratic
[
Y_{m dep}^2-Y_{m dep}Z_{m dep}+Z_{m dep}^2+kappa=0.
]
The latter has (O_P(1)) integer solutions because (P) is fixed.
The reflected component is precisely the familiar exceptional component
already separated in the five-root terminal; on a signed-clean physical
mask it is absent, and without that mask it is paid globally rather than
misusing a divisor bound at zero.  This proves (1).

## 2. The already-realized supplier: p-active score strips

The support-integration result at
`ea93c73dc1233d5dcab2bcb49afe183caa4a7925` supplies a genuine instance
of Proposition 1.

For the first exposed quartet write its literal upper/lower pair scores
[
        S,qquad S-h,qquad h
e0.
]
On C08's synchronized strip, the target upper scores are (S+u) with
(pmid u), while the vertical native prime satisfies
[
        qmid h,qquad p
mid h.
]
For a pair score (T),
[
        Lambda(T)=27a^2T-2delta
]
is affine in (T).  If one displayed divisor code in the strip is
p-active, then
[
 pmidLambda(S+u-epsilon h)
 Longrightarrow
 pmidLambda(S-epsilon h).
 	ag{5}
]
The right side of (5) is computed from the first four actual roots alone.
Hence the independent row prime (p) is not post-hoc information from the
unknown target.

After exposing the fifth root (x), same-row membership gives
[
        P(w)equiv S-P(x)pmod p.
]
So Proposition 1 with (k=1) gives
[
        O_P(1+M/p)
]
possible (w)'s and then (M^epsilon) lower-pair completions.  In the
historical large-row regime (pasymp M) this is already
(M^epsilon) per five-root seed and hence (M^epsilon n^5) globally.

This is a real independent supplier: (p) is transverse to the native
(q), and (p
mid h).  It does **not** resurrect the false assertion that
the native (qmid h) predicts a short raw-moment menu.

The unresolved part of the synchronized grid is the p-score-unit branch
[
        p
midLambda(S),qquad p
midLambda(S-h),
   	ag{6}
]
because neither the prime-support grid nor the current derivative
equations force p-activity.

## 3. Obstruction A — one native prime is still insufficient

The critical-height construction in
`support-five-root-native-moment-obstruction.md` has
[
        Masymp n^2,qquad qasymp n,qquad qmid t,
]
the same source quartet, the same exposed fifth root, and
[
        gg n^{2/9}
]
different genuine target raw moment words at the same exact scalar level.

Therefore none of the following is legal:

1. infer a subpower raw first/second-moment menu from (qmid t);
2. count repeated uses of the same (q) as independent CRT factors;
3. use a menu chosen after seeing one of the remaining target roots;
4. treat a divisor of an unread future jump as prefix-measurable.

The full-product raw-moment CRT in the current decoder only starts **after**
the separate measurements have genuinely been supplied.

## 4. Obstruction B — B07 common-root CRT has the wrong projection order

B07's checkpoint
`auxiliary/B07/checkpoints/two-native-strip-exact-theta-and-code.md`
contains a genuine and useful multi-prime phenomenon.  In its
distinct-(q_j), common-physical-root branch, the same physical root (r)
satisfies, row by row,
[
 P(r)equiv A+P(s_j)pmod {q_j}
 quad	ext{or}quad
 P(r)equiv P(s_j)-Apmod {q_j}.
 	ag{7}
]
A fixed number of distinct (q_j)'s has product larger than the height of
(P(r)), so CRT recovers the exact integer (P(r)), hence (r).

This proves that genuine same-root multi-prime recovery exists in the
project.  But (7) is **not yet a five-root supplier**: its right-hand side
uses a different auxiliary physical endpoint (s_j) for each prime.
Those (s_j)'s are not determined by the one source quartet plus the one
target anchor.  Feeding (7) to the five-root terminal would therefore read
a sixth, seventh, ... root before fixing the primewise menus.

The strongest legal transfer is:

> If a future argument makes every (P(s_j)) in (7) a subpower menu
> determined by the same five-root prefix, then the B07 CRT becomes a
> valid instance of Proposition 1 after multiplying those menu sizes.

Without that additional prefix compression, it is a structural prototype,
not a supplier for the current terminal.

## 5. Obstruction C — same-twelve-root re-pairing is not a second same-slot measurement

The hollow translation tetrahedron produces two additional genuine nonzero
levels on the same twelve physical scores.  This does not by itself give a
second modular measurement of the target slot in Proposition 1.

First, the alternate matching changes which physical roots form the
relevant pair.  Its new score-row congruence therefore measures a different
pairing rather than the same unread (w).

Second, the original useful native divisor need not transport.  The exact
fixture
[
        15255 quad (p=113)
]
switches to levels
[
        -2163,qquad 422,
]
neither divisible by (113).  Thus “three positive levels on the same
twelve roots” cannot be counted as three independent CRT tests.

A useful re-pairing supplier must prove **same-slot transport**: after
fixing the same five-root prefix, every new test has to constrain the same
unread target root (or the same raw ordinary defect) before the other
target roots are exposed.

## 6. Multi-divisor raw-moment criterion versus score-row criterion

There are now two valid ways to trigger the terminal.

### Raw-moment product

If attached divisors of the already-known nonzero scalar (t) genuinely
supply raw ordinary moment residues, then the current decoder already gives
the sharp full-product price
[
        1+rac{M}{R_{m reg}R_{m sing}},
]
with menu products and reflected exceptions paid.  At critical height two
independent root-scale factors can therefore suffice if the corresponding
raw moment predictions are actually present.

If the tests supply only unordered negative-root lists, singular factors
are weaker and the threshold is
[
        R_{m reg}sqrt{R_{m sing}}.
]

### Same-slot score-row product

Proposition 1 needs no raw moment prediction at all.  It first recovers the
other positive root from several independent row congruences, then uses the
exact opposite pair sum.  Its price is
[
        M^epsilon B,3^{omega(R)}(1+M/R).
]
This is often cleaner for a transverse (p)-mark because a row congruence
has direct physical provenance, whereas relabelling that mark as the raw
ordinary defect would be false.

The two mechanisms should not be multiplied as if independent unless their
underlying physical measurements are simultaneously present on the same
original atom.

## 7. Strongest current replacement statement

The positive frontier can be stated without any false native-prime menu:

> **Five-root supplier dichotomy.**  On a selected original pair atom, if
> the five-root prefix supplies either
>
> 1. raw ordinary-moment measurements whose coprime modulus product is
>    (M^{1-o(1)}), with subpower menus; or
> 2. same-slot target-upper-score measurements whose coprime modulus
>    product is (M^{1-o(1)}), with subpower menus;
>
> then that atom lies in an (M^{o(1)}n^5) projected corpus.
>
> A single native (qasymp n), repeated measurements at that same prime,
> alternate pairings which change the unread slot, and primewise formulas
> using new auxiliary roots do not satisfy the hypothesis.

The p-active strip proves alternative 2 on one genuine branch with one
large independent (p).  The existing attached-divisor CRT proves the
terminal for alternative 1 once its raw predictions are supplied.

## 8. Next P0

The remaining high-value question is not another decoder.  It is a
**supplier theorem on the p-score-unit residual (6)**.

The clean targets, in decreasing order of value, are:

1. **two-root-scale same-slot rows:** force two coprime
   (p_1,p_2asymp n), both prefix-measurable and both constraining the
   same target upper pair; Proposition 1 would close the branch at
   (Masymp n^2);
2. **one row + one true raw divisor:** combine one prefix-measurable
   score-row modulus with an independently supplied ordinary raw-moment
   divisor only after proving they live on the same original atom;
3. **prefix-compress B07:** turn the varying auxiliary values (P(s_j))
   in (7) into a subpower menu from the same five roots, after which the
   distinct-(q_j) common-root CRT becomes legal;
4. **obstruction:** construct a critical-height p-score-unit physical
   family which retains the genuine synchronized p/q grid yet has a
   polynomial same-prefix completion family.  Such an example would rule
   out all score-row supplier routes at once and redirect the proof to the
   high proper-secant/hollow code.

Do not spend further work on a short menu at one native (q); that route
is already refuted at the exact critical height.
