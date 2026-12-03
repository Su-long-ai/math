# C08 checkpoint 37 — role separation repairs the superedge Janzer conflict parameter

**Status: PROVED scope repair to checkpoints 35--36.**

Checkpoint 36 uses a local rooted-load bound
\[
R(v,u)
=
\#\{e\ni v:
u\text{ occurs inside the representative three-edge path }P_e\}
\]
to control Janzer's forbidden-edge parameter.

There is one subtle case that must be removed first:

> an internal graph root (or a hidden companion root) of one superedge could
> equal the displayed endpoint of another superedge.

If an edge \(e\) internally uses the physical root underlying a supervertex
\(v\), then every superedge incident to \(v\) conflicts with \(e\).  This can
create a local parameter of order \(d\), not \(d^{1/2}\).

The standard A05 role-partition trick removes this case at constant cost.

Before the boundary-pair compression of checkpoint 35, partition the physical
root set into finitely many disjoint position classes, one for every physical
slot of an oriented native three-edge path:

- four displayed graph-root positions
  \[
  X_0,X_1,X_2,X_3;
  \]
- the fixed finite list of companion-root positions on the three physical
  edges.

Because every retained B03 path is already internally root-private, all of
its physical root slots are distinct.  Independent random colouring, followed
by averaging, gives one deterministic partition retaining a fixed positive
fraction of the
\[
n^{1+3\gamma-o(1)}
\]
paths with the prescribed slot-colour pattern.

Thus, after a constant-factor thinning:

\[
\boxed{
\text{one physical root can occur in only one path-position role globally.}
}
\tag{1}
\]

In particular,

\[
\boxed{
\{\text{superedge endpoints }X_0,X_3\}
\cap
\{\text{internal/hidden roots }X_1,X_2,\ldots\}
=
\varnothing
}
\tag{2}
\]
across the entire retained path family.

This is an exact set-theoretic separation, not a probabilistic statement
after the partition is fixed.

---

## 1. Checkpoint 35 is unchanged at exponent level

The position-role partition retains a fixed fraction of the B03 path family,
so
\[
|\mathcal P|
=
n^{1+3\gamma-o(1)}
\]
still holds.

All paths still have the same native alternating exact-level pattern, and
checkpoint 34's alternating six-jet Jacobian theorem is unaffected.

The heavy-boundary/light-boundary threshold
\[
n^{2\gamma+o(1)}
\]
and all conclusions of checkpoint 35 therefore retain the same exponents.

In the heavy common-boundary book, the conflict-root greedy argument becomes
strictly cleaner: different path-position roles are automatically disjoint,
so only equality inside the same nonboundary role needs to be counted.

---

## 2. Correct local conflict parameter in checkpoint 36

Work in checkpoint 35 branch C after role separation.

For a supervertex \(v\) and a physical root \(u\) in one of the nonboundary
role classes, define
\[
R(v,u)
=
\#\{e\ni v:
u\in\operatorname{Phys}(P_e)\}.
\]

Because of (2), \(u\) is never the underlying physical root of the displayed
supervertex \(v\).

Assume the non-rooted branch
\[
R(v,u)
\le
d^{1/2}n^{o(1)}
\qquad
\forall v,u.
\tag{3}
\]

Fix a superedge \(e\) and a clone vertex \(v\).  Any incident edge \(f\) at
\(v\) which has a forbidden physical-root collision with \(e\) must share one
of the \(O(1)\) **nonboundary-role** roots of \(P_e\).

For each such root \(u\), (3) supplies at most
\[
d^{1/2}n^{o(1)}
\]
choices of \(f\).

There is no missing endpoint case, because an internal/hidden root of \(e\)
cannot belong to the endpoint role class of \(v\).

Therefore the corrected forbidden-edge local parameter is genuinely
\[
\boxed{
s_{\rm edge}
\ll d^{1/2}n^{o(1)}+M^{o(1)}.
}
\tag{4}
\]

The second term is the exact-germ same-colour conflict.

---

## 3. Janzer trace conclusion is now valid

After the same standard vertex cloning as checkpoint 36:

- \(N'=O(n)\);
- average degree \(\gg d\);
- maximum degree \(O(d)\);
- equality of two underlying displayed endpoint roots has vertex-relation
  local parameter one, because the selected supergraph is simple on the
  physical endpoint pair;
- the edge-conflict local parameter is (4).

Janzer's trace bound therefore gives bad-cycle fraction
\[
O_k\!\left(
\sqrt{\frac{s_{\rm edge}}d}
\,N'^{1/(2k)}
\right)
=
n^{-\gamma/4+1/(2k)+o(1)}.
\]

Choosing one fixed
\[
k>2/\gamma
\]
makes this power-small.

Hence checkpoint 36's clean block-germ-rainbow \(2k\)-supercycle /
\(6k\)-edge physical cycle conclusion is valid **after the role-separation
preprocessing proved here**.

This checkpoint should be read as a required precondition for the Janzer
argument in checkpoint 36.
