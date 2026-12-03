# C03 checkpoint 90 — one normalized-row axis already has the recoupling mass cap

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED the weighted fibre requested by C01's native recoupling checkpoint. Forward native-character replication is closed at \(n^{-1+o(1)}\).

C01 has now isolated the exact obstruction created by the nonseparable
recoupling factor
\[
\mathfrak R(q,d)
=
\frac{W_\square(q,d)}
{\lambda_+(q,d)\lambda_-(q,d)}.
\]

After fixing a source record \(q\), its proposed forward label is
\[
L_q(d)
=
(s_0(d)-r_0(q))\,\mathfrak R(q,d),
\]
while the second target normalized-row coordinate
\[
s_1(d)=\frac{h(d)}{k_1(d)^2}
\]
is retained as a genuine target-vertex Hilbert coordinate.

C01's sufficient target is
\[
\sup_{q,\sigma,\rho}
\sum_{\substack{d:\\
s_1(d)=\sigma\\
L_q(d)=\rho}}
b_d
\le n^{-1+o(1)},
\qquad
b_d=\frac1{n^2N_{h(d)}}.
\tag{1}
\]

In fact the \(L_q\)-constraint is unnecessary.

For every fixed live
\[
\sigma\ne0,
\]
the whole exact-level target family with
\[
s_1(d)=\sigma
\]
already has only
\[
\boxed{
nM^{o(1)}
}
\tag{2}
\]
physical records. Therefore
\[
\boxed{
\sup_\sigma
\sum_{d:s_1(d)=\sigma}b_d
\le
n^{-1+o(1)}.
}
\tag{3}
\]

Equation (1) follows immediately by restriction.

Thus C01's same-character two-axis Bessel argument *does* extend to the
actual native recoupled kernel: the recoupling factor may be absorbed into
the combined forward character label \(L_q(d)\), while the retained
\(s_1\)-axis has the required physical mass cap independently.

No separable gauge identity is needed.

## 1. Fixed normalized axis is a quadratic chord curve

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
over one good first-prime field.

Let one target record be
\[
d=(u,v,u',v')
\]
on the fixed exact nonzero level \(t\), so
\[
P(u)-P(v)-P(u')+P(v')=t.
\tag{4}
\]

Modulo the assigned first prime,
\[
p\mid t,
\]
hence the two target chords lie in one original score row
\[
h
\equiv
P(u)-P(v)
\equiv
P(u')-P(v')
\pmod p.
\tag{5}
\]

Write
\[
k_1=u'-v'\ne0.
\]

The retained normalized-row coordinate is
\[
s_1=\frac{h}{k_1^2}.
\tag{6}
\]

Fix
\[
s_1=\sigma.
\]

Since
\[
P(u')-P(v')
=
(u'-v')
\bigl(u'^2+u'v'+v'^2+\kappa\bigr),
\]
equations (5)--(6) give
\[
\boxed{
u'^2+u'v'+v'^2+\kappa
=
\sigma(u'-v').
}
\tag{7}
\]

For fixed residue \(u'\), (7) is a genuine quadratic in \(v'\):
\[
v'^2+(u'+\sigma)v'
+
(u'^2-\sigma u'+\kappa)=0.
\tag{8}
\]

Therefore
\[
\boxed{
u'\text{ fixed}
\Longrightarrow
\le2\text{ residue values of }v'.
}
\tag{9}
\]

On the physical root core there are \(n\) choices for \(u'\), and the
standard residue-to-integer lift costs only \(M^{o(1)}\). Hence
\[
\boxed{
\#\{(u',v')\text{ physical}:s_1=\sigma\}
\le
2nM^{o(1)}.
}
\tag{10}
\]

This estimate uses no source record and no recoupling label.

## 2. Exact level leaves divisor-many first-chord completions

Fix one physical second chord \((u',v')\) from (10).

Equation (4) prescribes the exact integer score of the first chord:
\[
\boxed{
P(u)-P(v)
=
t+P(u')-P(v')
=:L.
}
\tag{11}
\]

The live normalized-row chart has
\[
h\ne0\pmod p.
\]
Since
\[
L\equiv h\pmod p,
\]
we have
\[
L\ne0
\]
as an exact integer.

The already-proved binary cubic-difference divisor theorem therefore gives
\[
\boxed{
\#\{(u,v)\text{ physical}:P(u)-P(v)=L\}
\le
M^{o(1)}.
}
\tag{12}
\]

Equivalently, one may factor
\[
P(u)-P(v)
=
(u-v)
\bigl(u^2+uv+v^2+\kappa\bigr):
\]
the nonzero integer gap \(u-v\) lies in a divisor-size menu determined by
\(L\), and each fixed gap leaves a quadratic equation for one endpoint.

Combining (10) and (12),
\[
\boxed{
\#\{d\text{ on exact level }t:s_1(d)=\sigma\}
\le
nM^{o(1)}.
}
\tag{13}
\]

Every endpoint-disjoint, cross-code, lift, phase-nonzero or role restriction
only reduces the count.

## 3. True reciprocal-row mass

Every retained target record has the genuine conditional mass
\[
b_d
=
\frac1{n^2N_{h(d)}}.
\tag{14}
\]

Since
\[
N_{h(d)}\ge1,
\]
\[
b_d\le n^{-2}.
\]

Using (13),
\[
\boxed{
\sum_{d:s_1(d)=\sigma}b_d
\le
nM^{o(1)}\cdot n^{-2}
=
n^{-1+o(1)}.
}
\tag{15}
\]

This proves (3), and hence the stronger requested fibre estimate
\[
\boxed{
\sum_{\substack{d:s_1(d)=\sigma\\L_q(d)=\rho}}b_d
\le
n^{-1+o(1)}
}
\tag{16}
\]
uniformly in \(q,\sigma,\rho\).

No row dyadicization is used.

## 4. Reverse axis

The same argument applies to any original record vertex
\[
q=(x,y,x',y')
\]
with
\[
r_1(q)=\frac{g(q)}{j_1(q)^2}.
\]

Thus
\[
\boxed{
\sup_\rho
\sum_{q:r_1(q)=\rho}
b_q
\le
n^{-1+o(1)}.
}
\tag{17}
\]

The two normalized axes used by the opposite-phase normal form therefore
both have legitimate physical \(n^{-1}\) mass caps.

## 5. Consequence for the actual native recoupled kernel

C01's exact recoupling identity writes, after removable source/target vertex
units,
\[
\chi(W_\square(q,d))
=
\chi(s_0(d)-r_0(q))
\chi(r_1(q)-s_1(d))
\chi(\mathfrak R(q,d)).
\tag{18}
\]

Fix \(q\) and retain
\[
s_1(d)=\sigma
\]
as the target Hilbert coordinate.  Then
\[
\chi(r_1(q)-\sigma)
\]
is a common scalar unit on that block, and the remaining character argument
is exactly
\[
L_q(d)
=
(s_0(d)-r_0(q))\mathfrak R(q,d).
\]

Character orthogonality followed by weighted Cauchy in each fixed
\[
(\sigma,L_q)
\]
cell uses (16), so C01's same-character Bessel proof gives
\[
\boxed{
\mathbb E_{\chi\ne1}
\sum_q b_q
\left\|
\sum_d
b_d\,\chi(W_\square(q,d))\,h_{q,d}
\right\|^2
\le
n^{-1+o(1)}
\sum_{q,d}b_qb_d\|h_{q,d}\|^2,
}
\tag{19}
\]
for arbitrary Hilbert-valued decorations compatible with the retained
target-vertex \(s_1\) coordinate.

This is the **actual native kernel**.  No replacement by
\(\lambda_+\lambda_-\) and no second character is used.

## 6. Relation to checkpoints 87--89

- CP87 proves that the naive diagonal-gauge identification with
  \(\lambda_+\lambda_-\) is false.
- CP88 obtains a direct native Bessel theorem using the natural potential
  \(B\)-axis.
- CP90 proves the precise normalized-row-axis fibre requested by C01's
  recoupling analysis.

Thus two independent legal vertex coordinates now support the same
\(n^{-1+o(1)}\) forward native-character gain.

CP89 separately routes scalar translated-hyperbola concentration to the
harmonic-row cycle branch.

## 7. Remaining interface

The forward recoupling replication is no longer open.

The live coherence-book question from C01/C02 is now narrower:

> after applying the legal forward native-character Bessel map to one shore
> of an anchor-leaf row-pair correlation, does the second shore remain an
> isometric Hilbert decoration, or is there an additional non-isometric
> difference-state copy map when the autocorrelation \(f*\widetilde f\) is
> formed?

Any further loss must occur **after** the normalized-row-axis analysis map,
not in the recoupling fibre itself.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
