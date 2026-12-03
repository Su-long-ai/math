# C08 checkpoint — nondegenerate alternating three-edge paths are already six-dimensional by order 13

**Status: PROVED shorter exact-jet decoder on the branch (D_c
e0). Scalar eighth remains OPEN.**

The current native B03 return route uses the alternating exact-level patterns
[
(+t,-t,+t),qquad (-t,+t,-t),
]
and C08 checkpoint 34 certifies a six-coordinate Jacobian through order 17,
using
[
(c_2,c_5,c_8,c_{11},c_{14},c_{17}).
]

A direct exact calculation shows that, away from the special cubic parameter
[
D_c=3ac-b^2=0,
]
one does not need to go to order 17.

At the same physical shape witness
[
(B_1,L_1,B_2,L_2,B_3,L_3)=(1,1,2,1,3,1),
]
put
[
K=9a^2t
e0.
]
For the true alternating pattern ((K,-K,K)),
[
oxed{
det D(c_2,c_5,c_8,c_{10},c_{11},c_{13})
=
-rac{166503790775}{17006112},
D_c^2K^{17}.
}
	ag{1}
]
For the reversed pattern ((-K,K,-K)), the determinant is the negative of
(1).

Hence, whenever
[
D_c
e0,qquad t
e0,
]
the order-13 prefix already contains six algebraically independent path
coordinates.

This improves the native exact-germ compression on the nondegenerate cubic
branch:

> after adding the corresponding nonzero Jacobian polynomial to the existing
> B03/C06 bounded-degree avoidance menu, fixing the source graph root and the
> full prefix
> [
> J_{13}=(c_2,c_3,ldots,c_{13})
> ]
> leaves only (M^{o(1)}) physical native alternating three-edge paths.

Consequently the germ-rainbow theta prefix-tree extraction uses only the 12
coordinates (c_2,ldots,c_{13}). It produces a subtheta of
[
oxed{
n^{gamma/12-o(1)}
}
	ag{2}
]
arms with one common prefix and one fixed first-difference order
[
oxed{
2le mle13.
}
	ag{3}
]

The special branch (D_c=0) retains the already-proved order-17 decoder and
the previous (n^{gamma/16-o(1)}) extraction. No statement there is
weakened.

---

## 1. Exact alternating recursion

For one B04 unit edge the Laurent increment
[
Delta(W)=sum_{mge2}d_mW^{-m}
]
is determined recursively by
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D_c)Delta
=3K_i.
	ag{4}
]

For the native B03 three-edge path the physical levels are
[
(K_1,K_2,K_3)=(K,-K,K)
]
or the global reversal.

Compose the three exact Laurent germs through order 13 and differentiate
with respect to the six shape variables
[
(B_1,L_1,B_2,L_2,B_3,L_3)
]
at
[
(1,1,2,1,3,1).
]

For the coordinate list
[
(2,5,8,10,11,13)
]
the determinant simplifies to (1).

No numerical approximation is used.

---

## 2. Why the formula is certified by finitely many exact values

At fixed shape the Laurent recursion gives
[
deg_{D_c} c_m
le
leftlfloorrac{m-2}{2}ightfloor.
]
Therefore the determinant in (1), before simplification, has
[
D_c	ext{-degree}le
0+1+3+4+4+5=17.
	ag{5}
]

The exact regression evaluates the determinant for 18 distinct rational
values of (D_c) and verifies
[
det
=
-rac{166503790775}{17006112}D_c^2
]
at (K=1). Equation (5) certifies the polynomial identity.

Weighted homogeneity of the edge recursion gives determinant weight 55,
with
[
mathrm{wt}(D_c)=2,qquad
mathrm{wt}(K)=3.
]
Once the (D_c^2) factor is known, the only compatible (K)-power is
[
K^{17}.
]
The regression also checks (K=2,3) and both alternating sign patterns.

Thus (1) is an exact identity.

---

## 3. Generic prefix-rank table

The same exact Jacobian computation shows that for (D_c
e0) the rank of
the full coefficient prefix grows at
[
oxed{
m=2,5,8,10,11,13.
}
	ag{6}
]

In particular, the recently disproved “pure (3k+2) grading” fails in a
stronger infinitesimal sense: (c_{10}) and (c_{13}) introduce genuinely
new local directions on the nondegenerate branch.

So one must **not** replace the current return analysis by the claim that
first-difference orders are only
[
2,5,8,11,14,17.
]

What (1) legitimately proves is the shorter finite prefix bound (mle13),
not a congruence restriction on (m).

---

## 4. Prefix-tree improvement

On a common-boundary germ-rainbow theta with
[
L=n^{gamma-o(1)}
]
native alternating three-edge arms, the order-13 local decoder implies that
there are still
[
L,M^{-o(1)}
=
n^{gamma-o(1)}
]
distinct (J_{13})-values after thinning.

The prefix tree now has the 12 levels
[
c_2,c_3,ldots,c_{13}.
]

Therefore some node has at least
[
L^{1/12}
=
n^{gamma/12-o(1)}
]
children.

Choosing one arm under every child gives a subtheta on which:

- all coefficients below one fixed (mle13) agree;
- the (c_m)-values are pairwise distinct;
- relative returns have first nonzero order (m);
- their first nonzero coefficients are pairwise distinct;
- all physical root-privacy properties are inherited.

This proves (2)--(3).

---

## 5. Relation to the existing (D_c=0) theorem

At
[
D_c=0,
]
the determinant (1) vanishes, and the prefix-rank growth reverts to the
clean three-step pattern at the fixed witness:
[
2,5,8,11,14,17.
]

This is exactly the branch for which checkpoint 34's original determinant
remains nonzero:
[
det D(c_2,c_5,c_8,c_{11},c_{14},c_{17})

e0.
]

Thus the correct branch split is:

### (D_c
e0)
Use the shorter order-13 decoder and the (n^{gamma/12-o(1)}) fixed-order
return fan.

### (D_c=0)
Keep the existing order-17 decoder and
(n^{gamma/16-o(1)}) return fan.

No unsupported uniform coordinate conjugacy is being asserted.

---

## 6. Impact

This does not by itself close the (m>2) high-return branch, because for
(m>2) the existing physical voltage remains constant across the selected
arms.

It does, however, improve the exact physical inverse in two ways:

1. on every nondegenerate cubic, the unresolved higher-return order is
   bounded by 13 rather than 17;
2. the polynomial theta exponent improves from (gamma/16) to
   (gamma/12).

Any future bounded-degree conflict-colour, return-fibre, or physical
spectral identification only has to handle
[
m=3,ldots,13
]
on (D_c
e0).

No global `STATUS.md` or `HANDOFF.md` edit is made.
