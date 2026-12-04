# A single ordinary rational Haar character packs all complete-projector coordinates

Date: 2026-12-04. Branch: `research/multi-prime-entropy-denominator`.

This strengthens the complete-projector upper in
`support-complete-projector-haar-original-weight-near-sqrt.md`.

For every fixed even Schatten moment (2k), the previous proof used
(k+1) independent full rational Haar characters, one for each complete
projector integer.  Here one **single** ordinary Haar character of
(mathbf Q_{>0}^{	imes}) suffices.  No selected prime names, bank
coloring, squarefree truncation, or valuation-parity hypothesis is used.

The price is only that the deterministic packed observable has
polylogarithmically growing exponents.  Thus this is an upper-side entropy
theorem, not a bounded-complexity positive-to-signed intertwiner.

The unrestricted scalar eighth remains OPEN.

## 1. Complete projector integers

Fix one exact nonzero level (t), and true private rows
[
 E=(d_E,Q_E),qquad F=(d_F,Q_F).
]
For a fixed integer label (lambda), put
[
 N_lambda(E,F)
 =
 Q_Ed_F-Q_Fd_E
 +lambda d_Ed_F(d_E-d_F).
]
Exactly,
[
 N_lambda(E,F)
 =
 d_Ed_Figl((ho_E-ho_F)+lambda(d_E-d_F)igr),
 qquad
 ho_E=Q_E/d_E.
]

As before delete the finitely many zero-projector branches
(N_{lambda_j}=0) and the vertical branch (d_E=d_F); they keep their
existing exact-curve payments.

Fix
[
 J=2k+1
]
distinct global labels
[
 lambda_0,ldots,lambda_{2k}.
]

Because all physical coordinates have polynomial height and the label list
is fixed, there is a constant (C_*=C_*(k)) such that on every retained
edge
[
 1le |N_{lambda_j}(E,F)|le M^{C_*}.
]
Hence for every rational prime (ell),
[
 v_ell(|N_{lambda_j}(E,F)|)
 le
 V_*:=lceil C_*log_2 Mceil.
]

## 2. Radix packing of the full valuations

Choose the integer radix
[
 R>2kV_*+1.
]
For definiteness one may take
[
 R=4kV_*+3.
]

Define one positive integer edge observable
[
 oxed{
 mathfrak P_k(E,F)
 =
 prod_{j=0}^{2k}
 |N_{lambda_j}(E,F)|^{R^j}.
 }
 	ag{1}
]

Let (chi) be one full Haar character of
(mathbf Q_{>0}^{	imes}).  Thus
[
 mathbb E_chichi(q)
 =
 {f1}_{q=1}
]
for every positive rational (q).

On a retained physical graph (G), with the genuine row atoms (b_E), put
[
 K_chi(E,F)
 =
 {f1}_G(E,F)sqrt{b_Eb_F},
 chi(mathfrak P_k(E,F)).
 	ag{2}
]

## 3. One-character survival recovers every projector coordinate

Expand the (2k)-th Schatten moment on the usual alternating word
[
 E_1F_1, E_2F_1, E_2F_2,ldots,E_kF_k, E_1F_k,
 qquad E_{k+1}=E_1.
]

Haar survival for the single character means
[
 prod_{i=1}^k
 mathfrak P_k(E_i,F_i)
 =
 prod_{i=1}^k
 mathfrak P_k(E_{i+1},F_i).
 	ag{3}
]

Fix a rational prime (ell).  For each projector coordinate (j), write
[
 Delta_{j,ell}
 =
 sum_{i=1}^k
 v_ell(|N_{lambda_j}(E_i,F_i)|)
 -
 sum_{i=1}^k
 v_ell(|N_{lambda_j}(E_{i+1},F_i)|).
]
Then
[
 |Delta_{j,ell}|le kV_*.
 	ag{4}
]

Taking the (ell)-adic valuation of (3) gives
[
 sum_{j=0}^{2k}R^jDelta_{j,ell}=0.
 	ag{5}
]

The balanced radix representation is unique under (4).  Indeed, if (r)
is the largest index with (Delta_{r,ell}
e0), then
[
 |Delta_{r,ell}|R^r
 ge R^r,
]
whereas
[
 left|
 sum_{j<r}R^jDelta_{j,ell}
 ight|
 le
 kV_*rac{R^r-1}{R-1}
 <
 rac12R^r
]
by the choice of (R).  This contradicts (5).

Therefore
[
 oxed{
 Delta_{j,ell}=0
 quad
 	ext{for every }j,ell.
 }
 	ag{6}
]

Equivalently, for every projector label separately,
[
 oxed{
 prod_{i=1}^k
 |N_{lambda_j}(E_i,F_i)|
 =
 prod_{i=1}^k
 |N_{lambda_j}(E_{i+1},F_i)|.
 }
 	ag{7}
]

Thus one ordinary rational Haar character has recovered the same
coordinatewise **full valuation balance** that previously required
independent Haar characters.

## 4. Absolute values are removed by doubling the interpolation degree

Put
[
 X(E,F)=d_E-d_F,
 qquad
 Y(E,F)=ho_E-ho_F,
]
and
[
 P_+(lambda)
 =
 prod_{i=1}^k
 igl(Y(E_i,F_i)+lambda X(E_i,F_i)igr),
]
[
 P_-(lambda)
 =
 prod_{i=1}^k
 igl(Y(E_{i+1},F_i)+lambda X(E_{i+1},F_i)igr).
]

The factors (|d_Ed_F|) cancel from (7), so
[
 |P_+(lambda_j)|
 =
 |P_-(lambda_j)|
]
for all (2k+1) labels.

Hence
[
 P_+(lambda_j)^2-P_-(lambda_j)^2=0
 qquad(0le jle2k).
]
But
[
 deg(P_+^2-P_-^2)le2k.
]
Therefore
[
 oxed{
 P_+^2equiv P_-^2.
 }
 	ag{8}
]

Since (mathbf Q[lambda]) is an integral domain,
[
 (P_+-P_-)(P_++P_-)=0,
]
so
[
 P_+equiv P_-
 quad	ext{or}quad
 P_+equiv-P_-.
 	ag{9}
]

In either case the two degree-(k) polynomials have exactly the same roots
with multiplicity.  On the nonvertical branch those roots are the negatives
of the exact secant slopes.  Thus
[
 oxed{
 {s(E_i,F_i):1le ile k}_{m multi}
 =
 {s(E_{i+1},F_i):1le ile k}_{m multi}.
 }
 	ag{10}
]

So the one-character packed observable has exactly the same secant-multiset
survival consequence as the independent-character theorem.

## 5. Exact original-weight moment bound

The weighted traversal is now identical to the existing proof.  A surviving
word uses at most (k) exact secant classes; a fixed exact secant has rooted
physical degree (L=M^{o(1)}).

Write
[
 B=sum_E b_E,
 qquad
 eta=max_Eb_E.
]
Then
[
 oxed{
 mathbb E_chi
 |K_chi|_{S_{2k}}^{2k}
 le
 L_k B^{k+1}eta^{k-1}.
 }
 	ag{11}
]

Consequently some **single ordinary rational Haar character** satisfies
[
 oxed{
 |K_chi|_{2	o2}
 le
 L_k
 B^{1/2+1/(2k)}
 eta^{1/2-1/(2k)}.
 }
 	ag{12}
]

Equivalently,
[
 oxed{
 |K_chi|
 le
 L_ksqrt{Beta}
 left(rac Betaight)^{1/(2k)}.
 }
 	ag{13}
]

For the genuine reciprocal-row weights
[
 b_E=rac1{n^2N_{g(E)}},
]
this is the same natural near-(sqrt{A_t}/n^2) scale as the previous
complete-projector theorem.

## 6. What this improves

The strongest complete-projector entropy interface may now be stated with

- one exact positive integer (mathfrak P_k(E,F));
- one ordinary rational-prime Haar character;
- exact original weights;
- no actual selected names;
- no slot-indexed character family;
- no finite-field approximation;
- no prime coloring.

Thus the need for (k+1) independent rational characters was
representational, not structural.

## 7. Guardrail: this is still an upper-side packing

The radix
[
 Rasymp_klog M
]
depends on the ambient height, and the exponents (R^j) therefore grow
polylogarithmically.

So (mathfrak P_k) is not a fixed bounded-degree rational observable of
the B09 transition coordinates.  This theorem must not be advertised as the
missing positive-to-signed intertwiner.

Its correct use is narrower:

> any obstruction based only on “the complete-projector entropy theorem
> needs several independent rational characters” is removed.

The remaining scalar obstruction is still same-state source selection /
observable transfer on the row-centered physical source.

**Multi-prime / multi-divisor entropy upper remains CLOSED.**  
**Unrestricted scalar eighth remains OPEN.**


## 8. Refinement: deterministic sign tags reduce the label count back to (k+1)

The (2k+1) labels above were used only because absolute values lose the
sign of each projector product.  One can encode those signs inside the same
ordinary rational Haar character without using another character.

Now choose only
[
J=k+1
]
distinct projector labels
[
lambda_0,ldots,lambda_k.
]
Keep the same polynomial-height bound
[
|N_{lambda_j}(E,F)|le M^{C_*}
]
and the same radix
[
R>2kV_*+1.
]

Choose (k+1) distinct deterministic auxiliary primes
[
pi_0,ldots,pi_k>M^{C_*}.
]
By Bertrand, they may all be chosen at polynomial height.  In particular no
(pi_j) divides any nonzero physical projector integer used in the
argument.

Put
[
epsilon_j(E,F)
=
{f1}_{N_{lambda_j}(E,F)<0}
]
and define the tagged packed observable
[
oxed{
mathfrak T_k(E,F)
=
prod_{j=0}^{k}
 |N_{lambda_j}(E,F)|^{R^j}
 pi_j^{epsilon_j(E,F)}.
}
	ag{14}
]

Use one full Haar character of (mathbf Q_{>0}^{	imes}) on
(mathfrak T_k).

For every physical prime (ell
otin{pi_0,ldots,pi_k}), the same
balanced-radix argument gives coordinatewise equality of the **absolute**
projector valuations.  At the tag prime (pi_j), Haar survival gives
[
sum_{i=1}^{k}epsilon_j(E_i,F_i)
=
sum_{i=1}^{k}epsilon_j(E_{i+1},F_i),
	ag{15}
]
because the tag primes occur nowhere else.

Therefore, for every (j),
[
oxed{
prod_{i=1}^{k}
 N_{lambda_j}(E_i,F_i)
=
prod_{i=1}^{k}
 N_{lambda_j}(E_{i+1},F_i).
}
	ag{16}
]

The signed (d_Ed_F) prefactors cancel exactly on the alternating word, so
(16) yields
[
P_+(lambda_j)=P_-(lambda_j)
qquad(0le jle k).
]
Since (P_+-P_-) has degree at most (k), the (k+1) distinct labels give
[
oxed{P_+equiv P_-}.
	ag{17}
]

Hence the exact secant multisets coincide, and the weighted traversal gives
the same estimate
[
oxed{
mathbb E_chi|K_chi|_{S_{2k}}^{2k}
le
L_k B^{k+1}eta^{k-1}
}
	ag{18}
]
with

- one ordinary rational Haar character;
- only (k+1) complete physical projector labels;
- full projector valuations;
- exact original weights.

The auxiliary tag primes are fixed deterministic bookkeeping constants,
not record-dependent prime names and not extra sampled physical marks.
They are used only to encode the signs lost by passing to positive packed
integers.

This refinement supersedes the (2k+1)-label count in §§1--4 when the
shortest projector tuple is desired.  The same guardrail remains: the radix
(R=O_k(log M)) makes the packed observable unsuitable as a fixed-degree
B09 intertwiner.
