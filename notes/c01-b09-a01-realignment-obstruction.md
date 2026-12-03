# C01 checkpoint 01 — class-sum realignment obstruction and weighted four-cycle successor

**Status: PROVED abstract obstruction, corrected after C03 checkpoint 02.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This checkpoint should be read together with C03's
\`checkpoints/c03-alternate-prime-projector-bessel-compatibility.md\`.

## 0. Correction after C03

C03 proved an important exact compatibility which sharpens the statement of
the obstruction here.

For the B09/A02 tensor split
\[
O=(x,v,u',y'),\qquad I=(y,u,v',x'),
\]
the alternate A01 pairs
\[
\widehat U_0=(x,y'),\quad \widehat U_1=(u',v)
\]
use only roots in \(O\), while
\[
\widehat V_0=(y,x'),\quad \widehat V_1=(v',u)
\]
use only roots in \(I\).  Consequently
\[
1_{p\mid T(\widehat U_0)-T(\widehat V_0)}
=
\frac1p\sum_{\xi\in\mathbf F_p}
e_p(\xi T(\widehat U_0))
\overline{e_p(\xi T(\widehat V_0))}
\]
is a rank-one Fourier average across the existing B09 outer/inner split,
with total coefficient \(\ell^1\)-mass one.  The same is true for the
second alternate edge.

Therefore:

> **the divisibility projector itself is not the C01 obstruction.**

It can be inserted before the B09 partial-unitary/Bessel decomposition at
zero exponent cost.  No commutator estimate is needed merely to preserve
the genuine prime divisibility condition.

The obstruction isolated below applies instead to the **many-to-one
prime-class sum / endpoint coalescence** after that projector is inserted,
and to the all-\(C\) aggregation of those class sums.  This is exactly the
remaining operation identified by C03.

## 1. Lifted atom space versus the class-sum pushforward

Let \(\mathcal R\) be one refined generic endpoint-disjoint atom family
after the deterministic B09 slice labels and bounded-fibre colors have
been inserted.

On \(\ell^2(\mathcal R)\), all B09 phase multipliers and the indicator
\(1_{p\mid t(r)}\) are diagonal or partial-permutation data.  C03 shows
that the divisibility indicator factors harmlessly across the B09
outer/inner split.

The non-isometric operation is the A01 class sum.  Schematically it sends
atom coefficients to
\[
b\longmapsto
\left(
\sum_{V:\;p\mid T(U)-T(V)\ne0} b_{U,V}
\right)_{U,p}.
\tag{1}
\]
Many physical atoms are coalesced into one \((U,p)\) coordinate.  The
operator norm of this pushforward depends on prime-class multiplicities;
it is not controlled merely by the fact that the B09 phase-line kernel is
unitary.

## 2. Sharp abstract warning: a unitary tensor can become a coherent block after coalescence/realignment

Let \(d\ge2\) and define
\[
T_{ab,cd}=1_{\{a=c\}}1_{\{b=d\}},
\qquad a,b,c,d\in[d].
\]
In the matricization \((a,b)\mid(c,d)\), \(T=I_{d^2}\), hence
\[
\|T\|_{\rm op}=1.
\]

Realign the same four-index tensor by
\[
R_{(a,c),(b,d)}:=T_{ab,cd}.
\]
The only nonzero rows have \(a=c\), the only nonzero columns have \(b=d\),
and the surviving \(d\times d\) block is the all-ones matrix \(J_d\).
Thus
\[
\boxed{\|R\|_{\rm op}=d.}
\tag{2}
\]

This is **not** a counterexample to C03's Fourier factorization of the
actual divisibility projector.  It is a counterexample to the stronger
and false functional-analytic shortcut:

> a contraction before a many-to-one endpoint regrouping must remain a
> contraction after that regrouping.

The A01 class sum is precisely such a regrouping and therefore needs its
own multiplicity/orthogonality input.

## 3. The physical class-sum matrix

After inserting the prime divisibility projector, define the
alternate-pairing class-sum matrix
\[
\mathcal K(X,Y)
=
\sum_{\substack{r\in\mathcal R\\A(r)=X,\ B(r)=Y}}
\omega_r,
\tag{3}
\]
where
\[
X=(\widehat U_0,\widehat U_1),\qquad
Y=(\widehat V_0,\widehat V_1).
\]
The coefficient \(\omega_r\) retains

* the B09 phase multiplier;
* the exact lift and A02 code;
* the original row normalization \(1/(N_gN_h)\), split symmetrically if
  desired;
* the genuine first-prime divisibility already inserted by C03.

B09 checkpoint 12 pays the deterministic phase/code slicing.  What remains
is to control the coalescence in (3), first at fixed outer score sum \(C\)
and then after all \(C\) are combined.

## 4. Schatten-4 identity: a sufficient successor is weighted four-cycle control

For every finite matrix \(\mathcal K\),
\[
\|\mathcal K\|_{\rm op}^4
\le
\|\mathcal K\|_{S_4}^4
=
\sum_{X,X'}
\left|
\sum_Y \mathcal K(X,Y)\overline{\mathcal K(X',Y)}
\right|^2.
\tag{4}
\]
Equivalently,
\[
\|\mathcal K\|_{S_4}^4
=
\sum_{X,X'}\sum_{Y,Y'}
\mathcal K(X,Y)\overline{\mathcal K(X',Y)}
\overline{\mathcal K(X,Y')}\mathcal K(X',Y').
\tag{5}
\]

For \(0/1\) support this is the ordered \(C_4\) count of the
class-sum incidence graph.  With B09 phases and the square-root row weights
it is the corresponding signed/weighted four-cycle energy.

Thus a valid sufficient route is to show that the endpoint-disjoint
off-diagonal part of (4) is at target scale.  This is exactly the
interface exposed independently by C04's weighted B03-refined codegree
dichotomy.

## 5. Paid and live pieces

For
\[
\mathfrak c(X,X')
=
\sum_Y\mathcal K(X,Y)\overline{\mathcal K(X',Y)},
\]
split:

1. \(X=X'\): diagonal endpoint energy;
2. \(X\ne X'\) with a shared physical root: already paid by A05's
   shared-root covariance theorem;
3. \(X\ne X'\), endpoint-disjoint: the live residual.

C04 proves abstractly that after refining by B03's full lift label, any
fixed-power excess in the codegree square of the last sector must create
genuine two-state \(C_4\) mass while preserving the exact
\(1/(N_gN_h)\) row normalization.

## 6. Impact

**PROVED.** The prime divisibility projector is Bessel-compatible (C03);
phase-slice multiplicity is not the gap (B09 checkpoint 12).

**OBSTRUCTION.** The remaining many-to-one class-sum pushforward can have
large coherent blocks; contraction of the pre-pushforward B09 operator
alone does not provide the A01 \(n\)-saving.

**SUCCESSOR.** Quantify the class-sum blocks at fixed \((C,p)\), then
control their all-\(C\) weighted \(C_4\)/codegree energy using B09 phases,
A02 exact code values, B03 lift labels, endpoint-disjointness, and A05's
already-paid shared-root sector.
