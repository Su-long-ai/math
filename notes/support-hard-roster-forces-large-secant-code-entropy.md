# Hard marked rosters force large exact-secant and prime-code entropy

Date: 2026-12-04.  This is the entropy counterpart of the fixed-(J) menu no-go.  It uses the exact physical secant receiver already proved in
`original-true-moment-secant-projectors.md`; no random model is used.

Fix one exact nonzero cubic level (t) and a genuine private roster (mathcal R_t) of (U) true rows after the usual exact diagonals.  Put
[
 x(E)=d(E),qquad y(E)=ho(E)=Q(E)/d(E).
]
For (x(E)
e x(F)), let
[
 s(E,F)={y(E)-y(F)over x(E)-x(F)}
]
be the exact rational secant slope.

The existing exact receiver says that every nonvertical affine line
[
                              y=sx+b
]
of polynomial-height rational slope/intercept contains at most
(L=M^{o(1)}) true private rows at this fixed (t).  This is stronger than the general (Ln) exact-curve bound: the Newton/divisor argument for an affine ((d,ho))-line gives divisor-many (d)'s and then the exact ratio terminal.

Let (G) be **any** graph of marked ordered pairs on this roster; it may be the actual retained unconditional secant-CRT corpus and need not be the complete square.  Write (e(G)) for its oriented edge count.

## 1. One exact secant slope carries only (LU) marked edges

For fixed (s), partition the roster by the exact intercept
[
                              b(E)=y(E)-s x(E).
]
Two vertices have secant slope (s) exactly when they lie in the same intercept class.  Every class has size at most (L).  Therefore the number of oriented physical pairs of slope (s), even before restricting to (G), is
[
 sum_b |C_b|(|C_b|-1)
      le Lsum_b|C_b|
      le LU.                                                            	ag{1}
]
Hence
[
                         e_G(s)le LU                                   	ag{2}
]
for the actual marked edges as well.

The same statement holds on a comparable-weight dyad.  If vertex weights are within an (L)-factor of a common dyadic weight, then the total pair weight of one exact slope is at most (L^O(1)/U) of the full (U^2) dyadic pair scale.  No row weight is replaced by one outside that standard comparison.

## 2. A dense marked corpus necessarily uses a large slope menu

Let
[
                    E_*=e(G),qquad p_s=e_G(s)/E_* .
]
From (2),
[
 |p|_inftyle {LUover E_*},qquad
 sum_s p_s^2le {LUover E_*}.                                         	ag{3}
]
Thus the exact-slope distribution has min-entropy and Rényi-2 entropy
[
 H_infty(s),,H_2(s)
     ge log {E_*over LU}.                                             	ag{4}
]
Equivalently every list of (K) exact secants captures at most
[
                             KLU                                         	ag{5}
]
marked ordered pairs.

In the regime relevant to the current positive supplier, if a hard roster contributes
[
                             E_*ge U^2/L
]
(up to changing the subpower (L)), then
[
 oxed{quad
  #{	ext{occupied exact secants}}ge U/L^2,qquad
  H_infty,H_2gelog U-O(log L).
 quad}                                                                 	ag{6}
]
For (Uge n^{1+delta-o(1)}), a subpower exact-secant menu **cannot** carry a subpower fraction of this marked mass.

This is not merely failure to prove a short menu; it is a theorem that the dense hard branch itself forces polynomially many exact secants.

## 3. The genuine projective prime-name vectors inherit the same entropy

Fix the global label tuple ((lambda_1,ldots,lambda_J)) from the unconditional true secant supplier, with (J) large enough for its CRT reconstruction.  Let
[
                           mathbf q=(q_1,ldots,q_J)
]
be an actual name vector attached to an edge.  The current CRT theorem says (mathbf q) determines the exact rational secant (s).  Therefore edges carrying one fixed vector are a subset of the edges of one fixed slope, and
[
                          e_G(mathbf q)le LU.                          	ag{7}
]
Consequently the vector distribution satisfies the same entropy inequalities
[
 |p_{mathbf q}|_infty, 
 sum_{mathbf q}p_{mathbf q}^2
       le {LUover E_*}.                                                	ag{8}
]
In particular, on (E_*ge U^2/L),
[
 oxed{quad
  #{	ext{occupied actual prime-name vectors}}ge U/L^2.
 quad}                                                                 	ag{9}
]

The conditional divisor result from
`support-conditional-name-entropy-and-asymmetric-denominator.md`
goes in the complementary direction: after (s) is fixed there are only (L) possible actual fixed-(J) name vectors.  Hence, up to subpower factors, the code entropy and exact rational-secant entropy are the **same entropy**, not two independent taxes.

## 4. Interpretation for the multi-prime program

The original proposed dichotomy can now be sharpened:

- a genuinely short global menu of secants or prime-name vectors is impossible on a dense hard roster;
- the actual marked source instead has nearly maximal one-dimensional code entropy, (H_2gtrsimlog U);
- therefore a successful closure must **pay high entropy**, not compress it into (M^{o(1)}) labels.

Any later harmonic/random-character argument is allowed to use (3)--(9) as an exact collision-entropy input.  What is not automatic is a compatible original positive-to-signed lower: assigning arbitrary random signs to the exact secants would of course produce cancellation, but that artificial signing is not itself an identity in the scalar eighth.  The needed successor is a physical/harmonic observable whose fibres coarsen the secant code only by (M^{o(1)}), while preserving the original weights and a genuine lower or trace identity.

Together with the bidirectional fresh-radical theorem, the surviving branch therefore has both:

1. high exact-code entropy; and
2. a reduced secant denominator containing two large disjoint physical divisor packets.

This is the current strongest entropy normal form.  The unrestricted scalar eighth remains OPEN.
