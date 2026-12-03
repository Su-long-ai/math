# C01 checkpoint — the two-edge Jacobian exceptional surface is universal and irreducible

**Status: PROVED exact symbolic factorization. Scalar eighth remains OPEN.**

Continue from C01 checkpoint
`b7f6e46f38fbdf922c551ce9621eae77ceb8463d`, where the two-edge
all-unity composite four-jet
\[
\mathcal J_2(B_1,L_1,B_2,L_2)
=
(c_2,c_5,c_8,c_{11})
\]
has nonzero Jacobian.

Write
\[
B_i=\alpha_i-1,
\qquad
K=9a^2t_*\ne0,
\qquad
D_c=3ac-b^2.
\]

An exact symbolic elimination through coefficient \(W^{-11}\) gives the
stronger factorization
\[
\boxed{
\det D\mathcal J_2
=
4K^{10}
\frac{(B_1+1)(B_2+1)}
{B_1^{13}B_2^{13}}
\,R(B_1,L_1,B_2,L_2),
}
\tag{1}
\]
where

- \(R\in\mathbf Z[B_1,L_1,B_2,L_2]\);
- \(R\) has total degree \(16\);
- \(\deg_{B_1}R=\deg_{B_2}R=8\);
- \(\deg_{L_1}R=\deg_{L_2}R=4\);
- \(R\) is irreducible over \(\mathbf Q\);
- most importantly, **\(R\) is completely independent of \(D_c\)**.

Thus the Jacobian exceptional locus is universal for every fixed rational
cubic and every nonzero exact level.

On the live edge chart,
\[
B_i\ne0
\]
and
\[
B_i+1=\alpha_i=j_i/r_i.
\]
The factor \(B_i+1=0\) means
\[
j_i=0,
\]
a zero companion-gap edge, already outside the clean physical sector.

Therefore on the live chart
\[
\boxed{
\Delta_2=0
\iff
R(B_1,L_1,B_2,L_2)=0.
}
\tag{2}
\]

There are no further rational factors corresponding to an old split-slope,
equal-shape, pure-cube, or cubic-parameter resonance.

---

## 1. Recursive coefficient calculation

For one edge the exact all-unity correspondence is
\[
A_2\Delta^3
+3A_1W\Delta^2
+3B(W^2+D_c)\Delta
=3K,
\]
with
\[
B=\alpha-1,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

Put
\[
\Delta=\sum_{m\ge2}d_mW^{-m}.
\]

For \(n\ge0\), coefficient extraction gives the exact recurrence
\[
\boxed{
3B,d_{n+2}
+
3BD_c,d_n
+
3A_1\!\sum_{i+j=n+1}d_id_j
+
A_2\!\sum_{i+j+k=n}d_id_jd_k
=
3K\,1_{n=0}.
}
\tag{3}
\]

This determines \(d_2,\ldots,d_{11}\) without any series ambiguity.

Compose two such germs
\[
F_2\circ F_1
=
W+\sum_{m\ge2}c_mW^{-m}
\]
and retain
\[
(c_2,c_5,c_8,c_{11}).
\]

Differentiating these four rational functions with respect to
\[
(B_1,L_1,B_2,L_2)
\]
and simplifying gives (1).

---

## 2. Complete cancellation of the cubic invariant

Before factorization, the one-edge coefficients through order eleven contain
many powers of
\[
D_c^3.
\]

Nevertheless the exact determinant numerator has
\[
\boxed{
\deg_{D_c}\operatorname{num}(\det D\mathcal J_2)=0.
}
\tag{4}
\]

Likewise the exact level scale appears only as
\[
K^{10}.
\]

Hence the normalized exceptional polynomial \(R\) is the same for

- pure cubes \(D_c=0\);
- depressed cubics;
- nondepressed cubics;
- every nonzero fixed hard level \(t_*\).

This strengthens the earlier one-point check, where the \(D_c\)-terms
happened to cancel at
\[
(B_1,L_1,B_2,L_2)=(1,1,2,1).
\]

The cancellation is global.

---

## 3. Exact check at the previous witness

At
\[
(B_1,L_1,B_2,L_2)=(1,1,2,1),
\]
formula (1) gives
\[
\boxed{
\det D\mathcal J_2
=
\frac{28125}{128}K^{10},
}
\]
exactly matching the previous checkpoint.

Thus the new factorization is a strict refinement, not a different
normalization.

---

## 4. Irreducibility of the live exceptional factor

Exact factorization over
\[
\mathbf Q[B_1,L_1,B_2,L_2]
\]
returns only
\[
R
\]
itself.

Therefore the live exceptional surface
\[
R=0
\]
does not split over \(\mathbf Q\) into a finite union of simpler
lower-degree lanes.

In particular it is not algebraically explained by any of the obvious
relations

- \(B_1=B_2\);
- \(L_1=L_2\);
- one fixed first voltage;
- one fixed second voltage;
- pure-cube specialization;
- a zero or split companion gap.

Any large physical concentration on \(R=0\) is a genuine path-level
phenomenon.

---

## 5. Proof-order impact

The important gain is not merely computational.

Because \(R\) is universal, the forbidden condition
\[
R(B_1,L_1,B_2,L_2)=0
\]
is known **before** any hard-level theta or return value is selected.

Thus it is eligible for the existing B03/C06 bounded-degree
hypersurface-avoidance machinery after pulling it back through the finite
short-path decoder.

There is no adaptive menu of observed voltages or return germs here.

The remaining proof-order task is now sharply stated:

> pull the universal irreducible polynomial \(R\) through the C02
> irreducible 18-sheet length-two decoder, take its field norm to the
> fixed-boundary code \((X_1,D,Q)\), and prove that the resulting bounded-degree
> polynomial can be avoided on the actual shortest-theta extraction.

Because \(R\ne0\) in the generic decoder field, that norm is nonzero.
The only remaining issue is the combinatorial avoidance step on the
fixed common-boundary path family, not local algebra and not cubic
specialization.

No global STATUS.md or HANDOFF.md edit is made.
