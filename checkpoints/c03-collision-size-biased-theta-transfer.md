# C03 checkpoint 13 — collision-size bias converts same-cell energy into a polynomial weighted theta

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED positive collision-energy transfer. Scalar eighth remains OPEN.

Checkpoint 12 reduces the signed same-\((p,t)\) collision norm to a positive same-cell square
\[
\mathfrak E
=
\sum_c m_c^2,
\qquad
c=(p,t),
\]
with only an absolute constant loss, while preserving the genuine prime, exact carry, physical support and row normalization.

The open A01 bridge was that the existing positive rich-fan extraction sees only first moment, whereas the scalar inverse forces a **cell-square**. There is a simple exact way to make the extraction collision-aware:

\[
\boxed{
\mu_e
=
m_{c(e)}\,\lambda_e.
}
\]

The total first moment of \(\mu\) is exactly the original collision energy.

At the current supercritical scale this does not yet force an A01 **triple** rich fan. It does force a polynomial **two-outer common-neighbour fan / theta**, quantitatively for every fixed-power excess. This lands directly in the C04/B04/A05 multi-edge architecture.

## 1. Physical positive cell measure

Work after the global phase-sector selection of checkpoint 12.

Each retained physical four-root atom \(e\) has:

- one deterministic genuine first prime \(p(e)\);
- one exact nonzero carry \(t(e)\);
- one cell
  \[
  c(e)=(p(e),t(e));
  \]
- one outer pair vertex \(U(e)\);
- one inner pair vertex \(V(e)\);
- positive physical weight
  \[
  \lambda_e\ge0.
  \]

For the one-prime conditional walk,
\[
\boxed{
\lambda_e\le n^{-2+o(1)}
}
\tag{1}
\]
and the total positive mass for one prime is at most \(1\). Hence for every cell,
\[
\boxed{
m_c:=\sum_{e:c(e)=c}\lambda_e\le1.
}
\tag{2}
\]

The selected collision energy is
\[
\boxed{
\mathfrak E
=
\sum_c m_c^2.
}
\tag{3}
\]

Bounded first-prime overlap may be absorbed into the usual \(n^{o(1)}\); with the deterministic first-prime assignment every physical atom has exactly one cell.

## 2. Collision-size-biased atom measure

Define
\[
\boxed{
\mu_e
=
m_{c(e)}\lambda_e.
}
\tag{4}
\]

Then
\[
\begin{aligned}
\sum_e\mu_e
&=
\sum_c
m_c
\sum_{e:c(e)=c}\lambda_e\\
&=
\boxed{
\sum_c m_c^2
=
\mathfrak E.
}
\end{aligned}
\tag{5}
\]

Thus the cell-square is now an ordinary positive first moment.

Moreover, by (1)--(2),
\[
\boxed{
0\le\mu_e\le\lambda_e\le n^{-2+o(1)}.
}
\tag{6}
\]

So collision size-biasing does **not** worsen the physical atom cap.

It also changes no label or support: the edge still carries its original
\[
(p,t),\quad U,\quad V,
\]
and all B03/A02/B09 data.

This is the exact positive analogue of importance sampling by collision mass.

## 3. Scale to a bounded bipartite edge weight

Let the outer and inner pair-vertex sets each have size at most
\[
N=n^2.
\]

Aggregate only bounded physical/orientation duplicates and put
\[
\boxed{
b_{UV}
=
n^2
\sum_{\substack{e:\\U(e)=U,\ V(e)=V}}
\mu_e.
}
\tag{7}
\]

With the deterministic physical dictionary,
\[
0\le b_{UV}\le n^{o(1)}.
\]
For exponent bookkeeping we may colour the bounded/subpower duplicates and assume
\[
\boxed{0\le b_{UV}\le1}
\tag{8}
\]
at the cost \(n^{o(1)}\).

Its total weight is
\[
\boxed{
B
=
\sum_{U,V}b_{UV}
=
n^{2+o(1)}\mathfrak E.
}
\tag{9}
\]

## 4. Exact two-star / theta identity

For an inner pair vertex \(V\), define
\[
d(V)=\sum_U b_{UV}.
\]

For an ordered outer pair \((U_0,U_1)\), define its weighted common-neighbour mass
\[
\boxed{
\Theta(U_0,U_1)
=
\sum_V b_{U_0V}b_{U_1V}.
}
\tag{10}
\]

Exactly,
\[
\boxed{
\sum_{U_0,U_1}\Theta(U_0,U_1)
=
\sum_V d(V)^2.
}
\tag{11}
\]

By Cauchy,
\[
\sum_Vd(V)^2
\ge
\frac{B^2}{N}.
\tag{12}
\]

The diagonal outer-pair contribution satisfies
\[
\begin{aligned}
\sum_U\Theta(U,U)
&=
\sum_{U,V}b_{UV}^2\\
&\le
\|b\|_\infty B
\le
B
\end{aligned}
\tag{13}
\]
under (8).

Therefore whenever
\[
B\ge2N,
\]
the off-diagonal outer pairs carry
\[
\boxed{
\sum_{U_0\ne U_1}\Theta(U_0,U_1)
\ge
\frac{B^2}{2N}.
}
\tag{14}
\]

Since there are at most \(N^2\) ordered outer pairs, some
\[
U_0\ne U_1
\]
satisfies
\[
\boxed{
\Theta(U_0,U_1)
\ge
\frac{B^2}{2N^3}.
}
\tag{15}
\]

Substituting \(B=n^{2+o(1)}\mathfrak E\) and \(N\le n^2\),
\[
\boxed{
\Theta(U_0,U_1)
\ge
n^{-2-o(1)}\mathfrak E^2.
}
\tag{16}
\]

Because every product in (10) is at most \(1\), the **support** common neighbourhood obeys the same lower bound:
\[
\boxed{
\#\{V:b_{U_0V}b_{U_1V}>0\}
\ge
n^{-2-o(1)}\mathfrak E^2.
}
\tag{17}
\]

## 5. Supercritical collision energy forces a polynomial theta

Suppose the heavy inverse / maximal band supplies
\[
\boxed{
\mathfrak E
\ge
n^{1+\eta-o(1)}
}
\tag{18}
\]
for some fixed \(\eta>0\).

Then \(B\ge n^{3+\eta-o(1)}\gg N\), so (14)--(17) apply and give
\[
\boxed{
\Theta(U_0,U_1)
\ge
n^{2\eta-o(1)}
}
\tag{19}
\]
for some distinct outer pair vertices \(U_0,U_1\).

In particular there are
\[
\boxed{
n^{2\eta-o(1)}
}
\tag{20}
\]
distinct inner pair vertices \(V\) for which both collision-biased physical edges
\[
U_0\leftrightarrow V,
\qquad
U_1\leftrightarrow V
\]
are present.

This is a genuine polynomial two-arm theta/common-neighbour family extracted **from the collision energy itself**, not from unrelated positive first-moment mass.

## 6. Why this does not yet give the A01 triple rich fan

The original A01 weighted rich-fan theorem has scaled total mass
\[
n^{4-o(1)},
\]
which forces weighted **triple** common neighbourhoods.

Here the collision-biased total mass is only
\[
B
=
n^{3+\eta-o(1)}
\]
at the generic supercritical scale.

The two-star identity is already supercritical:
\[
B^2/N
\]
forces (19), but the triple identity
\[
\sum_{\mathbf U}c(\mathbf U)
=
\sum_Vd(V)^3
\]
would have average triple codegree only of scale
\[
\frac{B^3}{N^5},
\]
which need not exceed \(1\) for small \(\eta\).

Therefore it would be incorrect to claim that collision size-biasing alone closes the A01 triple-fan bridge.

The correct automatic output is the polynomial **theta** (20).

## 7. Cell provenance is still present edgewise

Although (10) aggregates over the physical cell labels, every positive edge contribution came from
\[
\mu_e=m_{c(e)}\lambda_e
\]
and still carries its own genuine \(c(e)=(p(e),t(e))\).

Thus the extracted theta may be further split according to the ordered pair of edge cells
\[
(c_0(V),c_1(V)).
\]

No fake same-cell relation is asserted. The important point is that each arm is **collision-biased**: an edge from a cell of tiny collision mass receives proportionally tiny weight.

This is precisely what the original positive rich-fan extraction lacked.

## 8. Existing structural dichotomy for the extracted theta

The two outer pair vertices \(U_0,U_1\) are distinct.

There are now two geometric cases.

### Rooted outer pair

If \(U_0,U_1\) share a physical root, the theta is a genuine rooted multi-edge object. Its many arms must be analyzed by the A05/C01 rooted multi-carry / fixed-carry alternatives.

This is not a failure of the extraction: shared-root **covariance pairs at one exact level** are paid, but the present theta may use different cell labels on its two arms and is exactly the cross-carry rooted geometry isolated by C01.

### Root-disjoint outer pair

If \(U_0,U_1\) are physically disjoint, every common inner pair vertex \(V\) gives a two-path between disjoint outer anchors. After deleting the separately paid endpoint coincidences with \(V\), this is the correct input for:

- C04 coarse-state codegree / rectangle analysis;
- B04 common-boundary path voltage;
- A05 endpoint-disjoint cycle extraction.

Thus (20) places the collision-energy bridge directly into the existing multi-edge architecture.

## 9. Relation to phase-sector checkpoint 12

Combining checkpoints 11--13 gives the durable chain

\[
\boxed{
\begin{array}{c}
\text{arbitrary }|u_x|\le1\\
\Downarrow\\
|u_x|=1\\
\Downarrow\\
\text{one global phase sector}\\
\Downarrow\\
\text{positive same-cell square }\mathfrak E\\
\Downarrow\ \mu_e=m_{c(e)}\lambda_e\\
\text{collision-biased edge measure}\\
\Downarrow\\
\text{polynomial weighted theta if }\mathfrak E\ge n^{1+\eta}.
\end{array}
}
\tag{21}
\]

All arrows are proved with constant or \(n^{o(1)}\) loss.

## 10. Updated remaining bridge

The old open statement

> “transfer signed same-\((p,t)\) collision energy to a rich fan”

can now be replaced by the sharper two-arm problem:

> Starting from the collision-biased theta (19)--(20), show that either
> 1. a power-scale subtheta shares a usable coarse B03/B04 state and is paid by the existing codegree/voltage theory, or
> 2. the edge-cell labels are sufficiently broad to force the already-isolated rooted multi-carry / endpoint-disjoint cycle alternatives.

The purely signed-to-positive and collision-square-to-first-moment steps are no longer open.