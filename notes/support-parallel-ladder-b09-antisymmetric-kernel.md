# Parallel necklace ladders: an antisymmetric renormalization of the literal B09 phase

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED exact phase reciprocity and gauge-free ladder holonomy normal form. The principal-population count remains OPEN.

The literal B09 one-character phase
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d)
\]
looks orientation-dependent.  In fact all orientation dependence is a
diagonal score gauge.

If
\[
d(c)=P(x)-P(y)
\]
is the exact nonzero cubic score of the source chord \(c=(x,y)\), define
\[
\boxed{\varphi(c,d):=d(c)\theta(c,d).}
\]

Then
\[
\boxed{\varphi(d,c)=-\varphi(c,d)}
\]
on every clean B09 chart.

Consequently the checkerboard ladder holonomy becomes the cross ratio of one
**antisymmetric physical kernel**:
\[
\boxed{
\mathcal H_{\rm B09}
=
\frac{\varphi(a,b)\varphi(a',b')}
{\varphi(a,a')\varphi(b,b')}.
}
\]
No score ratio or orientation gauge remains.

This converts the live principal-holonomy problem into a genuine
rank-one/minor condition for an antisymmetric kernel.

## 1. First phase under reversal

For
\[
c=(x,y),\qquad d=(z,w),
\]
put
\[
j=x-y,\qquad q=Q(x,y),
\]
\[
k=z-w,\qquad r=Q(z,w),
\]
where
\[
Q(u,v)=u^2+uv+v^2+\kappa
\]
and
\[
P_\kappa(u)-P_\kappa(v)=(u-v)Q(u,v).
\]

The first B09 phase is
\[
\lambda(c,d)
=
\frac{jr-kq}{jq}.
\tag{1}
\]

After swapping the two chord states,
\[
\lambda(d,c)
=
\frac{kjq?}{}
\]
more explicitly
\[
\lambda(d,c)
=
\frac{kq-jr}{kr}
=
-\frac{jq}{kr}\lambda(c,d).
\]
Since
\[
d(c)=jq,\qquad d(d)=kr,
\]
we have
\[
\boxed{
\lambda(d,c)
=
-\frac{d(c)}{d(d)}\lambda(c,d).
}
\tag{2}
\]

## 2. The switched phase is exactly symmetric

The literal switched phase is
\[
\mu(c,d)
=
\frac{
(z-x)Q(w,y)-(w-y)Q(z,x)
}{
(z-x)Q(z,x)
}.
\tag{3}
\]

Swap \(c\) and \(d\).  Since \(Q\) is symmetric,
\[
\begin{aligned}
&(x-z)Q(y,w)-(y-w)Q(x,z)\\
&\qquad
=
-\big((z-x)Q(w,y)-(w-y)Q(z,x)\big),
\end{aligned}
\]
while
\[
(x-z)Q(x,z)=-(z-x)Q(z,x).
\]
The two minus signs cancel, giving
\[
\boxed{\mu(d,c)=\mu(c,d).}
\tag{4}
\]

## 3. Exact reciprocity of the quotient phase

Combining (2) and (4),
\[
\boxed{
\theta(d,c)
=
-\frac{d(c)}{d(d)}\theta(c,d).
}
\tag{5}
\]

Therefore
\[
\varphi(c,d):=d(c)\theta(c,d)
\]
satisfies
\[
\varphi(d,c)
=
d(d)\theta(d,c)
=
-d(c)\theta(c,d),
\]
hence
\[
\boxed{
\varphi(d,c)=-\varphi(c,d).
}
\tag{6}
\]

There is also an explicit determinant numerator:
\[
\boxed{
\varphi(c,d)
=
\frac{
j\,Q(z,w)-k\,Q(x,y)
}{
\mu(c,d)
}.
}
\tag{7}
\]
The numerator is the ordinary \(2\times2\) determinant of the chord vectors
\[
(j,Q(x,y)),\qquad(k,Q(z,w)),
\]
while the denominator is symmetric by (4).

## 4. Gauge-free ladder holonomy

For a checkerboard ladder cell use
\[
a,\ b,\ a',\ b'
\]
as in the main parallel-ladder note:
\[
d(b)-d(a)=d(b')-d(a')=D,
\]
\[
d(a')-d(a)=d(b')-d(b)=\Delta.
\]

The literal holonomy is
\[
\mathcal H_{\rm B09}
=
\frac{
\theta(a,b)\theta(b',a')
}{
\theta(a,a')\theta(b',b)
}.
\tag{8}
\]

Substitute
\[
\theta(c,d)=\varphi(c,d)/d(c).
\]
The source-score gauges \(d(a)\) and \(d(b')\) cancel:
\[
\mathcal H_{\rm B09}
=
\frac{
\varphi(a,b)\varphi(b',a')
}{
\varphi(a,a')\varphi(b',b)
}.
\]
Using antisymmetry twice,
\[
\varphi(b',a')=-\varphi(a',b'),
\qquad
\varphi(b',b)=-\varphi(b,b'),
\]
so
\[
\boxed{
\mathcal H_{\rm B09}
=
\frac{
\varphi(a,b)\varphi(a',b')
}{
\varphi(a,a')\varphi(b,b')
}.
}
\tag{9}
\]

Thus the principal condition is the exact minor equation
\[
\boxed{
\varphi(a,b)\varphi(a',b')
-
\varphi(a,a')\varphi(b,b')
=0.
}
\tag{10}
\]

All four factors are genuine physical chord-pair quantities.

## 5. Relation to the holes counterexample

The previous exact fixture proves that (10) can hold on a clean prime even
when both constituent startups have their two full-support holes and all
integer roots are private.

So (10) is not pointwise excluded.

The gain from (9)--(10) is different: the principal population can now be
studied as the zero set of one antisymmetric-kernel minor, rather than as a
four-direction quotient identity with extra score gauges.

## 6. Pluecker comparison and the genuinely nonlinear remainder

The numerator of (7),
\[
N(c,d)=j_cq_d-j_dq_c,
\]
is a decomposable determinant.  Therefore its six pairings on four chord
states satisfy the ordinary Pluecker relation.

The full kernel
\[
\varphi=N/\mu
\]
is not decomposable because the symmetric switched factor \(\mu(c,d)\) is
pair-dependent.  This is exactly the nonlinear B09 content left after all
linear raw-moment curls have telescoped.

Hence a valid principal-population inverse can be phrased as:

> if the antisymmetric minor (10) vanishes on too many fixed-\((D,\Delta)\)
> ladder cells, then the pair-dependent symmetric factors \(\mu\) must
> organize into a bounded-degree low-rank carrier; otherwise the minor
> equation should cut the physical transition population by the missing
> factor \(n\).

This formulation keeps the literal B09 phase and does not replace it by the
false decomposable determinant model.

## 7. Next exact target

For one fixed clean first transition \(a\to b\) at nonzero level \(D\), prove
that the number of root-private second transitions
\[
a'\to b',\qquad d(b')-d(a')=D,
\]
satisfying (10) is
\[
O(M^{o(1)}n),
\]
unless the first transition lies on an already-paid bounded-degree
exceptional carrier.

The unrestricted transition population at fixed \(D\) is \(O(M^{o(1)}n^2)\),
so this is precisely the missing one-power theorem.

No such \(O(n)\) theorem is claimed here; (9)--(10) is the new exact normal
form in which to attack it.
