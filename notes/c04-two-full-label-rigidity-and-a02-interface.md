# C04 checkpoint 02 — two full-lift labels determine the chord shape

**Status.** PROVED exact global rigidity theorem. This strengthens checkpoint 01 on the refined-label side. It gives a literal common-neighbour bound for two distinct projective B03 full labels. It still does not identify the full endpoint-disjoint scalar residual with this label graph.

Work at one fixed first prime \(p\). For a physical four-root record
\[
(x,y,z,w)
\]
write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
where
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

For a primitive integer direction \((k,m)\), a full B03 lift label is
\[
\lambda=(k,m,U,V),
\]
with
\[
kj-mj'=pU,\qquad
kq'-mq=pV.
\tag{1}
\]

We identify the simultaneous sign reversal
\[
(k,m,U,V)\sim(-k,-m,-U,-V),
\]
since it is the same projective direction and the same two exact equations.

## 1. Two distinct projective labels recover all four chord invariants

Suppose one physical record realizes two labels
\[
\lambda=(k,m,U,V),
\qquad
\lambda'=(r,s,U',V')
\]
whose primitive directions are not parallel over \(\mathbb Z\). Put
\[
D=ks-rm\ne0.
\tag{2}
\]

The two first-lift equations are
\[
kj-mj'=pU,
\qquad
rj-sj'=pU'.
\]
Solving the \(2\times2\) system gives
\[
\boxed{
j=\frac{p(sU-mU')}{D},
\qquad
j'=\frac{p(rU-kU')}{D}.
}
\tag{3}
\]

Likewise
\[
kq'-mq=pV,
\qquad
rq'-sq=pV'
\]
give
\[
\boxed{
q=\frac{p(rV-kV')}{D},
\qquad
q'=\frac{p(sV-mV')}{D}.
}
\tag{4}
\]

Thus the pair of projective full labels determines the exact integer quadruple
\[
(j,j',q,q')
\tag{5}
\]
whenever a physical realization exists. Nonintegral right sides simply mean the fibre is empty.

## 2. A fixed gap and divided difference have at most two cubic chords

Let
\[
S=x+y.
\]
For a cubic,
\[
q=P[x,y]
=
a(x^2+xy+y^2)+b(x+y)+c
=
\frac a4(3S^2+j^2)+bS+c.
\tag{6}
\]
Therefore fixed \((j,q)\) force
\[
3aS^2+4bS+(aj^2+4c-4q)=0.
\tag{7}
\]
This genuine quadratic has at most two values of \(S\), and each \(S\) fixes
\[
x=(S+j)/2,\qquad y=(S-j)/2.
\]
Hence there are at most two ordered first chords with fixed \((j,q)\).

The same argument gives at most two ordered second chords with fixed
\((j',q')\).

Combining with (3)--(4):

\[
\boxed{
\#\{\text{physical records realizing both }\lambda,\lambda'\}
\le4
}
\tag{8}
\]
for two nonparallel primitive directions.

## 3. Parallel directions add no new fibre

If two primitive integer directions are parallel, then they differ only by sign. After the projective sign normalization they are the same \((k,m)\).

For a fixed record and fixed normalized direction, equations (1) determine \(U,V\) uniquely. Therefore two **distinct** normalized full labels with the same direction have no common physical record.

Consequently:

> **Two-label common-neighbour theorem.** In the bipartite graph between normalized B03 full labels and physical records at one fixed \(p\), every pair of distinct label vertices has at most four common physical neighbours.

Equivalently this graph is
\[
\boxed{K_{2,5}\text{-free on the label side}.}
\tag{9}
\]

Unlike the single-label global divisor theorem, this statement needs no fixed anchor, no fixed exact carry \(t\), and no divisor estimate. It is pure two-by-two linear algebra followed by the cubic divided-difference quadratic.

## 4. Incidence consequences

Let \(\mathcal L\) be any finite normalized full-label set and \(\mathcal R\) any physical record set. Let
\[
d(r)=\#\{\lambda\in\mathcal L:\lambda\sim r\}
\]
and let \(E\) be the number of label-record incidences.

By (8),
\[
\sum_{r\in\mathcal R}\binom{d(r)}2
=
\sum_{\lambda<\lambda'}
\#(N(\lambda)\cap N(\lambda'))
\le
4\binom{|\mathcal L|}{2}.
\tag{10}
\]
Hence
\[
\sum_r d(r)^2
\le E+4|\mathcal L|^2.
\tag{11}
\]
Cauchy gives the standard \(K_{2,5}\)-type incidence estimate
\[
\frac{E^2}{|\mathcal R|}
\le E+4|\mathcal L|^2.
\tag{12}
\]
In particular
\[
\boxed{
E\ll |\mathcal R|+|\mathcal L|\sqrt{|\mathcal R|}.
}
\tag{13}
\]

This does **not** by itself close C04 because the residual still needs a canonical/charged way to attach the relevant B03 directions to projected-fibre transitions. It does show that a physical record cannot simultaneously lie in a large number of a *small* full-label menu without forcing the menu itself to grow.

## 5. Interface with the C04 rectangle mass

Checkpoint 01 reduced a supercritical refined codegree square to rectangle mass \(Q\). The present theorem says that if that refined graph is chosen as the label-record incidence graph, then each unordered pair of distinct full labels supports at most
\[
\binom42=6
\]
unweighted \(C_4\)'s:
\[
\boxed{
Q_{\lambda\lambda'}
\le6.
}
\tag{14}
\]

Thus large \(Q\) cannot come from repeatedly reusing one pair of B03 labels. It must spread over a comparably large family of distinct label pairs.

This is exactly compatible with the latest A02 theorem: for fixed outer data its transition code
\[
(\beta,b,\Delta_\square R,W_\square)
\]
has absolute fibre at most \(8\). A large positive rectangle mass therefore also spreads over many A02 code values. Neither constant-fibre theorem alone gives cancellation across those many values.

## 6. What A02 does and does not add

A02's fixed-outer eight-fibre theorem proves that a fixed
\[
(\beta,b,\Delta_\square R,W_\square)
\]
supports at most eight physical inner transitions on the generic branch. Therefore repeated exact physical transitions are not the source of a supercritical \(Q\).

But a sum over many distinct exact codes can still be large with positive weights. So the next C04 step is **not** another physical fibre count.

The remaining possibilities are now sharply separated:

1. **small label/code menu:** paid by (8), (10), and A02's 8-to-1 theorem;
2. **large menu:** must use B01 phase-or-lift spread or a signed/orthogonal estimate before absolute values;
3. **noncanonical direction proliferation:** must be charged explicitly; one may not manufacture incidences by assigning an arbitrary number of congruent primitive directions to the same physical record.

The third item is the immediate interface risk. Any C01/C05 transfer into the C04 graph must either choose one canonical B03 projective direction per relevant transition or prove a bounded/charged direction-menu estimate.

## 7. Successor

The highest-value C04 successor is now:

> Build a **canonical or charged direction assignment** for the endpoint-disjoint projected-fibre transitions. If a fixed-power part of the residual has bounded direction-menu multiplicity, (13) plus checkpoint 01 reduces it to the natural scale. If the menu is power-large, invoke B01's high-projective-height lift-spread mechanism and keep its exact first lift \(U\) as an orthogonal/signed coordinate.

This is the point where C04 genuinely needs B01. A02 has already done all useful constant-fibre work on the physical transition side.

Regression: experiments/c04_two_full_label_rigidity_checks.py verifies (3)--(8) on exhaustive small cubic records and randomly generated pairs of nonparallel primitive directions.
