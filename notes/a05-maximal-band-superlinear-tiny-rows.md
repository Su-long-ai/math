# A05 — A01 self-bootstrap subsumes the pointwise-linear multi-carry branch on a maximal excess band

**Status.** This is an integration correction / priority update.  The earlier
multi-carry reductions remain valid auxiliary consequences, but they are no
longer the highest-yield A05 branch on a band realizing the global maximal
excess.  The unrestricted scalar eighth remains open.

Let
[
E_8(P,A)=n^{5+delta_ast+o(1)}
]
define the actual global excess exponent of a hypothetical counterexample.
Choose a dyadic Fourier band contributing
[
n^{5+delta_ast-o(1)}.
]

A01's new global-eighth self-bootstrap applies the original scalar energy
back to one dyadic score-row scale.

## 1. Every live row scale is tiny

For a dyadic row size
[
Rle N_g<2R,
]
A01 proves
[
sum_{p,t}W_{p,R}(t)^2
ll
rac{E_8(P,A)}{n^4R^2}.
]
The one-prime inverse on the maximal band forces a live scale with
[
sum_{p,t}W_{p,R}(t)^2
ge
n^{1+delta_ast/2-o(1)}.
]
Therefore
[
oxed{
Rle n^{delta_ast/4+o(1)}.
}
	ag{1}
]

Thus every score row used by the live dyadic component is tiny.

## 2. A heavy exact cell is necessarily superlinear in row support

On the same maximal band, retained heavy exact colored cells have
[
m_{p,t}
ge
n^{1+delta_ast/2-o(1)}.
	ag{2}
]
For a row on the live scale,
[
C_g(t)le M^{o(1)}N_g
le
n^{delta_ast/4+o(1)}.
	ag{3}
]
Hence the same exact cell needs
[
oxed{
R_p(t)
ge
n^{1+delta_ast/4-o(1)}
}
	ag{4}
]
different active score rows.

This is already above the A08-sharp linear scale.

Therefore the earlier A05 alternative

> every exact carry stays pointwise-linear, forcing a one-prime multi-carry
> fan

cannot be the maximal-band obstruction.

The multi-carry notes remain useful as general reductions away from a
maximal band, but the main A05 frontier is now the **single-carry,
superlinear-many-tiny-rows** object (1)--(4).

## 3. What A05 already gives on this sharpened cell

Choose one four-distinct record from each active row in (4), after the usual
paid resonances.

Using one physical chord per record as a graph edge gives a simple
role-split graph on (n) roots with
[
e
ge
n^{1+delta_ast/4-o(1)}.
]
All edge colors (g) are distinct.

The A05/A07 rooted-thin conflict bounds and the existing Janzer machinery
then give a fully physical, fully rainbow even cycle of length
[
O(1/delta_ast),
]
with:

* one common genuine first prime (p);
* one common exact nonzero level (t);
* all physical roots distinct inside the cycle;
* score rows and
  [
  h,A,B,C,R,Omega,N
  ]
  simultaneously rainbow after paid resonances are removed.

The exponent in the cycle extraction should now be read from
[
e/n=n^{delta_ast/4-o(1)},
]
so choose fixed
[
k>4/delta_ast
]
for a (2k)-cycle.

## 4. Tiny rows add a genuine new constraint

Each active score row has
[
N_gle n^{delta_ast/4+o(1)}
]
while the number of active rows is
[
n^{1+delta_ast/4-o(1)}.
]

Thus the cell has roughly the opposite geometry from a progression-like
large row:

* **many more than (n) row colors**;
* **each row contains only a small power of (n) physical chords**.

A08.17 shows that linear many active rows at critical height is genuinely
possible.  It does not supply this superlinear-many-tiny-rows package.

A05's earlier rooted-star identity also does not refute it: its critical
marked version has only sublinear row support.

## 5. Updated primary target

The live A05 theorem is now the sharp special fixed-level statement:

> At critical height, on a cleaned first-prime core, one exact nonzero
> carry (t) cannot be simultaneously realized in
> [
> n^{1+	heta}
> ]
> different score rows when every participating row has size at most
> [
> n^	heta
> ]
> for a fixed (	heta>0).

For the actual maximal band,
[
	heta=delta_ast/4+o(1).
]

This formulation is strictly stronger than the linear active-row theorem in
the exact direction forced by the self-bootstrap, and it avoids spending
effort on the now-subsumed pointwise-linear multi-carry alternative.
