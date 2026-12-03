# C03 checkpoint 101 — fixed score fibre gives an endpoint-type tensor normal form

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED legal fixed-\(C\) direct-sum reduction and explicit native tensor kernel. Scalar eighth remains OPEN on the physically compressed fixed-\(C\) endpoint-type matrix.

Checkpoint 100 proves that after the angular inverse fixes one genuine
switching shift
\[
\tau_*=\Delta C_+ \pmod p,
\]
every **typed potential-line pair** is a partial monomial.

There is a further legal reduction.

The source pair-score residue
\[
C=C_+(q)\pmod p
\]
is a deterministic vertex coordinate.  Since the target score is
\[
C+\tau_*,
\]
the fixed-shift record operator maps
\[
\mathcal H_C
\longrightarrow
\mathcal H_{C+\tau_*}.
\]

Different source \(C\)-fibres and their target fibres are orthogonal.
Therefore the true fixed-shift middle operator is a direct sum:
\[
\boxed{
\mathcal K_{\chi_*,\tau_*}
=
\bigoplus_{C\in\mathbf F_p}
\mathcal K_{\chi_*,\tau_*;C}.
}
\tag{1}
\]

This is a vertex-space direct sum, not an edge-label refinement, and hence
\[
\boxed{
\|\mathcal K_{\chi_*,\tau_*}\|
=
\max_C
\|\mathcal K_{\chi_*,\tau_*;C}\|.
}
\tag{2}
\]

Inside one fixed \(C\)-block, a live endpoint type
\[
(s,r)
\]
already determines the natural potential point exactly:
\[
\boxed{
A_C(s)
=
s^2-2\kappa+\frac{2C}{s},
}
\tag{3}
\]
\[
\boxed{
B_C(r)
=
r^2-2\kappa+\frac{2C}{r}.
}
\tag{4}
\]

Hence the native product between source endpoint type \((s,r)\) and target
type \((s',r')\) is
\[
\boxed{
W_\square
=
-\Bigl(A_{C+\tau_*}(s')-A_C(s)\Bigr)
 \Bigl(B_{C+\tau_*}(r')-B_C(r)\Bigr).
}
\tag{5}
\]

Thus the native character factor is the exact tensor product
\[
\boxed{
\chi_*(W_\square)
=
\chi_*(-1)\,
K^A_{C,\tau_*}(s,s')\,
K^B_{C,\tau_*}(r,r'),
}
\tag{6}
\]
where
\[
K^A_{C,\tau_*}(s,s')
=
\chi_*\!\left(
A_{C+\tau_*}(s')-A_C(s)
\right),
\tag{7}
\]
\[
K^B_{C,\tau_*}(r,r')
=
\chi_*\!\left(
B_{C+\tau_*}(r')-B_C(r)
\right).
\tag{8}
\]

Since \(A_C\) and \(B_C\) have cubic finite fibres, each one-axis complete
kernel is a bounded-fibre pullback of the ordinary Paley difference matrix.
Therefore, for every nonprincipal \(\chi_*\),
\[
\boxed{
\|K^A_{C,\tau_*}\|_{2\to2},
\ \|K^B_{C,\tau_*}\|_{2\to2}
\ll \sqrt p.
}
\tag{9}
\]

Consequently the bare complete endpoint-type native tensor has
\[
\boxed{
\|K^A\otimes K^B\|
\ll p.
}
\tag{10}
\]

Equation (10) is not yet the target.  Its purpose is to identify the exact
remaining object:

> the only unresolved fixed-\((\chi_*,\tau_*,C)\) difficulty is the
> **physical sparse compression of this explicit two-axis Paley pullback,
> together with the actual crossed B09 modulation.**

No potential-line internal frequency, no score-fibre synthesis, and no
hidden line-copy map remains inside this block.

## 1. Recover the potential point from \((C,s,r)\)

For one record
\[
q=(x,y,z,w)
\]
on the assigned-prime residue level,
\[
C=P_\kappa(x)+P_\kappa(w)
\equiv
P_\kappa(y)+P_\kappa(z)
\pmod p
\]
because the exact scalar level is divisible by \(p\).

Put
\[
s=x+w,\qquad r=y+z.
\]

The natural potentials are
\[
A=3(x^2+w^2),
\qquad
B=3(y^2+z^2).
\]

The cubic pair-score identity is
\[
P_\kappa(x)+P_\kappa(w)
=
\frac{s}{2}
\bigl(A+2\kappa-s^2\bigr).
\]

On the live non-axis chart
\[
s\ne0,
\]
so solving for \(A\) gives
\[
A
=
s^2-2\kappa+\frac{2C}{s}.
\]

The negative same-sign pair gives identically
\[
B
=
r^2-2\kappa+\frac{2C}{r}.
\]

This proves (3)--(4).

The geometric natural-line equation is then automatic:
\[
sA-rB
=
(s-r)(s^2+sr+r^2-2\kappa).
\]

So at fixed \(C\), a typed line no longer carries a free line parameter:
it contributes one potential point.

## 2. Fixed score shift is an honest block direct sum

Let
\[
\mathcal H_C
=
\ell^2\{q:C_+(q)\equiv C\pmod p\}
\]
with all legal refined vertex labels appended.

The fixed-\(\tau_*\) middle kernel has an entry only if
\[
C_+(d)-C_+(q)=\tau_*.
\]

Hence
\[
q\in\mathcal H_C
\quad\Longrightarrow\quad
d\in\mathcal H_{C+\tau_*}.
\]

Since
\[
C\mapsto C+\tau_*
\]
is a permutation of \(\mathbf F_p\), the target subspaces are mutually
orthogonal as \(C\) varies.

Thus the operator is block diagonal up to this fixed permutation, proving
(1)--(2).

Retaining \(C\) here does **not** change the scalar operator.  It is the
native vertex coordinate already used in the A01 three-code, and the
fixed-shift middle matrix preserves it up to a deterministic translation.

## 3. Native tensor factorization

For source state
\[
(s,r;C)
\]
and target state
\[
(s',r';C+\tau_*),
\]
equations (3)--(4) give
\[
\Delta A
=
A_{C+\tau_*}(s')-A_C(s),
\]
\[
\Delta B
=
B_{C+\tau_*}(r')-B_C(r).
\]

The exact native product is
\[
W_\square=-\Delta A\,\Delta B.
\]

Multiplicativity of the same physical character yields (6).

No second character is introduced: both one-axis factors use the same
\(\chi_*\).

## 4. One-axis map has fibre at most three

Fix \(C\) and a prescribed potential value \(a\).

The equation
\[
A_C(s)=a
\]
is
\[
s^2-2\kappa+\frac{2C}{s}=a.
\]

Multiplying by \(s\ne0\),
\[
\boxed{
s^3-(a+2\kappa)s+2C=0.
}
\tag{11}
\]

Hence
\[
\boxed{
\#\{s:A_C(s)=a\}\le3.
}
\tag{12}
\]

The same statement holds for \(B_C(r)\).

Define the pushforward
\[
(U_C f)(a)
=
\sum_{s:A_C(s)=a}f(s).
\]

By (12),
\[
\|U_C\|\le\sqrt3.
\]

Let
\[
P_\chi(a,a')
=
\chi(a'-a)
\]
be the complete Paley difference matrix on \(\mathbf F_p\).
For nonprincipal \(\chi\),
\[
\|P_\chi\|=\sqrt p
\]
up to the harmless zero convention.

Then
\[
K^A_{C,\tau_*}
=
U_{C+\tau_*}^\ast
P_{\chi_*}
U_C
\]
up to vertex units, and therefore
\[
\|K^A_{C,\tau_*}\|
\le3\sqrt p.
\]

Likewise for \(K^B\).  This proves (9)--(10).

## 5. Physical record multiplicity at one endpoint state is bounded

Fix
\[
(C,s,r).
\]

Equations (3)--(4) fix
\[
(A,B).
\]

Thus
\[
\Sigma=s+r,
\qquad
h=s-r,
\]
\[
\Tau=(A+B)/3,
\qquad
k=(A-B)/3
\]
are all fixed modulo \(p\).

The natural-coordinate physical fibre theorem leaves only \(O_P(1)\)
residue records and \(M^{o(1)}\) critical-height physical lifts.

Therefore each endpoint-type state in the fixed-\(C\) matrix corresponds
to only
\[
M^{o(1)}
\]
actual physical records.

All large replication must come from **many distinct endpoint types**, not
from hidden record multiplicity at one state.

## 6. Pair-score population bound

Let
\[
d_C
=
\#\{U\in A^2:T(U)\equiv C\pmod p\}.
\]

Every record in the \(C\)-fibre uses two same-sign pairs with the same score
residue \(C\). Therefore
\[
\boxed{
|\mathcal R_C|
\le d_C^2.
}
\tag{13}
\]

For true conditional record mass
\[
b_q=\frac1{n^2N_{g(q)}}\le n^{-2},
\]
the whole score fibre satisfies
\[
\boxed{
\mu_C
:=
\sum_{q\in\mathcal R_C}b_q
\le
\frac{d_C^2}{n^2}.
}
\tag{14}
\]

Thus any weighted fixed-\(C\) obstruction must live on a genuinely heavy
pair-score residue.

The global second moment
\[
V_p=\sum_Cd_C^2
\]
from checkpoint 83 is therefore the correct positive budget for these
blocks.

## 7. Updated fixed-character frontier

The fixed-\((\chi_*,\tau_*)\) problem no longer contains:

- line-internal additive zero modes;
- coherent summation over source score \(C\);
- hidden multiplicity inside one typed endpoint state.

It is exactly:

\[
\boxed{
\text{physical sparse compression of }
K^A_{C,\tau_*}\otimes K^B_{C,\tau_*}
\text{ at one heavy }C,
}
\tag{15}
\]
with

- genuine original row normalization;
- actual B09/cofactor modulation;
- endpoint-disjoint support;
- legal row/cofactor vertex refinements.

This is the smallest current middle-kernel object.

## 8. Exact successor

Split the fixed-\(C\) branch by pair-score population.

### Typical score fibre
If
\[
d_C\le n^{o(1)},
\]
then
\[
\mu_C\le n^{-2+o(1)}.
\]
Such a block is already at the scalar atom scale by positive
Hilbert--Schmidt control and should be paid directly.

### Heavy score fibre
If
\[
d_C\ge n^\eta
\]
for fixed \(\eta>0\), exploit the fact that this is a genuine large
binary-cubic pair-score residue class.  The available inputs are:

- checkpoint 83's global \(V_p\) budget;
- C01's broad-score native-product mixing theorems;
- exact pair-score divisor lifting;
- dual-prime CRT if a second root-scale prime is present.

The next theorem should show that a fixed-power middle-kernel excess forces
one of these heavy \(C\)-fibres and then classify/pay that heavy residue.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
