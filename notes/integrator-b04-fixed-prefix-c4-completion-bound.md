# Integrator — a uniform fixed-prefix completion bound for exact cubic \(C_4\) identity components

**Status: PROVED on the finite, nonzero, simple-branch tangent chart.** This generalizes B04 checkpoint 09 from one fully specified cycle to a uniform bound over every possible fourth record once the first three native records and the closing graph endpoints are fixed. It is a local completion theorem, not yet a count of all exceptional cycles in an A05 cell.

## 1. Exact edge correspondence and its three leading branches

Depress and normalize the fixed cubic:
\[
P(X)=aX^3+bX^2+cX+d
\quad\rightsquigarrow\quad
f(u)=u^3+\kappa u+\text{constant},
\qquad
u=X+\frac{b}{3a},
\]
where
\[
\kappa=\frac{3ac-b^2}{3a^2}.
\]
The translation does not change any root difference. For a native record \(e=(D,C,A,B)\), put
\[
r=C-D\ne0,\qquad
\alpha=\frac{A-B}{r},\qquad
L=\frac{B-D}{r},
\]
\[
A_1=(L+\alpha)^2-L^2-1,\qquad
A_2=(L+\alpha)^3-L^3-1.
\]
The exact level equation is
\[
r^3A_2+3D' r^2A_1+(3D'^2+\kappa)r(\alpha-1)=t/a, \tag{1}
\]
where \(D'=D+b/(3a)\).

B04's exact \((3,3)\) correspondence, in \(W=3aD'\) and \(\Delta=3ar\), is
\[
A_2\Delta^3+3A_1W\Delta^2
+3(\alpha-1)(W^2+D_c)\Delta=27a^2t,
\qquad D_c=3ac-b^2. \tag{2}
\]
At infinity, writing \(W'=\mu W+o(W)\), its leading equation is
\[
(\mu-1)Q(\mu)=0,\qquad
Q(\mu)=A_2(\mu-1)^2+3A_1(\mu-1)+3(\alpha-1). \tag{3}
\]
Thus every genuine edge has at most three finite leading multipliers: the extra branch \(\mu=1\) and at most two roots of \(Q\). The polynomial \(Q\) is not identically zero on a four-distinct record: \(Q\equiv0\) would force \((\alpha,L)=(1,0)\), hence \(A=C\).

Only finite nonzero multipliers can occur on an identity branch of an inverse/native/inverse/native cycle. A zero or infinite multiplier makes the total derivative zero or infinite, not one.

## 2. Exact first correction, including the branch \(\mu=1\)

On a simple branch, expand the exact correspondence as
\[
W'=\mu W+\frac{\nu}{W}+\frac{\xi}{W^2}+O(W^{-3}).
\]
Let \(F_0(s)=A_2s^3+3A_1s^2+3(\alpha-1)s=sQ(1+s)\). Substituting
\[
\Delta=(\mu-1)W+\nu W^{-1}+\xi W^{-2}+\cdots
\]
into (2), the \(W\)- and constant coefficients give
\[
\nu=-\frac{3(\alpha-1)D_c}{Q'(\mu)},\qquad
\xi=\frac{27a^2t}{(\mu-1)Q'(\mu)}
\quad(\mu\ne1), \tag{4}
\]
and for the extra branch
\[
\boxed{\nu=0,\qquad \xi=\frac{9a^2t}{\alpha-1}\quad(\mu=1).} \tag{5}
\]
The \(\mu=1\) branch is therefore not lost: it carries a nonzero \(W^{-2}\) term whenever \(t\ne0\) and \(\alpha\ne1\).

The inverse correspondence has coefficients
\[
(\mu,\nu,\xi)\longmapsto
(\mu^{-1},-\nu,-\mu\xi). \tag{6}
\]
For a running composition
\[
W_j=M W+H W^{-1}+J W^{-2}+O(W^{-3}),
\]
appending a branch \((\mu,\nu,\xi)\) updates
\[
M\mapsto\mu M,\qquad
H\mapsto\mu H+\nu/M,\qquad
J\mapsto\mu J+\xi/M^2. \tag{7}
\]

## 3. Fix the first three records and count identity-capable fourth records

Fix the first three native records of a graph \(C_4\), and hence fix both graph endpoints \(D,C\) of the closing fourth edge. Its only free physical roots are \(A,B\), subject to the exact same native level \(t\).

The closing-root curve is geometrically irreducible. Indeed, in depressed coordinates put
\[
s=A'-B',\qquad q=A'+B',\qquad
\Delta_0=f(C')-f(D')+t/a.
\]
The exact level is
\[
3s q^2+s^3+4\kappa s-4\Delta_0=0. \tag{8}
\]
On the retained positive one-sign tail, \(P\) is injective and \(A\ne B\), so \(\Delta_0\ne0\). Viewed as a quadratic in \(q\) over \(\overline{\mathbb Q}(s)\), the right-hand side for \(q^2\) has a simple pole at \(s=0\); it is not a square. Gauss' lemma therefore makes (8) irreducible over \(\overline{\mathbb Q}\).

The four polynomials
\[
A_2,\quad A_1,\quad \alpha-1,\quad 1
\]
are linearly independent: the \(L^2\), \(L\), \(\alpha\), and constant coefficients successively force all four coefficients to vanish.

Now choose the first-three leading multipliers
\[
\mu_i\in\{1\}\cup\{\text{finite nonzero roots of }Q_i\},
\qquad i=1,2,3.
\]
There are at most \(3^3=27\) choices. An identity component requires total multiplier
\[
M=\mu_1^{-1}\mu_2\mu_3^{-1}\mu_4=1,
\qquad
\mu_4=\frac{\mu_1\mu_3}{\mu_2}. \tag{9}
\]

### Case A: \(\mu_4\ne1\)

Then \(\mu_4\) must be a root of the fourth edge's \(Q_4\), so its closing record satisfies
\[
Q_4(\mu_4)=
(\mu_4-1)^2A_{2,4}
+3(\mu_4-1)A_{1,4}
+3(\alpha_4-1)=0. \tag{10}
\]
This is a polynomial of total degree at most three in \((\alpha_4,L_4)\). It has no common component with the irreducible cubic (1): if it did, it would be a scalar multiple of (1), but in the independent basis \((A_2,A_1,\alpha-1,1)\) its constant coefficient is zero whereas (1) has nonzero constant coefficient \(-t/a\). Bézout gives at most
\[
3\cdot3=9
\]
closing records for this fixed branch triple. Across all 27 triples, this case contributes at most \(243\).

### Case B: \(\mu_4=1\)

Now (9) forces \(\mu_2=\mu_1\mu_3\), so there are at most \(3^2=9\) possible first-three branch triples.

For such a triple, (7) gives the \(W^{-2}\) coefficient of the full return germ:
\[
\boxed{
J=-\mu_1^2\xi_1
+\frac{\mu_1^2}{\mu_3}\xi_2
-\frac{1}{\mu_3}\xi_3
+\xi_4.
} \tag{11}
\]
The first three terms are fixed. By (5),
\[
\xi_4=\frac{9a^2t}{\alpha_4-1}.
\]
If the return germ is the identity, necessarily \(J=0\). This either has no solution or fixes \(\alpha_4\) to one value. The line \(\alpha_4=\text{constant}\) meets the irreducible cubic (1) in at most three points. If \(\alpha_4=1\), the branch is ramified and the line \(\alpha_4=1\) itself is paid by the same three-point intersection bound.

Thus Case B contributes at most \(9\cdot3=27\) closing records.

Combining both cases:
\[
\boxed{
\#\{\text{fourth records giving an identity-capable simple-chart }C_4\}
\le 243+27=270.
} \tag{12}
\]
This is uniform in the first three records, the common nonzero level \(t\), and the fixed closing graph endpoints. It is an exact characteristic-zero statement; no modular congruence is substituted for an integer equality.

## 4. What this does and does not close

The bound upgrades B04 checkpoint 09's single exact witness to a uniform fixed-prefix completion theorem. It shows that the identity-component obstruction is confined to a bounded menu of closing records, even though the exact cubic correspondence has three leading branches per edge.

It does **not** yet show that identity-capable \(C_4\)'s are negligible in a growing A05 cycle packing: the number and distribution of three-edge prefixes still need control. It also does not cover the separate projective-infinite or ramified first-three-edge charts; those remain under B04's existing chart/degeneracy bookkeeping.

The next bridge is to combine (12) with A05's exact two-increment path support and B03's four-coordinate avoidance so that the identity-capable closing menu is pulled back to a bounded-degree relation on the same physical path code. Do not claim that the per-prefix constant alone counts all cycles.
