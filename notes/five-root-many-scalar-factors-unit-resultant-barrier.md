# Many attached inert scalar factors can all be resultant-units

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** positive-source no-go.  It shows that even a fixed-power product of genuinely independent scalar-attached inert primes need not supply a single scalar–resultant raw-zero factor.  Scalar eighth remains OPEN.

The supplier theorem
\`five-root-scalar-resultant-inert-raw-supplier.md\` says that for the pure
cube
\[
 r\equiv2\pmod3,\qquad r\mid t,\qquad r\mid\mathcal R
 \quad\Longrightarrow\quad
 (H,Q)\equiv(0,0)\pmod r.                                  \tag{1}
\]
One might therefore try to win simply by attaching many independent inert
prime divisors to the exact scalar \(t\), hoping that some of them must also
hit the target resultant.

The existing positive supersingular source proves that this inference is
false even on a hypothetical fixed-power excessive corpus.

## 1. The existing source already carries a fixed-power scalar composite

In
\`notes/support-pure-transverse-supersingular-axes.md\`, assume the
hereditary pure-cube excess
\[
                         T\ge n^{5+\delta-o(1)}.
\]
For every fixed
\[
                         0<\theta<\delta/4
\]
the theorem chooses
\[
 m=\lfloor(\log n)^{1-a}\rfloor,\qquad
 X=n^{\theta/m},
\]
and one prime
\[
                         r_i\asymp X,\qquad r_i\equiv11\pmod{12}
\]
from each of \(m\) disjoint banks.  Put
\[
                         R_{\rm sc}=\prod_{i=1}^{m}r_i.
\]
Then
\[
                         R_{\rm sc}=n^{\theta+o(1)},         \tag{2}
\]
and there are still power-many genuine original octuples with
\[
                         pR_{\rm sc}\mid t,                 \tag{3}
\]
where \(p\asymp n\) is the original independent root-scale scalar prime.

Every factor \(r_i\equiv11\bmod12\) satisfies
\[
                         r_i\equiv2\pmod3.
\]
Thus every \(r_i\) is exactly an inert prime of the type required in (1).

This is already a genuinely independent multi-divisor scalar supply, with
fixed-power total product rather than merely a subpower list.

## 2. The same theorem keeps every one of those factors off the resultants

For one true four-root row \(x\), write its raw ordinary and quadratic
defects as \(L_x,U_x\).  The supersingular source defines
\[
             12K_x=L_x^4+3U_x^2-4tL_x.                     \tag{4}
\]
For the pure cube this is exactly the four-point identity, so
\[
             K_x=\mathcal R_x
\]
is the true four-cross-gap resultant (up to the fixed convention already
used in the repository).  Likewise for the partner row \(y\).

The positive source retains
\[
 \boxed{
 K_x\equiv K_y\not\equiv0\pmod{r_i}
 \qquad(1\le i\le m).
 }                                                            \tag{5}
\]
Therefore
\[
 \boxed{
 \gcd(R_{\rm sc},\mathcal R_x\mathcal R_y)=1.
 }                                                            \tag{6}
\]

In particular none of the \(m\) independent inert factors supplied by
(3) triggers the raw-zero implication (1).

This is not an arbitrary countermodel inserted after the positive lower.
The unit-resultant conditions are part of the actual retained source:
the proof pays the bad \(K=0\) fibres before the later transverse bins and
keeps the excessive exponent.

## 3. Why the proof can deliberately remove the common-factor branch

At one \(r_i\), the source first has
\[
                         r_i\mid t.
\]
If \(K_x\equiv0\pmod{r_i}\), the pure-cube identity (4) and inertness force
\[
                         L_x\equiv U_x\equiv0\pmod{r_i}.
\]
The pair-colouring argument in the supersingular construction then turns
this into two disjoint opposite nonzero score chords divisible by \(r_i\),
unless the two raw pairs coincide in one of the explicitly paid aliases.

The hereditary small-cell estimate pays the union of rows with such a
common divisor.  After this deletion the surviving source has
\[
                         K_xK_y\ne0\pmod{r_i}
\]
at every selected factor.

Thus the exact same arithmetic which makes (1) a strong decoder also makes
the \(K=0\) branch removable from the positive excess.

## 4. Consequence for multi-scalar-factor strategies

The implication
\[
\text{many independent }r_i\mid t
\quad\Longrightarrow\quad
\text{one useful raw measurement}
\]
is false on the currently strongest pure-cube positive source.

More quantitatively, the source can retain a fixed-power product
\[
                         R_{\rm sc}=n^{\theta+o(1)}
\]
of pairwise distinct inert scalar factors while **all** those factors are
resultant units.

Hence none of the following is a valid supplier argument:

1. count the number of independent scalar prime factors;
2. multiply their product and call it raw CRT depth;
3. assume a pigeonhole principle forces one factor to divide the target
   resultant;
4. use inertness alone without an actual resultant/alias incidence.

The single-native-prime obstruction was therefore not merely a shortage of
prime labels.  The positive source can carry many labels and still keep the
raw-singular event absent at all of them.

## 5. What information these factors actually retain

The supersingular source does retain the relative congruence
\[
                         K_x\equiv K_y\pmod{R_{\rm sc}},     \tag{7}
\]
with both sides units.

Using (4) and \(R_{\rm sc}\mid t\), this is
\[
 L_x^4+3U_x^2
 \equiv
 L_y^4+3U_y^2
 \pmod{R_{\rm sc}}.                                         \tag{8}
\]

At an inert prime this is equality of two nonzero anisotropic norm values,
not equality of the raw vectors.  The norm-one ratio has about \(r_i+1\)
possibilities; the construction exploits precisely this rich local
supersingular geometry.

So (7) is genuine arithmetic information, but it is a **one-scalar
relative norm measurement**, not two raw moment measurements.

Moreover the current product depth
\[
                         R_{\rm sc}=n^\theta,\qquad
                         \theta<\delta/4
\]
is far below the critical raw height
\[
                         M\asymp n^2.
\]

## 6. Updated independent-supplier requirement

A successful multi-divisor supplier must now add information that is
independent in a stronger sense than “another divisor of \(t\)”.

It must do at least one of:

* force a scalar-attached inert factor onto the actual target resultant
  **despite** the unit-resultant clean source;
* add another measurement of the raw vector \((H,Q)\) which is not merely
  the same norm value (8);
* use a separate physical modulus, such as the double-square matching
  supplier, whose provenance does not come from the scalar-factor bank;
* or prove a weighted inverse theorem showing that the unit-resultant
  supersingular branch itself is thin after the five-root projection.

This is now the precise reason the task needs a genuinely independent
multi-prime/raw-moment supplier rather than simply more native scalar
divisors.
