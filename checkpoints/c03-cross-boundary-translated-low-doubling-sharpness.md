# C03 checkpoint 58 — a common translated \(p\)-set direction sharply saturates the final cross-boundary factor

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED sharpness model for the final boundary-autocorrelation obstruction. Scalar eighth remains OPEN.

C03 checkpoint 57 proves that the actual one-walk label measure is already fully delocalized:
\[
\sum_{\beta=(a,b)}\sum_{g\in\mathcal G}
\mathcal W_\beta(g)^2
\ll
M^{o(1)}K_t^2,
\qquad
\mathcal G=\mathbf F_p\times\mathbf F_p^\times.
\]
On the near-uniform branch this is the full
\[
p^{-2}
\]
participation scale relative to total walk mass.

Nevertheless the four-edge word still loses one factor \(p\).

This checkpoint gives an exact abstract extremizer showing that no theorem stated only in terms of

- total one-walk collision;
- per-boundary support size;
- local label fibres;
- or translated support cardinality

can recover the missing factor.

The sharp obstruction is:

> every boundary label measure may be a translate of the same \(p\)-point low-doubling measure. Translation makes the global one-walk measure look two-dimensionally spread, but autocorrelation removes the translation and synchronizes all boundaries exactly.

## 1. The model group

Let
\[
G
=
\mathbf F_p\times\mathbf F_p^\times
\]
with product
\[
(H,\nu)\cdot(H',\nu')
=
(H+H',\nu\nu').
\]

Thus
\[
|G|=p(p-1)\asymp p^2.
\]

Let the ordered-boundary set have
\[
|B|=p.
\]

Choose any subset
\[
S\subset G
\]
of size
\[
|S|=p.
\]

For the sharpest exact model one may take the additive subgroup
\[
S=\mathbf F_p\times\{1\}.
\tag{1}
\]

For every boundary \(\beta\in B\), choose a group translate
\[
x_\beta S.
\]

Define the boundary walk measure to be uniform of total mass one:
\[
\boxed{
\mathcal W_\beta(g)
=
\frac1p\,1_{x_\beta S}(g).
}
\tag{2}
\]

The translates may be all distinct.

## 2. Total one-walk collision is already at the full \(p^{-2}\) scale

For one boundary,
\[
\|\mathcal W_\beta\|_1=1,
\]
and
\[
\|\mathcal W_\beta\|_2^2
=
p\cdot p^{-2}
=
\frac1p.
\]

Hence the total walk mass is
\[
\boxed{
\mathcal P
=
\sum_\beta\|\mathcal W_\beta\|_1
=
p.
}
\tag{3}
\]

The global one-walk collision is
\[
\boxed{
\mathcal C_1
=
\sum_\beta\|\mathcal W_\beta\|_2^2
=
1.
}
\tag{4}
\]

Therefore
\[
\boxed{
\frac{\mathcal C_1}{\mathcal P^2}
=
\frac1{p^2}.
}
\tag{5}
\]

So the model satisfies the strongest possible joint-label delocalization available from checkpoint 57.

In particular, the graph-support obstruction of checkpoint 53 is absent at the global one-walk level.

## 3. The positive common-boundary mass is at the natural scale

Put
\[
P_\beta=\|\mathcal W_\beta\|_1=1.
\]

Then
\[
\boxed{
\Theta
=
\sum_\beta P_\beta^2
=
p.
}
\tag{6}
\]

This is exactly the uniform-boundary regime:
\[
\Theta=\mathcal P^2/|B|.
\]

No single boundary is heavy.

## 4. Autocorrelation erases every translate

For a measure \(f\) on \(G\), write
\[
\widetilde f(g)=f(g^{-1}).
\]

Since \(\mathcal W_\beta\) is a translate of the uniform measure on the subgroup \(S\),
\[
\boxed{
\mathcal W_\beta*\widetilde{\mathcal W_\beta}
=
u_S
}
\tag{7}
\]
for every \(\beta\), where
\[
u_S(g)=\frac1p1_S(g)
\]
is the uniform probability measure on \(S\).

Thus all \(p\) boundary autocorrelations are **identical**, despite the one-walk supports being translated to different locations.

The final relative-label word measure is
\[
M
=
\sum_{\beta\in B}
\mathcal W_\beta*\widetilde{\mathcal W_\beta}
=
p\,u_S.
\tag{8}
\]

Therefore
\[
\boxed{
\mathcal E
=
\|M\|_2^2
=
p^2\|u_S\|_2^2
=
p.
}
\tag{9}
\]

## 5. The universal joint-cell lower is smaller by exactly \(p\)

The joint label group has
\[
|G|\asymp p^2.
\]

The universal Cauchy lower from total word mass \(\Theta=p\) is
\[
\boxed{
\mathcal E_{\rm Cauchy}
\asymp
\frac{\Theta^2}{p^2}
=
1.
}
\tag{10}
\]

But the synchronized-translate model gives
\[
\mathcal E=p.
\]

Hence
\[
\boxed{
\frac{\mathcal E}{\mathcal E_{\rm Cauchy}}
=
p.
}
\tag{11}
\]

This is exactly the irreducible factor isolated in C08 checkpoints 25--26.

Thus checkpoint 58 is a sharp model for the current exponent gap.

## 6. Every local fibre can still be one

The same model may be realized abstractly with one physical walk atom per occupied boundary-label cell.

Then:

- fixed boundary + fixed label fibre = 1;
- fixed center + fixed boundary + fixed label fibre = 1;
- pair-state codegrees may all be 1;
- every boundary has \(p\) distinct labels;
- total global label support can be \(p^2\) if the translates partition or nearly partition \(G\).

None of these local statements sees the obstruction.

The loss is entirely in the fact that all boundary measures have the **same internal difference set / autocorrelation direction**.

## 7. Subgroup structure is only the clean exact model

The physical obstruction need not literally be the coordinate subgroup (1).

The ambient group
\[
G\cong C_p\times C_{p-1}
\]
has coprime factor orders and is cyclic of order
\[
p(p-1).
\]

Therefore there also exist rank-one arithmetic progressions and more general \(p\)-point low-doubling sets whose autocorrelations remain highly correlated under translation.

So ruling out only
\[
\mathbf F_p\times\{1\}
\]
or
\[
\{0\}\times\mathbf F_p^\times
\]
is not sufficient.

The correct physical theorem must rule out a common **low-doubling / high-additive-energy direction** in the actual one-walk label images.

## 8. Exact reformulation via cross-boundary energy

For two boundaries \(\beta,\beta'\),
\[
\begin{aligned}
\left\langle
\mathcal W_\beta*\widetilde{\mathcal W_\beta},
\mathcal W_{\beta'}*\widetilde{\mathcal W_{\beta'}}
\right\rangle
&=
\left\|
\mathcal W_\beta*\widetilde{\mathcal W_{\beta'}}
\right\|_2^2.
\end{aligned}
\tag{12}
\]

Thus the final collision energy is exactly
\[
\boxed{
\mathcal E
=
\sum_{\beta,\beta'}
\left\|
\mathcal W_\beta*\widetilde{\mathcal W_{\beta'}}
\right\|_2^2.
}
\tag{13}
\]

The sharp model has
\[
\left\|
\mathcal W_\beta*\widetilde{\mathcal W_{\beta'}}
\right\|_2^2
=
\frac1p
\]
for **every** ordered boundary pair.

Therefore the missing theorem is precisely a cross-boundary energy estimate.

## 9. What a sufficient physical theorem must exclude

A successful terminal theorem may take any of the following equivalent forms.

### Cross-boundary average saving
\[
\boxed{
\sum_{\beta,\beta'}
\left\|
\mathcal W_\beta*\widetilde{\mathcal W_{\beta'}}
\right\|_2^2
\ll
p^{-1+o(1)}
\Theta^2.
}
\tag{14}
\]

This is exactly the needed final \(p^{-1}\).

### No common internal direction
Show that for most pairs \(\beta,\beta'\), no translate of a \(p^{1+o(1)}\)-sized low-doubling set carries a polynomial fraction of both \(\mathcal W_\beta\) and \(\mathcal W_{\beta'}\).

### Boundary-sensitive label
Find one already-physical coordinate which changes under translating the boundary and survives autocorrelation. The current \((Z,Q)\) pair does not do this in the abstract model.

## 10. Relation to current C01/C02 tools

The following are compatible with the sharp model and therefore cannot close (14) alone:

- fixed-boundary one-port label fibres;
- fixed-center joint walk fibres;
- one-port cross-center codegree;
- global one-walk collision \(K_t^2\);
- support diversity in voltage or quotient phase separately.

A tool which can genuinely attack (14) must compare **different boundaries**.

Candidates already present in the repository are:

1. A01 pair-gap / endpoint-transition quadratic-chirp coordinates, which explicitly depend on physical endpoints;
2. B01 exact line/lift coordinates on the target chords;
3. C01 normalized row invariant \(\rho\), if it can be retained on both sides of (12) without becoming a copied edge label.

## 11. Verdict

**PROVED SHARP:** full one-walk \(p^{-2}\) delocalization is compatible with a final \(p\)-fold autocorrelation excess.

**MECHANISM:** translations disappear under same-boundary autocorrelation.

**EXACT LIVE TARGET:** cross-boundary relative-label energy (13), or an equivalent theorem excluding a common low-doubling direction of the physical boundary label measures.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
