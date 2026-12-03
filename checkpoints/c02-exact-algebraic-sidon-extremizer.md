# C02 checkpoint — exact algebraic Sidon extremizer in the physical joint-label group

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED sharp deterministic no-go. This is an abstract label-space extremizer, not a physical cubic counterexample. Scalar eighth remains OPEN.

The latest C02 checkpoint isolates the critical rooted joint label
[
G=mathbf F_p	imesmathbf F_p^	imes,
qquad
(z,q)(z',q')=(z+z',qq'),
]
with
[
|G|=p(p-1).
]
The critical physical book has (Kasymp pasymp |G|^{1/2}), exactly the Sidon threshold.

That checkpoint used random square-root-size subsets to show that the lower energy scale (E_G(A)asymp K^2) is attainable.

There is in fact a much sharper deterministic algebraic example **inside the exact same group**:

[
oxed{
A_{m diag}
=
{(x,x):xinmathbf F_p^	imes}.
}
	ag{1}
]

This is a degree-one algebraic graph of size
[
K=p-1,
]
and every nonidentity relative label occurs **at most once**.

Consequently
[
oxed{
E_G(A_{m diag})
=
2K^2-K.
}
	ag{2}
]

Thus the physical joint-label group admits an exact algebraic Sidon set at the critical size. In particular none of the following, by itself, can prove the desired physical anti-Sidon theorem:

- bounded algebraic degree;
- one-parameter/rational parametrization;
- birationality/injectivity of the leaf-to-label map;
- irreducibility or nontrivial monodromy;
- absence of large fibres;
- a generic algebraic-curve hypothesis.

Any successful anti-Sidon statement must use a **specific identity coupling the actual cubic labels** ((zeta,
u)) to the retained exact-level / (J)-rich / full-series data.

---

## 1. Relative labels on the diagonal graph

Take
[
a_x=(x,x)in G,
qquad xinmathbf F_p^	imes.
]

For (x,yinmathbf F_p^	imes),
[
oxed{
a_xa_y^{-1}
=
(x-y,x/y).
}
	ag{3}
]

Suppose
[
a_xa_y^{-1}=a_ua_v^{-1}.
]
Then
[
x-y=u-v=:d,
	ag{4}
]
and
[
x/y=u/v=:r.
	ag{5}
]

### Off the identity

If (x
e y), then
[
r
e1.
]
From
[
x=ry,
qquad
x-y=(r-1)y=d,
]
we recover
[
oxed{
y=rac d{r-1},
qquad
x=rac{rd}{r-1}.
}
	ag{6}
]

Thus the ordered pair ((x,y)) is uniquely determined by its nonidentity relative label ((d,r)).

Therefore
[
oxed{
r_{A_{m diag}}(h)le1
quad
(h
e e_G).
}
	ag{7}
]

### At the identity

The identity relative label is
[
e_G=(0,1).
]
It occurs exactly on the diagonal (x=y), so
[
oxed{
r_{A_{m diag}}(e_G)=K.
}
	ag{8}
]

---

## 2. Exact energy

By definition
[
E_G(A)
=
sum_{hin G}r_A(h)^2.
]

There are (K) diagonal ordered pairs and (K(K-1)) off-diagonal ordered pairs.

By (7), every off-diagonal ordered pair produces a distinct nonidentity label. Hence
[
egin{aligned}
E_G(A_{m diag})
&=
K^2
+
K(K-1)\
&=
oxed{
2K^2-K.
}
end{aligned}
	ag{9}
]

Since
[
K=p-1
asymp
sqrt{p(p-1)}
=
|G|^{1/2},
]
(9) is exactly the universal Sidon square-root scale.

No probability or asymptotic existence argument is needed.

---

## 3. A larger algebraic family has the same phenomenon

The same calculation works for every affine multiplicative graph
[
A_{alpha,eta}
=
{(x,alpha x+eta):
xinmathbf F_p, 
alpha x+eta
e0},
qquad
alpha
e0.
	ag{10}
]

For two parameters (x,y),
[
d=x-y,
qquad
r=rac{alpha x+eta}{alpha y+eta}.
]

If (d
e0), then (r
e1), and
[
(r-1)(alpha y+eta)=alpha d
]
determines (y) uniquely:
[
oxed{
y=
rac{alpha d-eta(r-1)}
{alpha(r-1)}.
}
	ag{11}
]

Thus every nonidentity relative label again has multiplicity at most one.

So exact Sidon behaviour is not an isolated coordinate accident; it is stable across a natural degree-one family in the same additive-times-multiplicative geometry.

---

## 4. Consequence for the physical anti-Sidon successor

The newest C02 target asks for a theorem of the form
[
E_G(A_{m phys})
ge
p^eta |A_{m phys}|^2
]
for a critical physical leaf set
[
|A_{m phys}|asymp p,
]
unless a power fraction lies in an already-paid carrier.

Equations (1)--(11) show exactly what such a theorem **cannot** use as its sole hypothesis.

A statement such as

> “the physical labels lie on a bounded-degree algebraic image/curve and the leaf map has bounded fibres”

is insufficient even qualitatively: the exact group (G) contains degree-one algebraic graphs with optimal Sidon energy.

Likewise, proving the physical map birational does not help by itself; birationality is perfectly compatible with (9).

The extra input must force a relation absent from (10), for example one that couples:

1. the exact nonzero scalar level (t);
2. the ordinary-defect / (J) coordinate;
3. the native centered product label (W_square);
4. the full-series/B03 return data;
5. the two-port joint labels ((zeta,
u)).

---

## 5. Updated falsifiable target

The anti-Sidon route should now be formulated in a stronger, physically typed form:

> For the actual critical leaf parametrization, prove that near-injectivity of
> [
> (i,j)mapsto
> (zeta_i-zeta_j,
u_i/
u_j)
> ]
> is incompatible with the simultaneous exact-level and (J)-rich/full-series constraints.

Equivalently, one needs to show that if the relative-label map has (O(1)) generic fibres—as it does in the abstract Sidon model—then a positive proportion of physical leaf pairs are forced into one of the already-paid algebraic carriers.

This is a **stability/equality-case problem**, not another degree/fibre theorem.

No global STATUS/HANDOFF edit is made.
