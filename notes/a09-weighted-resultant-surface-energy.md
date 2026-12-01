# A09 — weighted hereditary near-diagonal energy on the physical rich-fan surface

Status: **PROVED weighted transfer / genuine heavy weights remain maximally dispersed.**

A02 has proved, by the A09/Jing--Wu partition mechanism, the following
hereditary statement for the physical resultant--potential surface attached
to a fixed generic outer pair:
\[
E_+(X)\ll_{P,\varepsilon,\eta}M^\eta |X|^{2+\varepsilon}
\tag{1}
\]
for **every** finite physical subset \(X\) of that surface.

This note upgrades (1) from indicator sets to arbitrary nonnegative weights
and then applies it to A01's genuine phase-aligned weighted rich fans.  The
conclusion is that the real conditional weights cannot re-concentrate the
four-coordinate switching code after the unweighted support theorem.

## 1. General weighted hereditary-energy lemma

Let \(\mathcal X\) be a finite subset of an abelian group, and assume that
for every \(Y\subseteq\mathcal X\),
\[
E_+(Y)
:=
\#\{y_1+y_2=y_3+y_4:\ y_i\in Y\}
\le C |Y|^{2+\varepsilon},
\qquad 0<\varepsilon<2.
\tag{2}
\]

Let
\[
w:\mathcal X\to[0,\infty),
\qquad
\beta=\|w\|_\infty,
\qquad
\mu=\sum_xw(x).
\]
Define the weighted additive energy
\[
E_+(w)
=
\sum_{x_1+x_2=x_3+x_4}
w(x_1)w(x_2)w(x_3)w(x_4).
\tag{3}
\]

Then
\[
\boxed{
E_+(w)
\ll_\varepsilon
C\,\beta^{\,2-\varepsilon}\mu^{\,2+\varepsilon}.
}
\tag{4}
\]

### Proof

For \(j\ge0\), put
\[
X_j
=
\{x:\ 2^{-j-1}\beta<w(x)\le2^{-j}\beta\}.
\]
Only finitely many \(X_j\) are nonempty, and
\[
|X_j|
\le
2^{j+1}\mu/\beta.
\tag{5}
\]

For four layers, let
\[
Q(X_1,X_2,X_3,X_4)
=
\#\{x_1+x_2=x_3+x_4:\ x_i\in X_i\}.
\]
Fourier Hölder gives
\[
Q(X_1,X_2,X_3,X_4)
\le
\prod_{i=1}^4 E_+(X_i)^{1/4}.
\tag{6}
\]
Using (2),
\[
Q(X_{j_1},\ldots,X_{j_4})
\le
C
\prod_{i=1}^4
|X_{j_i}|^{1/2+\varepsilon/4}.
\tag{7}
\]

The contribution of these four layers to (3) is at most
\[
\beta^4 2^{-(j_1+\cdots+j_4)}
Q(X_{j_1},\ldots,X_{j_4}).
\]
Insert (5)--(7):
\[
\ll_\varepsilon
C\,
\beta^{2-\varepsilon}\mu^{2+\varepsilon}
\prod_{i=1}^4
2^{-j_i(1/2-\varepsilon/4)}.
\]
Since \(\varepsilon<2\), the four geometric sums converge.  This proves (4).

No lower cutoff on the weights and no bound on the number of dyadic layers is
required.

## 2. Apply to the A02 physical resultant--potential surface

For one generic outer pair \(U_0,U_1\), A02 uses
\[
V=(y,z)
\longmapsto
X(V)=(S(V),\Phi(V),D(V))
\]
on an irreducible cubic graph surface.  The map \(V\mapsto(S,\Phi)\) has
multiplicity at most two.

The hereditary theorem (1) therefore implies, for every nonnegative physical
weight \(w_V\),
\[
\boxed{
E_{\rm surf}(w)
\ll_{P,\varepsilon,\eta}
M^\eta
\beta^{\,2-\varepsilon}\mu^{\,2+\varepsilon},
}
\tag{8}
\]
where
\[
\beta=\max_V w_V,
\qquad
\mu=\sum_Vw_V,
\]
and the left side is the weighted collision energy of the surface points
\(X(V)\).

Appending extra exact coordinates can only remove collisions.  Thus (8)
also holds for A02's augmented codes
\[
(S,\Phi,D,T)
\]
and, after the fixed nonresonant change
\[
W_\square=-\xi\,\Delta\Phi,
\]
for the exact difference code
\[
(\Delta T,\Delta S,\Delta D,W_\square).
\tag{9}
\]

## 3. Genuine A01 weighted rich fan

Fix one A01 phase-aligned weighted rich outer triple
\[
\mathbf U=(U_0,U_1,U_2).
\]
Recall the scaled genuine heavy edge weights
\[
a_\alpha(U,V)\ge0,
\qquad
a_\alpha(U,V)\le n^{o(1)}.
\]
On a rich fan define the common-neighbor weight
\[
\boxed{
w_V
=
a_\alpha(U_0,V)
a_\alpha(U_1,V)
a_\alpha(U_2,V).
}
\tag{10}
\]

A01 proves
\[
\mu=\sum_Vw_V=n^{2-o(1)}
\tag{11}
\]
and
\[
\beta=\max_Vw_V=n^{o(1)}.
\tag{12}
\]

At critical height
\[
M=n^{2+o(1)}.
\]
Taking \(\varepsilon,\eta\to0\) after the fixed-power bookkeeping, (8) gives
\[
\boxed{
E_{\rm surf}(w)
\le
n^{4+o(1)}.
}
\tag{13}
\]

Thus the actual heavy conditional weighting has the same near-diagonal energy
scale as an unweighted \(n^2\)-point set.

## 4. Maximal weighted difference dispersion

Let
\[
r_w(\Delta)
=
\sum_{X(V_1)-X(V_2)=\Delta}
w_{V_1}w_{V_2}.
\]
Then
\[
\sum_\Delta r_w(\Delta)
=
\mu^2
=
n^{4-o(1)},
\tag{14}
\]
while by (13),
\[
\sum_\Delta r_w(\Delta)^2
\le
n^{4+o(1)}.
\tag{15}
\]

Cauchy therefore forces
\[
\boxed{
\#\{\Delta:r_w(\Delta)>0\}
\ge
n^{4-o(1)}.
}
\tag{16}
\]

More strongly, for every fixed \(\gamma>0\), the total weighted pair mass on
shifts with
\[
r_w(\Delta)>n^\gamma
\]
is
\[
\le
n^{4-\gamma+o(1)}.
\tag{17}
\]
Hence, after deleting \(o(\mu^2)\) weighted ordered pairs, every surviving
exact surface shift has weight \(n^{o(1)}\).

By the augmented-code observation, the same statements hold for
\[
\boxed{
(\Delta T,\Delta S,\Delta D,W_\square).
}
\tag{18}
\]

So A02's maximal four-coordinate difference support is not merely an
unweighted artifact: it persists at full exponent for A01's **genuine
phase-aligned conditional weights**.

## 5. Impact

This closes one possible escape route in the signed rich-fan program.

A coherent counterexample cannot hide the true first-prime heavy mass on a
small weighted set of physical switching labels after the unweighted
Jing--Wu theorem is applied.  The weighted mass itself occupies
\[
n^{4-o(1)}
\]
exact four-coordinate transitions, with subpower shift weight after trimming.

Therefore the remaining cross-prime obstruction is genuinely a correlation
between

- the near-bijective prime-triple code;
- the near-bijective two-resultant code;
- and the phase-aligned **broad weighted transition code**,

not a mismatch between unweighted geometry and the actual conditional
weights.

This does not by itself close the final signed sum: the first-prime labels
may still correlate with the broad exact transitions.  It does remove the
need for any further “weighted version of Jing--Wu” input.

## NEXT

1. Combine (18) with A01's near-injective prime-triple map on the same
   weighted fan.
2. Search only for cross-prime signed estimates capable of exploiting two
   simultaneously near-injective codes; a further positive/weighted energy
   theorem is no longer missing.
3. In the polynomial-divisibility formulation
   \(p_0p_1p_2\mid\mathcal G_{\mathbf U}(D_1,D_2)\), retain the weighted
   four-coordinate shift rather than applying a support-only sieve.
