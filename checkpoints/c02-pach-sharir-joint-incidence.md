# C02 checkpoint 20 — Pach--Sharir improves fixed joint \((J,\tau)\) to \(n^{8/3+o(1)}\)

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED incidence strengthening of checkpoint 18. Scalar eighth remains open.

Checkpoint 18 reduced one fixed nonzero joint frequency cell
\[
(J,\tau)=(J_0,\tau_0)
\]
to incidences between

- an initial **outer pair state**, and
- an initial **inner pair state**,

and used only the elementary fact that one fixed cubic curve contains
\(O(n)\) points of \(A^2\).  The resulting bound was
\[
M^{o(1)}n^3.
\]

The actual curve family has two degrees of freedom.  Applying the standard
Pach--Sharir point--curve incidence theorem improves the joint slice to

\[
\boxed{
\mathcal E(J_0,\tau_0)
\ll_{P,\varepsilon}
M^\varepsilon n^{8/3}
\qquad(J_0\ne0).
}
\tag{1}
\]

At the critical scale \(M=n^{2+o(1)}\), this is
\[
n^{8/3+o(1)}.
\]

The incidence theorem used here is the standard two-degrees-of-freedom
bound for bounded-degree real algebraic curves:
\[
I(\mathcal P,\Gamma)
\ll_{d,M_0}
\max\{
|\mathcal P|^{2/3}|\Gamma|^{2/3},
|\mathcal P|,
|\Gamma|
\}.
\tag{2}
\]
One convenient explicit reference is Pach--de Zeeuw,
*Distinct distances on algebraic curves in the plane*,
arXiv:1308.0177, Theorem 2.3, where (2) is stated in precisely the form
requiring:

1. any two curves meet in at most \(M_0\) points of the chosen point set;
2. any two chosen points lie on at most \(M_0\) curves.

We verify both conditions directly below with an absolute \(M_0\).

## 1. Pair-state coordinates

Work with the depressed cubic
\[
P_\kappa(x)=x^3+\kappa x.
\]

For one ordered physical pair \((c,d)\), use symmetric coordinates
\[
s=c+d,\qquad r=cd.
\tag{3}
\]

Its exact pair score is
\[
\boxed{
T(c,d)
=
s^3-3rs+\kappa s.
}
\tag{4}
\]

Passing from ordered pairs to pair states \((s,r)\) loses only the factor
two from swapping \(c,d\).

Let
\[
\mathcal P_A
=
\{(s,r):s=c+d,\ r=cd,\ c,d\in A\}.
\tag{5}
\]
Then
\[
|\mathcal P_A|\le n^2.
\]

## 2. Curves indexed by the initial outer pair state

Fix
\[
J=J_0\ne0
\]
and one divisor choice
\[
\delta\mid3J_0,
\qquad
\delta\ne0.
\]

Let the initial outer pair state be
\[
(S,C),
\qquad
S=s(U_0),
\qquad
C=T(U_0).
\]

Checkpoint 18 shows that an initial inner pair state \((s,r)\) is compatible
with the exact \(J\)-identity only if
\[
F_{S,C}(s,r)=0,
\tag{6}
\]
where
\[
\begin{aligned}
F_{S,C}(s,r)
={}&
\delta\Big[
(2h-\delta)
\big(h^2+(h-\delta)^2+4\kappa\big)\\
&\hspace{22mm}
-4\big(C-(s^3-3rs+\kappa s)\big)
\Big]
-3J_0,
\\
&\hspace{35mm}
h=S-s.
\end{aligned}
\tag{7}
\]

This is a real algebraic curve of degree at most three.

A useful expanded form is
\[
\boxed{
F_{S,C}(s,r)
=
-12\delta\,s r
+
Q_{S,C}(s),
}
\tag{8}
\]
where \(Q_{S,C}\) is a cubic polynomial in \(s\).

In particular the dependence on the pair product \(r\) is exactly linear.

Let
\[
\Gamma_\delta
=
\{\gamma_{S,C}:F_{S,C}=0\}
\tag{9}
\]
over the distinct physical initial outer pair states that occur.

Because exact pair state \((S,C)\) has only \(O_P(1)\) physical ordered
lifts,
\[
|\Gamma_\delta|\le O_P(n^2).
\tag{10}
\]

The requirement that the outer target score be \(C+\tau_0\) only deletes
curves; it does not enlarge this family.

## 3. Any two distinct curves meet in only \(O(1)\) physical pair states

Take
\[
\gamma_{S,C},
\qquad
\gamma_{\widetilde S,\widetilde C}.
\]

Subtract their equations.  The \(r\)-term cancels.

If
\[
S\ne\widetilde S,
\]
the difference is a nonzero quadratic polynomial in \(s\).  Its quadratic
coefficient is
\[
\boxed{
12\delta(S-\widetilde S).
}
\tag{11}
\]

Hence there are at most two possible values of \(s\).

For every nonexceptional
\[
s\ne0,
\]
equation (8) then fixes \(r\) uniquely.  Therefore the two curves have at
most two common nonexceptional pair states.

If
\[
S=\widetilde S
\quad\text{but}\quad
C\ne\widetilde C,
\]
their difference is the nonzero constant
\[
-4\delta(C-\widetilde C),
\]
so they have no common point.

Thus distinct curves satisfy
\[
\boxed{
|\gamma\cap\widetilde\gamma\cap\mathcal P_A^{\rm gen}|
\le2.
}
\tag{12}
\]

## 4. Exceptional pair-sum

In the depressed coordinate (8), the coefficient of \(r\) vanishes at
\[
s=0.
\]

Under the fixed affine change from the original cubic this is exactly one
fixed physical pair-sum, the usual cubic-inflection exceptional sum.

For positive integer physical roots, one fixed \(O_P(1)\) sum has only
\(O_P(1)\) possible physical pairs.  Remove these finitely many pair states
and call the remainder
\[
\mathcal P_A^{\rm gen}.
\]

All incidences involving the removed exceptional set contribute only
\[
O_P(|\Gamma_\delta|)
=
O_P(n^2),
\]
below the final \(n^{8/3}\) bound.

This also removes the only possible common vertical component relevant to
the physical point set.

## 5. Any two chosen points lie on only \(O(1)\) curves

Take two distinct generic pair-state points
\[
p_1=(s_1,r_1),
\qquad
p_2=(s_2,r_2).
\]

### Same sum

If
\[
s_1=s_2\ne0,
\]
then \(r_1\ne r_2\).  Since every curve equation is linear in \(r\) with
the same nonzero coefficient
\[
-12\delta s_1,
\]
no curve can contain both points.

### Different sums

Suppose
\[
s_1\ne s_2.
\]

Impose
\[
F_{S,C}(s_1,r_1)=0,
\qquad
F_{S,C}(s_2,r_2)=0.
\]

Subtracting the two equations eliminates \(C\).  The result is a quadratic
equation in the outer sum \(S\), with leading coefficient
\[
\boxed{
-12\delta(s_1-s_2)\ne0.
}
\tag{13}
\]

Hence there are at most two possible values of \(S\).

For each such \(S\), either point equation is linear in \(C\) with
coefficient
\[
-4\delta\ne0,
\]
so \(C\) is uniquely determined.

Therefore
\[
\boxed{
\#\{\gamma\in\Gamma_\delta:p_1,p_2\in\gamma\}
\le2.
}
\tag{14}
\]

Thus
\[
(\mathcal P_A^{\rm gen},\Gamma_\delta)
\]
is a two-degrees-of-freedom system with absolute multiplicity at most two.

## 6. Pach--Sharir incidence bound

We have
\[
|\mathcal P_A^{\rm gen}|\le n^2,
\qquad
|\Gamma_\delta|\le O_P(n^2),
\]
all curves have degree at most three, and the multiplicity in both
two-degrees-of-freedom conditions is \(O_P(1)\).

Therefore (2) gives
\[
\boxed{
I(\mathcal P_A^{\rm gen},\Gamma_\delta)
\ll_P
n^{8/3}.
}
\tag{15}
\]

Restoring the exceptional \(O_P(1)\) pair states does not change this scale.

## 7. Restore the physical target pairs and the exact score shift

One incidence
\[
((s,r),\gamma_{S,C})
\]
fixes:

- the initial inner pair state \(V_0\);
- the initial outer pair state \(U_0\).

The outer target pair must have score
\[
C+\tau_0.
\]
The uniform positive binary cubic two-sum theorem gives only
\[
M^{o(1)}
\]
physical choices for \(U_1\).

Once \(U_1\) is fixed, write
\[
b=s(U_1)-S.
\]

The chosen divisor \(\delta\) fixes the target inner sum by
\[
s(V_1)=s(V_0)+b+\delta,
\tag{16}
\]
while the exact shift fixes the target inner score:
\[
T(V_1)=T(V_0)+\tau_0.
\tag{17}
\]

One exact pair state has only \(O_P(1)\) physical ordered lifts.

Thus for one fixed \(\delta\),
\[
\mathcal E_\delta(J_0,\tau_0)
\ll
M^{o(1)}n^{8/3}.
\tag{18}
\]

Finally,
\[
\delta\mid3J_0
\]
has only \(M^{o(1)}\) signed divisor choices, so
\[
\boxed{
\mathcal E(J_0,\tau_0)
\ll
M^{o(1)}n^{8/3}.
}
\tag{19}
\]

This proves (1).

## 8. Improved raw joint-support inverse

If a raw projected-fibre family has
\[
E\ge n^{5+\eta},
\]
after deleting the already-paid \(J=0\) sector, every fixed joint cell now
contains at most
\[
n^{8/3+o(1)}
\]
pairs.

Hence
\[
\boxed{
|\operatorname{supp}(J,\tau)|
\ge
n^{7/3+\eta-o(1)}.
}
\tag{20}
\]

Checkpoint 18 only forced the exponent \(2+\eta\).  Incidence geometry gains
an additional \(n^{1/3-o(1)}\).

## 9. Weighted consequence

The transfer to genuine first-prime dyadic rows is still positive and
normalization-safe.

Every physical pair lies on one common nonzero exact level, so it belongs to
only \(O_P(1)\) primes in the fixed-ratio band.  On
\[
N_g\asymp G,
\qquad
N_h\asymp H,
\]
the true weight contributes at most \(1/(GH)\).

Therefore
\[
\sum_p
\mathcal F_{p;G,H}(J_0,\tau_0)
\ll
\frac{n^{8/3+o(1)}}{GH}.
\tag{21}
\]

With
\[
N_{\rm pr}=n^{2-o(1)}
\]
and the original outer \(n^{-4}\) covariance normalization,
\[
\boxed{
\|\overline V_{G,H}\|_{2,(J_0,\tau_0)}^2
\ll
\frac{n^{-16/3+o(1)}}{GH}.
}
\tag{22}
\]

Consequently any exact joint menu of size
\[
\boxed{
\le n^{7/3}GH\,n^{-o(1)}
}
\tag{23}
\]
is already at the target \(n^{-3+o(1)}\).

A supercritical block must therefore realize at least
\[
\boxed{
n^{7/3+\eta-o(1)}GH
}
\tag{24}
\]
joint exact \((J,\tau)\)-cells.

## 10. Important limitation: this does not solve all-\(t\) aggregation

Equation (22) is a fixed joint-frequency estimate after summing the legitimate
first-prime support of the underlying physical pairs.

It does **not** make the exact level \(t\) into a free Hilbert coordinate.
The exact-\(t\) endpoint-replication obstruction from C01 remains.

Likewise, the lower bound (24) cannot be compared only with a capacity bound
inside one fixed \((p,t)\) cell unless a separate argument first localizes
the global covariance to such a cell without losing the forbidden factor.

Thus checkpoint 20 is a genuine \(n^{1/3}\) improvement of every fixed
joint-frequency slice, but the live successor remains an all-\(t\) /
cross-row aggregation theorem.

The row-carry Fourier reduction in checkpoint 17 is the natural global
coordinate system in which to try to exploit (22).

No scalar-eighth closure is claimed.
