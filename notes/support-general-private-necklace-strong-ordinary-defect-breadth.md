# General private necklaces: adjacent rooted books are strongly broad in ordinary defect

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED pointwise breadth consequence from the existing fixed-score transition-curve theorem. The unrestricted code budget remains OPEN.

The global Lai--Wu square bound gives a useful weighted energy, but the
surviving high-book sector has a stronger **pointwise** breadth consequence
that comes for free from the fixed-score transition-curve theorem already on
main.

For one rooted book \(\mathcal B(a',a)\), fixing its ordinary triangle defect
is exactly fixing one affine line in the genuine \((\Delta J,\Delta Q)\)
transition plane.  Main proves that every supplied bounded-degree curve at
one nonzero physical cubic transition score contains at most
\(M^{o(1)}n\) true private transition blocks.

Therefore one ordinary-defect value supports at most \(M^{o(1)}n\) marks of
one rooted book.  Combined with the adjacent high-book condition from the
two-mark propagation theorem, every unclosed pair of consecutive turns is
strongly broad in ordinary defect.

## 1. Identify the rooted-book defect with one transition coordinate

Fix the physical shore anchor
\[
e=(a',a),\qquad
h=P(a')-P(a)\ne0,\qquad
j=a'-a.
\]

For a canonical rooted-book mark \(d\), choose witnesses
\[
d=P(u)-P(v),\qquad
d-h=P(u')-P(v').
\]

Orient the full witness transition from the \(d\)-chord to the
\((d-h)\)-chord:
\[
L=\Xi'-\Xi=(A,B,D).
\]
Then
\[
D=-h
\]
is fixed and nonzero, while
\[
A=(u'-v')-(u-v).
\]

The rooted ordinary triangle defect is
\[
J_e(d)
=
j-\big((u-v)-(u'-v')\big)
=
j+A.
\tag{1}
\]

Thus fixing \(J_e(d)=J_*\) is exactly the affine line
\[
\boxed{A=J_*-j}
\tag{2}
\]
in the true transition \((A,B)\)-plane.

## 2. One ordinary-defect slice has at most \(n^{1+o(1)}\) marks

The fixed-score transition-curve theorem applies to every supplied
bounded-degree nonzero curve
\[
F_e(A,B)=0
\]
after the anchor \(e\) and its exact nonzero cubic score \(D=-h\) are
exposed.

Apply it to the line
\[
F_e(A,B)=A-(J_*-j).
\]

The theorem gives
\[
\#\{\text{actual private transition blocks over }e:J_e=J_*\}
\ll M^{o(1)}n.
\tag{3}
\]

Our rooted book counts numerical marks and chooses one canonical private
transition block for each mark, so
\[
\boxed{
c_e(J_*)\ll M^{o(1)}n.
}
\tag{4}
\]

Consequently, with
\[
s_e=|\{J:c_e(J)>0\}|,
\]
one has the pointwise lower bound
\[
\boxed{
s_e
\ge
M^{-o(1)}\,\frac{B_e}{n}.
}
\tag{5}
\]

## 3. Combine with the adjacent high-book product

On an unclosed almost-regular long carrier, two-mark propagation already
allows us to require
\[
B_iB_{i+1}>M^{-o(1)}d^3,
\qquad d=U/n,
\tag{6}
\]
for every adjacent pair of rooted turns, on both true translated rosters.

Applying (5) twice,
\[
s_i s_{i+1}
\ge
M^{-o(1)}
\frac{B_iB_{i+1}}{n^2}.
\]
Hence every surviving adjacent pair satisfies
\[
\boxed{
s_i s_{i+1}
>
M^{-o(1)}
\frac{d^3}{n^2}.
}
\tag{7}
\]

This is a direct physical breadth theorem; no averaging over rooted anchors is
used.

## 4. Top-dyad consequence

At
\[
d\asymp n,
\]
equation (7) becomes
\[
\boxed{
s_i s_{i+1}>n^{1-o(1)}
}
\tag{8}
\]
for every adjacent pair on both rosters.

Multiplying around one \(\ell\)-cycle,
\[
\left(\prod_i s_i\right)^2>n^{\ell-o(1)},
\]
so
\[
\boxed{
\left(\prod_i s_i\right)^{1/\ell}
>
n^{1/2-o(1)}.
}
\tag{9}
\]

Thus the top-dyad residual is not merely polynomially broad by the tiny
Lai--Wu exponent: its true ordinary-defect supports have geometric mean at
least \(n^{1/2-o(1)}\).

Individual books may still alternate between narrower and very broad
neighbors, so (8) does not assert \(s_i\ge n^{1/2}\) pointwise.

## 5. Relation to the Lai--Wu energy

The preceding global Lai--Wu theorem remains useful because it controls the
**square multiplicities**
\[
\sum_{e,J}c_e(J)^2
\]
with a fixed-power saving.  The present result instead controls support
breadth on every high adjacent pair.

After B16, the support threshold (7) is stronger than the B24
Lai--Wu-only breadth threshold.  The two facts should therefore be used
together:

- B25: every adjacent pair is strongly broad in \(J\);
- B22/B24: concentration of multiplicity inside those broad supports has a
  global \(L^8\) cost.

The surviving object is a genuinely broad-and-energy-controlled
variable-horizontal two-turn family.

## 6. Updated successor

At the top scale, any valid two-turn inverse must now handle adjacent
transition books whose ordinary-defect supports have product \(>n^{1-o(1)}\),
while their same-\(J\) collision energy is bounded by Lai--Wu.

A bounded list of vertical lines, or any bounded-degree curve menu of total
size \(o(n^{1/2})\) on both neighboring turns, cannot explain the surviving
mass.

The next useful theorem should exploit the **joint incidence of two broad
ordinary-defect sets through the same physical center**, together with either

- the two inherited full-support holes, or
- the nonlinear B09 holonomy on the parallel \(S_4\) ladder.

Another one-turn fixed-\(J\) estimate cannot improve the exponent.
