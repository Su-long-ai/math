# C01 checkpoint — the c14 unit coefficient is transverse to the universal four-jet ramification divisor

**Status: PROVED exact symbolic transversality. Scalar eighth remains OPEN.**

For one two-edge canonical all-unity/unit composite germ, write the Laurent
coefficients
[
(c_2,c_5,c_8,c_{11},c_{14}).
]

The previous C01 computation proved that the four-coordinate map
[
mathcal J_4:
(B_1,L_1,B_2,L_2)
longmapsto
(c_2,c_5,c_8,c_{11})
]
has Jacobian determinant
[
det Dmathcal J_4
=
4K^{10}
rac{(B_1+1)(B_2+1)}{B_1^{13}B_2^{13}}
R(B_1,L_1,B_2,L_2),
]
where the live factor (R) is irreducible of total degree (16).

This checkpoint computes the next exact unit coefficient (c_{14}) and the
alternative minor
[
Delta_{14}
=
det D(c_2,c_5,c_8,c_{14}).
]

After the harmless specialization
[
K=1,qquad D_c=3ac-b^2=0
]
one obtains the exact polynomial identity
[
oxed{
gcd_{mathbf Q[B_1,L_1,B_2,L_2]}
igl(R,operatorname{num}Delta_{14}igr)=1.
}
	ag{1}
]

Therefore the extra physical unit coefficient is **not tangent to the whole
universal ramification divisor**.

Equivalently, on a Zariski-open dense subset of
[
R=0
]
the five-output unit-germ map
[
(B_1,L_1,B_2,L_2)
mapsto
(c_2,c_5,c_8,c_{11},c_{14})
]
still has full source rank four.

Thus (R=0) is genuinely a defect of the first four chosen coordinates,
not a divisor on which the complete selected unit germ necessarily loses a
shape direction.

This is a selected-branch statement; it does not use the nonunit branch
spectrum.

---

## 1. Why the pure-cubic specialization is enough for transversality

The live polynomial (R) is universal: it is independent of (D_c).

If (R) divided every (4	imes4) minor obtained from the five unit
coefficients over
[
mathbf Q[D_c,B_1,L_1,B_2,L_2],
]
then it would still divide every specialization at (D_c=0).

Equation (1) disproves this.

So the complete family has no codimension-one rank-drop component supported
on the universal divisor (R=0).

There may still be a codimension-at-least-two subset where all five-output
maximal minors vanish.  This checkpoint makes no claim that this smaller
critical set is empty.

---

## 2. Exact recurrence used

For one edge the all-unity correspondence is
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D_c)Delta
=3K,
]
with
[
B=alpha-1,
]
[
A_1=(L+alpha)^2-L^2-1,
]
[
A_2=(L+alpha)^3-L^3-1.
]

Put
[
Delta=sum_{mge2}d_mW^{-m}.
]

Coefficient extraction gives
[
3B,d_{n+2}
+3BD_c,d_n
+3A_1sum_{i+j=n+1}d_id_j
+A_2sum_{i+j+k=n}d_id_jd_k
=
3K,1_{n=0}.
	ag{2}
]

The regression computes (d_2,dots,d_{14}), composes two exact formal
germs through order (W^{-14}), differentiates the five displayed
composite coefficients, and performs the polynomial gcd exactly over
(mathbf Q).

No floating-point or sampled-rank argument enters (1).

---

## 3. Proof-order consequence

The previous post-theta avoidance audit remains in force:

> one cannot take an already extracted one-arm-per-anchor theta and infer
> that most arms avoid a proper hypersurface.

What (1) improves is the **pre-extraction** algebraic target.

If the path extraction is rerun with the selected-unit critical locus
retained as a deterministic conflict condition, it is no longer necessary
to delete the entire divisor (R=0).  The true five-output rank-drop locus
is contained in
[
R=0,qquad Delta_{14}=0,
]
hence has codimension at least two in the four-dimensional shape space.

This gives more room for the existing B03/C06 sequential algebraic
avoidance machinery and confirms that no new codimension-one selected-unit
identity family was hidden on (R).

---

## 4. What remains

This checkpoint does **not** prove a global finite fibre for one prescribed
unit germ.

A positive-dimensional fibre, if it exists, must lie in the simultaneous
rank-drop locus of all five outputs, which is already strictly smaller than
the old (R)-divisor.

Two valid continuations are:

1. add the next genuine unit coefficient(s) and compute the common maximal
   minor ideal until the rank-drop locus is zero-dimensional on the live
   chart;
2. avoid the current codimension-at-least-two critical set before the
   shortest-theta extraction, rather than trying to delete it afterwards.

No global STATUS.md or HANDOFF.md edit is made.
