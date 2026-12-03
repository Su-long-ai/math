# C02 checkpoint — beta-zero rooted fans are simultaneously exact-shift rich, phase rich, and B04-path rich

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED structural upgrade of the exact-shift zero-mode rooted fan. Scalar eighth remains OPEN.

C02 checkpoint
\`c02-zero-mode-rooted-exact-shift-fan.md\`
shows that a power coherent exact-shift zero mode forces one physical base
state \(q_*\) with a large endpoint-disjoint target fan
\[
\mathcal F(q_*),
\qquad
R:=|\mathcal F(q_*)|.
\]

On the clean fixed-level branch, one exact shift contains only
\(M^{o(1)}\) targets, so the fan is already broad in exact
\(\Delta T\).

This checkpoint proves two further facts.

1. One fixed physical B09 quotient phase contains at most
   \[
   \boxed{nM^{o(1)}}
   \]
   targets of the rooted fan.
2. If \(R\gg nM^{o(1)}\), then all but an
   \[
   O(nM^{o(1)}/R)
   \]
   fraction of ordered leaf pairs are physically outer-disjoint and hence
   map, by the existing C02 role-switch theorem, to genuine root-private
   length-two multi-level B04 paths.

Therefore a large beta-zero fan is automatically:

\[
\boxed{
\text{exact-shift rich}
+
\text{B09-phase rich}
+
\text{multi-level B04-path rich}.
}
\]

In particular, a near-quadratic rooted fan
\[
R=n^{2-o(1)}
\]
contains

- \(n^{2-o(1)}\) distinct exact shifts up to subpower multiplicity;
- at least \(n^{1-o(1)}\) distinct physical quotient phases;
- \((1-o(1))R^2=n^{4-o(1)}\) outer-disjoint leaf pairs giving real B04
  paths.

This is a genuine multi-edge carrier, not a support-spread slogan.

---

## 1. Fixed source and fixed physical quotient phase

Choose one of the fixed finite B09 role/orientation conventions for the
rooted covariance atom
\[
(q_*,r).
\]

The full base state \(q_*\) fixes its selected physical source chord
\[
c=(x,y).
\]

For the target selected chord write
\[
d=(z,w).
\]

On the live B09 chart, the actual one-character quotient phase is
\[
\theta(c;z,w)=\lambda/\mu.
\]

The integrated fixed-boundary quotient theorem proves:

> for fixed
> \[
> c,\quad z,\quad \theta_0,
> \]
> there are at most two live companion roots \(w\).

Therefore after summing the first target root
\[
z\in A,
\]
\[
\boxed{
\#\{d:\theta(c,d)=\theta_0\}
\le2n.
}
\tag{1}
\]

No target row is fixed in (1).

---

## 2. Restore the full target record

A selected target chord \(d\) does not by itself remember the remaining two
roots of the original target record \(r\).

But the rooted fan is already on one genuine fixed exact level \(t\), with
the full base record and physical role retained.

The fixed selected-chord / fixed-\(t\) provenance theorem gives only
\[
M^{o(1)}
\]
full target records above one selected chord.

Hence, uniformly in the physical quotient phase,
\[
\boxed{
\#\{r\in\mathcal F(q_*):
\theta(q_*,r)=\theta_0\}
\le
nM^{o(1)}.
}
\tag{2}
\]

Finite role/orientation multiplicity is absorbed in \(M^{o(1)}\).

The reverse rooted statement also holds.

---

## 3. Phase support of the rooted fan

Equation (2) gives
\[
\boxed{
|\{\theta(q_*,r):r\in\mathcal F(q_*)\}|
\ge
\frac{R}{nM^{o(1)}}.
}
\tag{3}
\]

Thus if
\[
R\ge n^{1+\eta},
\]
the fan contains
\[
n^{\eta-o(1)}
\]
different actual multiplicative phase values.

At the critical rooted scale
\[
R=n^{2-o(1)},
\]
\[
\boxed{
|\operatorname{supp}\theta|
\ge n^{1-o(1)}.
}
\tag{4}
\]

This phase richness is forced inside one common physical source state.

---

## 4. Rooted Mellin collision bound

Let the target leaf weights satisfy
\[
0\le w_r\le\beta
\]
and put
\[
P=\sum_{r\in\mathcal F}w_r.
\]

For one phase value define
\[
\mu(\vartheta)
=
\sum_{\theta(q_*,r)=\vartheta}w_r.
\]

By (2),
\[
\max_\vartheta\mu(\vartheta)
\le
nM^{o(1)}\beta.
\]

Therefore
\[
\boxed{
\sum_\vartheta\mu(\vartheta)^2
\le
nM^{o(1)}\beta P.
}
\tag{5}
\]

For comparable weights on \(R\) leaves,
\[
P\asymp R\beta,
\]
so
\[
\boxed{
\sum_\vartheta\mu(\vartheta)^2
\le
M^{o(1)}
\frac nR
P^2.
}
\tag{6}
\]

At \(R=n^{2-o(1)}\), the genuine character average on one rooted fan gains
\[
n^{-1+o(1)}
\]
over the coherent scale.

This is an existing physical Mellin coordinate, not a new character.

As expected, the gain is only one power \(n^{-1}\); it does not by itself
remove the global beta-zero obstruction.

---

## 5. Physical root degree in the target fan

At one fixed nonzero exact level \(t\), fix one physical root \(x\) in one
record role.

Choose one additional root freely.  The remaining two roots lie in one
prescribed nonzero binary cubic sum/difference fibre and have only
\(M^{o(1)}\) completions.

Hence in the full fixed-\(t\) target family,
\[
\boxed{
\deg_{\rm root}(x)\le nM^{o(1)}.
}
\tag{7}
\]

The same bound holds in the rooted fan \(\mathcal F(q_*)\).

---

## 6. Outer-overlap leaf pairs are sparse

Count ordered leaf pairs
\[
(r,s)\in\mathcal F^2
\]
sharing at least one physical root.

Using (7),
\[
\begin{aligned}
\#\{(r,s):V(r)\cap V(s)\ne\varnothing\}
&\le
\sum_x d_{\mathcal F}(x)^2\\
&\le
\left(\max_xd_{\mathcal F}(x)\right)
\sum_xd_{\mathcal F}(x)\\
&\le
\boxed{
4nM^{o(1)}R.
}
\end{aligned}
\tag{8}
\]

The total ordered leaf-pair count is \(R^2\).

Thus the bad fraction is
\[
\boxed{
O\!\left(\frac{nM^{o(1)}}R\right).
}
\tag{9}
\]

If
\[
R\ge n^{1+\eta},
\]
this is \(n^{-\eta+o(1)}\).

At near-quadratic size it is \(n^{-1+o(1)}\).

---

## 7. Role-switch to real multi-level B04 paths

Every target leaf \(r\in\mathcal F(q_*)\) is endpoint-disjoint from the
common base state \(q_*\), by the live covariance restriction.

For a pair counted outside (8),
\[
r\cap q_*=\varnothing,
\qquad
s\cap q_*=\varnothing,
\qquad
r\cap s=\varnothing.
\]

This is exactly the outer-disjoint Cartesian wedge domain of
\`c02-cartesian-good-wedge-role-switch.md\`.

Hence the deterministic cross-record re-pairing maps
\[
r-q_*-s
\]
to a native B04 length-two path with

- one shared graph root;
- all other physical roots distinct;
- both exact crossed levels nonzero;
- both B04 defects nonzero;
- full original row / exact-level / phase provenance retained externally;
- no change of the original wedge weight.

Therefore
\[
\boxed{
\#\{\text{genuine root-private B04 paths}\}
\ge
R^2-O(nM^{o(1)}R).
}
\tag{10}
\]

---

## 8. Simultaneous exact-shift richness

On the clean exact-score branch, fixed
\[
(q_*,\Delta T)
\]
has only \(M^{o(1)}\) target states.

Hence
\[
\boxed{
|\operatorname{supp}_{\mathcal F}\Delta T|
\ge
R/M^{o(1)}.
}
\tag{11}
\]

Combine (3), (10), and (11):

for \(R\gg n\), the same physical rooted carrier has

- almost \(R\) distinct exact integer shifts;
- at least \(R/n\) distinct physical B09 quotient phases;
- almost \(R^2\) root-private multi-level B04 two-edge paths.

No one of these coordinates is manufactured after taking absolute values.

---

## 9. What this removes from the zero-mode search

The beta-zero obstruction cannot be modeled as a one-dimensional coherent
fan with no physical geometry.

If it reaches the near-critical scale, it automatically supplies the first
multi-edge object needed by the existing architecture.

Therefore the next closing argument may use, on the same fan:

- the real exact-\(\Delta T\) coordinate;
- the actual one-character quotient phase;
- the genuine multilevel B04 path voltage / return;
- B03/C02 exact turn codes as conflict labels.

One should not return to another pointwise exact-shift fibre theorem.

---

## 10. Successor

Work on the outer-disjoint path family (10).

The sharp next target is a joint rooted path collision estimate for the
**already physical** pair
\[
\left(
\frac{\theta(q_*,s)}{\theta(q_*,r)},
\quad
\mathcal V(r,q_*,s)
\right),
\]
where \(\mathcal V\) is the genuine multilevel B04 path voltage after the
role-switch.

Prove that a prescribed relative phase and path voltage has subpower or
\(O(1)\) closing multiplicity on the root-private path family, or classify
the growing exceptional family.

This is a real two-edge relation and can remove the zero mode without
inventing a new one-edge Fourier projector.

No global STATUS.md or HANDOFF.md edit is made.
