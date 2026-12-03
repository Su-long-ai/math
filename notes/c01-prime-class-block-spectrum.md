# C01 checkpoint 03 — exact prime-class block spectrum and all-\(C\) colored pair-score energy

**Status: PROVED exact fixed-\((C,p)\) block theorem + global energy bound.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This checkpoint uses the C03 correction that prime divisibility itself is
Bessel-compatible.  It quantifies the remaining many-to-one class-sum map
before the crossed B09 phases/A02 codes are imposed.

Let
\[
T(x,y)=P(x)+P(y)
\]
and
\[
\nu(m)=\#\{(x,y)\in A^2:T(x,y)=m\}.
\]
On the positive cubic tail, B09 checkpoint 8 gives
\[
\boxed{\|\nu\|_\infty\le D,\qquad D=M^{o(1)}.}
\tag{1}
\]

Fix one genuine first prime \(p\).  On the cleaned first-prime root core,
\(P\) is injective modulo \(p\); harmless role/core constants may be folded
into \(M^{o(1)}\).

## 1. Fixed-\(C\) alternate vertices

For the alternate B09/A01 matching write an outer vertex as
\[
X=(\widehat U_0,\widehat U_1)
\]
and an inner vertex as
\[
Y=(\widehat V_0,\widehat V_1).
\]
On the exact anti-diagonal,
\[
T(\widehat U_0)+T(\widehat U_1)
=
T(\widehat V_0)+T(\widehat V_1)
=:C.
\]

Put
\[
a(X)=T(\widehat U_0),\qquad b(Y)=T(\widehat V_0).
\]
Then the two alternate exact levels are
\[
t=a(X)-b(Y),\qquad -t.
\tag{2}
\]

For \(r\in\mathbf F_p\), define
\[
M_{C,r}
=
\#\{X:\;T(\widehat U_0)+T(\widehat U_1)=C,\ 
a(X)\equiv r\pmod p\}.
\tag{3}
\]
Since the outer and inner vertex sets are copies of the same ordered
pair-pair space, the corresponding inner count is also \(M_{C,r}\).

In exact pair-score variables,
\[
\boxed{
M_{C,r}
=
\sum_{\substack{m\in\mathbf Z\\m\equiv r\;(\mathrm{mod}\ p)}}
\nu(m)\nu(C-m).
}
\tag{4}
\]

## 2. Exact spectrum of the divisibility class-sum support

First include the exact-zero level \(t=0\).  The prime-divisibility support
matrix is
\[
J_{C,p}(X,Y)=1_{\{a(X)\equiv b(Y)\pmod p\}}.
\tag{5}
\]

Ordering rows and columns by their residue \(r\), \(J_{C,p}\) is the direct
sum
\[
\boxed{
J_{C,p}\cong\bigoplus_{r\in\mathbf F_p} J_{M_{C,r}},
}
\tag{6}
\]
where \(J_m\) is the \(m\times m\) all-ones matrix.

Therefore its nonzero singular values are exactly
\[
\boxed{\{M_{C,r}:M_{C,r}>0\},}
\tag{7}
\]
and
\[
\boxed{
\|J_{C,p}\|_{\rm op}=\max_r M_{C,r},\qquad
\|J_{C,p}\|_{\rm HS}^2=\sum_r M_{C,r}^2.
}
\tag{8}
\]

Deleting the exact-zero edges \(a=b\) only removes entries from this
nonnegative support.  In particular its Schur/operator upper bound is still
controlled by the same block sizes.  Further B09/A02 physical restrictions
only thin this support.

This is the exact linear-algebraic form of the C03 statement: preserving
prime divisibility is free, but the **unnormalized class sum** has norm
equal to the size of the largest residue block.

## 3. Every fixed prime-class block is only linear

Let
\[
\mu_p(r)
=
\sum_{m\equiv r\;(\mathrm{mod}\ p)}\nu(m)
=
\#\{(x,y)\in A^2:P(x)+P(y)\equiv r\pmod p\}.
\tag{9}
\]

Because \(P\) is injective modulo \(p\) on the cleaned core, fixing \(x\)
and \(r\) determines at most one \(y\).  Hence
\[
\boxed{\mu_p(r)\le n}
\tag{10}
\]
(up to the already-allowed subpower role/core factor).

Using (1) in (4),
\[
M_{C,r}
\le
D\sum_{m\equiv r}\nu(m)
=
D\mu_p(r).
\]
Thus
\[
\boxed{M_{C,r}\le Dn=n^{1+o(1)}.}
\tag{11}
\]

So the exact singular value of one fixed-\((C,p,r)\) class is at the same
linear threshold as A01's one-anchor prime-color inequality.  This scale is
sharp enough to admit the known A08/B08 linear matching controls; no
sublinear block theorem should be sought.

## 4. Global all-\(C\) colored block energy

For each residue put
\[
\nu_r(m)=\nu(m)1_{\{m\equiv r\pmod p\}}.
\]
Equation (4) is the convolution identity
\[
M_{C,r}=(\nu_r*\nu)(C).
\tag{12}
\]
Young's inequality gives
\[
\sum_C M_{C,r}^2
=
\|\nu_r*\nu\|_2^2
\le
\|\nu_r\|_1^2\|\nu\|_2^2.
\]
Summing in \(r\),
\[
\sum_{C,r}M_{C,r}^2
\le
\|\nu\|_2^2
\sum_r\mu_p(r)^2.
\tag{13}
\]

The exact-score fibre bound gives
\[
\|\nu\|_2^2
\le
D\|\nu\|_1
=
Dn^2.
\tag{14}
\]
Also (10) and \(\sum_r\mu_p(r)=n^2\) imply
\[
\sum_r\mu_p(r)^2
\le
n\sum_r\mu_p(r)
=
n^3.
\tag{15}
\]
Therefore
\[
\boxed{
\sum_{C,r}M_{C,r}^2
\le
Dn^5
=
n^{5+o(1)}.
}
\tag{16}
\]

This is a genuine **all-\(C\)** statement; there is no hidden factor equal
to the number of possible \(C\)'s.

The exponent \(5\) is also diagnostic.  It is the natural raw scalar-eighth
scale, whereas C03 correctly records the raw row-covariance target as
\(n^{3+o(1)}\).  Thus the class-block theorem by itself does not close the
row-normalized covariance: the missing \(n^2\) must come from the original
conditional/row normalization and/or the crossed B09/A02/B03 arithmetic,
not from another count of \(C\)-slices.

## 5. Weighted endpoint-mass version

Let root coefficients satisfy
\[
\sum_x |w_x|^2\le1
\]
and put
\[
q_x=|w_x|^2,\qquad
\kappa_w=\sum_x q_x^2=\sum_x|w_x|^4.
\]
For the usual normalization \(w_x=u_x/\sqrt n\) with \(|u_x|\le1\),
\[
\kappa_w\le n^{-1}.
\tag{17}
\]

Define the weighted exact pair-score mass
\[
\nu_w(m)
=
\sum_{T(x,y)=m}q_xq_y.
\tag{18}
\]
Because each exact score has at most \(D\) physical pair lifts,
\[
\boxed{
\|\nu_w\|_2^2
\le
D\Bigl(\sum_x q_x^2\Bigr)^2
=
D\kappa_w^2.
}
\tag{19}
\]

Likewise, modulo \(p\),
\[
\mu_{p,w}(r)
=
\sum_{T(x,y)\equiv r}q_xq_y.
\]
For fixed \(r\), injectivity of \(P\) makes the relation
\(P(x)+P(y)=r\) a partial permutation of the root set.  Hence Cauchy gives
\[
\boxed{\mu_{p,w}(r)\le\kappa_w.}
\tag{20}
\]
Since \(\sum_r\mu_{p,w}(r)\le1\),
\[
\sum_r\mu_{p,w}(r)^2\le\kappa_w.
\tag{21}
\]

For
\[
M^w_{C,r}
=
\sum_{m\equiv r}\nu_w(m)\nu_w(C-m),
\]
the same Young argument yields
\[
\boxed{
\sum_{C,r}(M^w_{C,r})^2
\le
D\kappa_w^3.
}
\tag{22}
\]
Under the standard \(w=u/\sqrt n\) normalization,
\[
\boxed{
\sum_{C,r}(M^w_{C,r})^2
\le
n^{-3+o(1)}.
}
\tag{23}
\]

This weighted identity is an endpoint-mass statement, not yet a bound for
the B09 class-sum bilinear form: the latter still contains the
record-dependent row factors and crossed phases.  But it shows that the
raw all-\(C\) outer endpoint mass itself is not the source of a power loss
once the rank-one root coefficients are kept.

## 6. Exact successor after combining C03 and C04

The remaining C01 gap is now narrower.

* C03: the prime divisibility projector passes through B09 at zero cost.
* This checkpoint: fixed-\((C,p,r)\) class blocks have exact norm
  \(M_{C,r}\le n^{1+o(1)}\), and their all-\(C\) square mass is
  \(n^{5+o(1)}\) unweighted / \(n^{-3+o(1)}\) at normalized endpoint-mass
  level.
* C04: after B03 full-lift refinement, any fixed-power excess in a
  row-weighted codegree square must lie in genuine two-state \(C_4\) mass.

Therefore the live theorem is no longer an all-\(C\) counting lemma.  It is
the identification and control of the **row-weighted, crossed-phase
\(C_4\) contribution inside these linear residue blocks**.

Equivalently: prove that a supercritical class-sum block forces two
distinct B03 full-lift states on the same two alternate vertices, then
apply A02/B01 to pay or disperse that rectangle.

No scalar-eighth closure is claimed here.
