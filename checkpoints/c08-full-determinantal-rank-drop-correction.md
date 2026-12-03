# C08 checkpoint — the chosen aggregate-center Jacobian minor is not the full rank-drop locus

**Status: PROVED verifier correction. Scalar eighth remains OPEN.**

C01's aggregate-center theorem uses the three-coordinate minor
[
Xi_{012}
=
det
rac{partial(Z_1,Q_1,Z_2)}
{partial(X,j_1,j_2)}
]
to prove generic rank three.  It is correct that
[
Xi_{012}
e0
]
is a sufficient full-rank condition.

However the complement
[
Xi_{012}=0
]
is **not** the actual critical locus of the four-coordinate map
[
Psi=(Z_1,Q_1,Z_2,Q_2).
]
The true rank-drop locus is the common zero set of all four (3	imes3)
minors of (DPsi).

This checkpoint gives an exact live finite-field witness, on the retained
prime class (pequiv11pmod{12}), where (Xi_{012}=0) but the full map
still has rank three.  Thus treating the whole hypersurface
(Xi_{012}=0) as the dangerous exceptional mass is an overcount.

---

## 1. Full determinantal ideal

Number the four output coordinates as
[
F_0=Z_1,qquad F_1=Q_1,qquad F_2=Z_2,qquad F_3=Q_2.
]

For
[
I={i,j,k}subset{0,1,2,3},
]
put
[
Delta_I
=
det
rac{partial(F_i,F_j,F_k)}
{partial(X,j_1,j_2)}.
]

Then
[
oxed{
operatorname{rank}DPsi<3
iff
Delta_{012}
=
Delta_{013}
=
Delta_{023}
=
Delta_{123}
=0.
}
	ag{1}
]

C01 currently uses only
[
Delta_{012}.
]
Therefore its exceptional hypersurface is only an envelope of the true
critical set.

---

## 2. Exact live witness over (mathbf F_{23})

Work with
[
p=23,qquad kappa=1.
]
This prime lies in the retained class
[
23equiv11pmod{12}.
]

Choose the two fixed outer states as the four target chords
[
d_1=(2,1),qquad d_2=(5,3),
]
[
e_1=(9,7),qquad e_2=(13,11).
]
Their eight physical target roots
[
{1,2,3,5,7,9,11,13}
]
are pairwise distinct.

Take the moving center source triple
[
oxed{
(X,j_1,j_2)=(0,6,5).
}
	ag{2}
]
Its three source roots are
[
X=0,qquad X-j_1=17,qquad X-j_2=18,
]
which are distinct and disjoint from all eight target roots above.

All denominators in the genuine voltage/quotient-phase formulas are nonzero,
and the four output labels are
[
oxed{
(Z_1,Q_1,Z_2,Q_2)=(14,10,5,18),
}
	ag{3}
]
so the witness lies on the nonzero live label chart.

Direct automatic differentiation in (mathbf F_{23}) gives
[
oxed{
(Delta_{012},Delta_{013},Delta_{023},Delta_{123})
=
(0,14,4,13).
}
	ag{4}
]

Hence
[
Delta_{012}=0
]
while
[
operatorname{rank}DPsi=3.
]

Therefore
[
oxed{
V(Delta_{012})
supsetneq
V(Delta_{012},Delta_{013},Delta_{023},Delta_{123})
}
	ag{5}
]
already on a fully live root-disjoint chart.

---

## 3. Exhaustive finite-field check on the same chart

The accompanying standard-library regression scans every
[
(X,j_1,j_2)inmathbf F_{23}^3
]
subject to:

- (j_1,j_2
e0);
- (j_1
e j_2);
- the three source roots are distinct;
- the source roots are disjoint from all eight fixed target roots;
- every rational denominator in the four physical labels is nonzero;
- all four labels (Z_1,Q_1,Z_2,Q_2) are nonzero.

On this live subset it finds:

[
oxed{
1162	ext{ live source triples},
}
]
[
oxed{
50	ext{ points with }Delta_{012}=0,
}
]
but only
[
oxed{
3	ext{ points with all four }3	imes3	ext{ minors zero}.
}
	ag{6}
]

The finite count is not used as a proof of a uniform asymptotic bound.  Its
role is exact regression evidence that the determinantal refinement is large
even on the intended live chart.

---

## 4. Consequence for the current P0-A frontier

The generic shared-center (S_4) theorem remains valid: any one nonzero
minor proves rank three.

But the exceptional branch must now be stated as
[
oxed{
mathcal C_{m true}
=
V(
Delta_{012},
Delta_{013},
Delta_{023},
Delta_{123}
),
}
	ag{7}
]
not merely
[
V(Delta_{012}).
]

This matters quantitatively.  A single minor gives one hypersurface in the
three center variables.  The full determinantal ideal can have strictly
higher codimension, as the exact witness and scan demonstrate.

Thus the next verifier target is sharper:

> compute/factor or eliminate the **common determinantal ideal** on the
> fixed-(t), endpoint-disjoint live chart; only its positive-dimensional
> components require weighted arithmetic treatment.

One should not spend a full hypersurface-incidence budget on
(Delta_{012}=0) alone.

---

## 5. What remains

This checkpoint does not yet prove that the full critical set is uniformly
zero-dimensional for every physical outer-state pair.  Exceptional
outer-state configurations may make several minors share a component.

The next admissible outcomes are:

1. prove that two suitably chosen minors have no common live component
   outside the already-paid pole/alignment/shared-root lanes;
2. classify the outer-state condition under which they do share a component;
3. prove a weighted incidence bound directly for the full determinantal
   ideal.

The important correction is now durable:

[
oxed{
	ext{single chosen Jacobian minor zero}

otRightarrow
	ext{aggregate-center rank drop}.
}
]

No global `STATUS.md` or `HANDOFF.md` edit is made.
