# B09/A02 boundary-square critical incidence — dense Jacobian critical mass forces a shared one-port modular curve

**Status: PROVED book-local \(L^2\)-to-incidence reduction and dense-component dichotomy. Scalar eighth remains OPEN only on the resulting lower-dimensional modular carriers.**

This checkpoint addresses the **full** fixed-outer Jacobian critical branch,
not only the outer specializations for which the center polynomial is
identically zero.

The input is one dyadic root-private synchronized \(K\)-book with
\[
N_{g(R)}\asymp G.
\]
Its genuine positive common-boundary mass is
\[
\Theta_{\mathcal B}^{\rm wt}
\gg
K^4G^{-8}n^{-o(1)}.
\]

After the fixed finite root/port/boundary role refinement, the universal
denominator-cleared Jacobian numerator is one fixed nonzero bounded-degree
polynomial
\[
\mathcal F(c;\ell;r)
\]
over the genuine first prime \(q\), where

- \(c=(X,j_1,j_2)\) is the actual center triple;
- \(\ell=(A,V)\) is the literal port-1 target chord;
- \(r=(B,W)\) is the literal port-2 target chord.

All three are read from the original physical records.  No auxiliary
variables or frozen denominator are introduced.

The theorem below shows that a polynomial fraction of the true
common-boundary **square** cannot live on
\[
\mathcal F=0
\]
unless a substantially lower-dimensional modular carrier appears on one
physical port.

## 1. From critical boundary square to critical triples

For an ordered outer-record pair \((s,u)\), let
\[
c_{s,u,\beta}
\]
be the number of actual centers in the retained role slice which

1. produce ordered graph boundary \(\beta\);
2. lie on the Jacobian critical locus
   \[
   \mathcal F=0.
   \]

There are only \(O(1)\) possible physical boundaries \(\beta\), and
\[
0\le c_{s,u,\beta}\le K.
\]

On the dyadic book the critical positive square is, up to fixed/subpower
constants,
\[
\mathcal C_{\rm crit}
\asymp
G^{-8}
\sum_{s,u,\beta}
c_{s,u,\beta}^2.
\tag{1}
\]

The complete positive book satisfies
\[
\mathcal C_{\rm pos}
\gg
K^4G^{-8}n^{-o(1)}.
\tag{2}
\]

Assume the critical branch carries a fraction
\[
\mathcal C_{\rm crit}
\ge
\delta\,\mathcal C_{\rm pos}
\tag{3}
\]
with \(0<\delta\le1\).

Since \(c^2\le Kc\),
\[
\sum_{s,u,\beta}c_{s,u,\beta}
\ge
K^{-1}
\sum_{s,u,\beta}c_{s,u,\beta}^2.
\]
After absorbing the fixed role/boundary refinement and the subpower factor,
(1)--(3) give
\[
\boxed{
I_{\rm crit}
:=
\#\{(c,s,u):\mathcal F(c;d_1(s);d_2(u))=0\}
\gg
\delta K^3 n^{-o(1)}.
}
\tag{4}
\]

Thus a dangerous \(L^2\) critical branch forces a dense **raw triple
incidence on the same physical book**.  This step uses the true
boundary-square normalization rather than the global seven-root count.

## 2. Freeze one finite role slice

There are only \(O(1)\) choices of

- center root role;
- port-1 target-chord role in the left outer record;
- port-2 target-chord role in the right outer record;
- ordered graph-boundary role.

One slice retains a fixed positive fraction of (4).

On that slice let

\[
C\subset\mathbf F_q^3,\qquad |C|\le K
\]
be the actual center triples,

\[
L\subset\mathbf F_q^2,\qquad |L|\le K
\]
the actual left target chords, and

\[
R\subset\mathbf F_q^2,\qquad |R|\le K
\]
the actual right target chords.

Root privacy means these are literal physical records/chords; bounded
residue multiplicity only changes \(M^{o(1)}\).

The critical incidence is
\[
I
=
\#\{(c,\ell,r)\in C\times L\times R:
\mathcal F(c;\ell;r)=0\}
\gg
\delta K^3n^{-o(1)}.
\tag{5}
\]

## 3. Specialize in \((c,\ell)\) and factor in the right chord

For
\[
a=(c,\ell)\in C\times L,
\]
define the right polynomial
\[
F_a(r)=\mathcal F(c;\ell;r).
\]

Call \(a\) **right-identically-critical** if
\[
F_a\equiv0
\]
as a polynomial in the two right-chord variables.

All such parameter pairs lie on the bounded-degree modular algebraic set
obtained by setting to zero every right-variable coefficient of
\(\mathcal F\).

For non-identically-critical \(a\), factor the plane curve
\[
F_a(r)=0
\]
over \(\overline{\mathbf F}_q\).

Let \(\Gamma\) range over the distinct irreducible components which occur and
put
\[
t_\Gamma
=
\#\{a\in C\times L:\Gamma\mid F_a\},
\tag{6}
\]
\[
m_\Gamma
=
\#(R\cap\Gamma).
\tag{7}
\]

If \(D=O_P(1)\) bounds the degree, then
\[
\boxed{
\sum_\Gamma t_\Gamma\le D K^2.
}
\tag{8}
\]

Moreover
\[
I
\le
K|E_{\rm id}|
+
\sum_\Gamma t_\Gamma m_\Gamma,
\tag{9}
\]
where
\[
E_{\rm id}
=
\{a\in C\times L:F_a\equiv0\}.
\]

## 4. Weighted Bézout/KST bound with \(K^2\) parameter curves

Discard components with \(m_\Gamma=0\), and let
\[
T_*=\max_\Gamma t_\Gamma.
\]

For every right point \(r\in R\), define
\[
s_r=\sum_{\Gamma\ni r}t_\Gamma.
\]
Then
\[
\sum_\Gamma t_\Gamma m_\Gamma
=
\sum_{r\in R}s_r.
\]

Distinct irreducible degree-\(\le D\) plane curves meet in at most \(D^2\)
geometric points. Therefore
\[
\begin{aligned}
\sum_{r\in R}s_r^2
&=
\sum_\Gamma t_\Gamma^2m_\Gamma
+
2\sum_{\Gamma<\Gamma'}
t_\Gamma t_{\Gamma'}
|R\cap\Gamma\cap\Gamma'|\\
&\ll_D
T_*K^3+K^4.
\end{aligned}
\tag{10}
\]
Here the first term uses
\[
m_\Gamma\le K,\qquad
\sum_\Gamma t_\Gamma\le DK^2,
\]
and the second uses Bézout and (8).

Cauchy over \(|R|\le K\) gives
\[
\boxed{
\sum_\Gamma t_\Gamma m_\Gamma
\ll_D
K^2\sqrt{T_*}+K^{5/2}.
}
\tag{11}
\]

This is the correct unbalanced \(K^2\)-curves versus \(K\)-points analogue
of the \(K^{3/2}\) outer-pair incidence estimate.

## 5. Dense critical mass forces a popular rich right curve

Assume first that the identically-critical parameter pairs contribute less
than one quarter of (5):
\[
K|E_{\rm id}|
<
\frac14 I.
\tag{12}
\]

Choose
\[
a_0=c_D\delta^2 n^{-o(1)}
\]
small enough, and split the component family into
\[
t_\Gamma<a_0K^2
\]
and
\[
t_\Gamma\ge a_0K^2.
\]

By (11), the low-multiplicity family contributes at most
\[
\frac14 I
\]
for sufficiently large \(K\).

Hence the high-multiplicity components carry a fixed fraction of (5).

There are at most
\[
D/a_0
=
\delta^{-2}n^{o(1)}
\]
such components by (8). Therefore one irreducible component \(\Gamma\)
satisfies
\[
t_\Gamma m_\Gamma
\gg_D
\delta^3K^3n^{-o(1)}.
\]

Since
\[
t_\Gamma\le K^2,\qquad m_\Gamma\le K,
\]
we obtain
\[
\boxed{
t_\Gamma
\gg_D
\delta^2K^2n^{-o(1)},
\qquad
m_\Gamma
\gg_D
\delta^3K n^{-o(1)}.
}
\tag{13}
\]

So a dense critical boundary-square branch forces one bounded-degree
**right target-chord modular curve** which

- contains a \(\delta^3n^{-o(1)}\) fraction of all actual right target chords;
- is a factor of the critical specialization for a
  \(\delta^2n^{-o(1)}\) fraction of all actual \((center,left)\) pairs.

## 6. The identically-critical parameter alternative

If (12) fails, then from (5)
\[
K|E_{\rm id}|
\gg
\delta K^3n^{-o(1)},
\]
hence
\[
\boxed{
|E_{\rm id}|
\gg
\delta K^2n^{-o(1)}.
}
\tag{14}
\]

Thus a polynomial fraction of the actual
\[
(center,\ left\ target\ chord)
\]
pairs lies on the bounded-degree modular coefficient variety where the
Jacobian numerator vanishes identically in **every** right target chord.

This is already a lower-dimensional parameter carrier.

The whole argument is symmetric in the two ports, so the same alternative
may be imposed with left and right exchanged.

## 7. Fixed-power consequence

Choose a fixed small \(\eta>0\).

If
\[
\mathcal C_{\rm crit}
\ge
K^{-\eta}\mathcal C_{\rm pos},
\tag{15}
\]
then \(\delta=K^{-\eta}\) in (13)--(14).

Therefore one of the following must occur:

### Parameter-identically-critical branch
\[
\boxed{
|E_{\rm id}|
\ge
K^{2-\eta-o(1)}.
}
\tag{16}
\]

### Shared modular-curve branch
There is an irreducible bounded-degree right curve \(\Gamma\) with
\[
\boxed{
m_\Gamma
\ge
K^{1-3\eta-o(1)},
}
\tag{17}
\]
and
\[
\boxed{
t_\Gamma
\ge
K^{2-2\eta-o(1)}.
}
\tag{18}
\]

For every fixed
\[
\eta<1/6,
\]
(17) is safely above the square-root occupancy scale.

Consequently, **unless** one of the lower-dimensional modular carriers
(16)--(18) occurs,
\[
\boxed{
\mathcal C_{\rm crit}
\le
K^{-\eta}\mathcal C_{\rm pos}.
}
\tag{19}
\]

This is a genuine book-local boundary-square power saving with the original
row weights.

## 8. Relation to the earlier fixed-outer split

The previous fixed-outer specialization theorem treated the special case
where, after fixing both outer target chords, the center polynomial is
identically zero.

The present theorem is stronger in a different direction:

- it starts from the **actual \(L^2\) critical mass**;
- converts it to dense center/outer incidence by (4);
- and forces one-port modular geometry even when every fixed-outer center
  polynomial is nonzero.

Thus the remaining critical P0 is no longer an arbitrary three-dimensional
modular surface.

It is one of two explicit lower-dimensional forms:

\[
\boxed{
\begin{array}{l}
\text{many }(center,left)\text{ pairs make the Jacobian polynomial
identically zero in the right chord;}\\[1mm]
\text{or}\\[1mm]
\text{one bounded-degree right modular curve contains almost all relevant
right chords and divides almost all relevant specializations.}
\end{array}
}
\tag{20}
\]

The same statement holds with ports reversed.

## 9. What is not claimed

The rich curve \(\Gamma\) in (13) is a curve over the current finite field.

It is **not** automatically an exact characteristic-zero carrier, so the
existing exact cross-prime rich-carrier theorem cannot yet be invoked.

Likewise (14) is a modular coefficient variety, not an exact integer
identity.

The next arithmetic task is therefore exact and lower-dimensional:
charge or exactify (16)--(18), using the original synchronized
\(p\)-row/\(q\)-column provenance rather than another global
Schwartz--Zippel count.
