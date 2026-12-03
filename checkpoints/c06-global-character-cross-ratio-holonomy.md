# C06 checkpoint — the character is global across ((z,eta)); the live object is a two-coordinate cross-ratio holonomy

**Issue:** #27  
**Branch:** `research/c06-counterexample-stress`  
**Status:** PROVED operator-order audit + sharp extremal controls. Scalar eighth remains open.

This follows the first C06 color-replication stress checkpoint.

The previous question was whether the multiplicative character used by the
C01/C04 fourth-trace argument is recreated separately after fixing each edge
color ((z,eta)), or whether one common character coordinate exists before
that refinement.

The repository ledger answers this decisively:

- C01 checkpoint `05e61eca` proves that A03 multiplicative inversion is
  applied to the physical centered residue (W_\square) before any
  character is selected;
- C03 checkpoint `604cbd3f` proves that the full character family is a
  legitimate (L^2/L^4) coordinate throughout the analytic estimate;
- integrator checkpoint `e8b820e3` gives (W_\square) directly from the
  endpoint natural coordinates.

Therefore **the character is global across the later ((z,eta)) edge
partition**.  The remaining issue is not a character-copy norm.  It is the
global holonomy-one geometry of the endpoint kernel (W_\square(q,r)).

---

## 1. Global character comes before the edge-color split

On one fixed genuine first-prime (p) and fixed exact scalar-level cell, A03
uses
[
1_{{W_\square=w}}
=
rac1{p-1}sum_chi
chi(W_\square)overline{chi(w)}.
	ag{1}
]
This is an exact decomposition of the physical selector.

The later natural-coordinate quantities
[
z=Tau(r)-Tau(q),
qquad
eta=Theta-	au
]
are deterministic labels of an already existing physical edge (q	o r).
Refining the edge support by ((z,eta)) therefore does not introduce a new
character variable.

Consequently the correct global matrix has the form
[
oxed{
mathsf G_chi(q,r)
=
A(q,r),chi(W_\square(q,r)),
}
	ag{2}
]
with the true row-normalized amplitude (A(q,r)), and the fixed-color
matrices are merely support restrictions of (2).

This rules out one possible integration error:

[
oxed{
chi	ext{ must not be copied independently for every }(z,eta).
}
	ag{3}
]

It also means that the first C06 shift-replication countermodel only attacks
a proof that **forgets** the common character before summing colors.

---

## 2. Exact endpoint formula for the global phase

For a record (q), define
[
X(q)=k(q)+Tau(q),
qquad
Y(q)=k(q)-Tau(q).
	ag{4}
]

Integrator checkpoint `e8b820e3` proves, for an edge (q	o r),
[
W_\square(q,r)
=
rac94left(
(k(r)-k(q))^2-(Tau(r)-Tau(q))^2
ight).
]
Hence
[
oxed{
W_\square(q,r)
=
rac94,
igl(X(r)-X(q)igr)
igl(Y(r)-Y(q)igr).
}
	ag{5}
]

Equivalently, in A01 pair-potential coordinates this is
[
W_\square=-(Delta A)(Delta B).
]

Thus the entire cross-color character problem is a multiplicative
difference kernel on two vertex-attached coordinates.

---

## 3. Global fourth-trace holonomy

Take two source records (a,b) and two target records (c,d), all on the
same exact scalar-level cell, and assume the four participating
(W_\square)'s are nonzero.

Character orthogonality in the fourth trace keeps exactly
[
oxed{
mathcal H(a,b;c,d)
:=
rac{
W(a,c)W(b,d)
}{
W(b,c)W(a,d)
}
=1.
}
	ag{6}
]

Using (5),
[
mathcal H
=
R_X(a,b;c,d),
R_Y(a,b;c,d),
	ag{7}
]
where
[
R_X
=
rac{
(X_c-X_a)(X_d-X_b)
}{
(X_c-X_b)(X_d-X_a)
},
	ag{8}
]
and analogously for (R_Y).

Therefore the exact global survivor equation is
[
oxed{
R_X,R_Y=1.
}
	ag{9}
]

This is the correct cross-((z,eta)) object.

---

## 4. C04's fixed-(eta) theorem is the one-coordinate specialization

On one fixed nonzero affine-center difference,
[
W_square=6eta,(Sigma_r-Sigma_q).
]
The fixed factor (6eta) cancels around a rectangle, so (6) becomes the
single-coordinate cross-ratio equation
[
R_Sigma=1.
]
C04 checkpoint 20 then proves
[
R_Sigma=1
iff
Sigma_a=Sigma_b
quad	ext{or}quad
Sigma_c=Sigma_d,
]
and the natural-triple (K_{2,13}) theorem pays those exceptions.

When (eta) varies, that reduction is no longer available: the exact
condition is (9), not (R_Sigma=1).

So the fixed-(eta) codegree theorem cannot be summed by simply saying
that every global holonomy-one rectangle belongs to one of its old endpoint
buckets.

---

## 5. The translation family is a sharp positive control, not a counterexample

In the modular translation family from the previous C06 checkpoint,
[
X(s)=alpha s,qquad
Y(s)=eta s
]
with nonzero constants (alpha,eta).  Then
[
R_X=R_Y=R_s,
]
so
[
oxed{
mathcal H=1
iff
R_s^2=1.
}
	ag{10}
]

Besides the old diagonal branch (R_s=1), there is a genuine harmonic branch
[
R_s=-1.
]
For a full prime-field line this contributes (asymp p^3) rectangles, the
same order as the diagonal branch.

With (p) saturated atoms of weight (p^{-1}), the resulting averaged
fourth trace is therefore still
[
O(p^{-1}),
]
which is exactly the target atom scale.

Thus the canonical many-color translation geometry **saturates but does not
break** the desired global character estimate.

This is useful: any counterexample must be more two-dimensional than a
single affine potential line.

---

## 6. Global character plus atom cap is not a formal theorem over arbitrary fields

There is nevertheless a sharp algebraic obstruction to proving the target
from (9) and the atom cap alone.

Let the ambient field have a proper subfield
[
Kcongmathbf F_q
]
and take the vertex set
[
V=K	imes K
]
with
[
X(u,v)=u,qquad Y(u,v)=v.
]
Then
[
N=|V|=q^2.
]

For every nondegenerate cross-ratio
[
rin Ksetminus{0,1},
]
there are (asymp q^3) ordered (X)-quadruples with cross ratio (r), and
independently (asymp q^3) ordered (Y)-quadruples with cross ratio
(r^{-1}).

Summing over (r),
[
oxed{
#{mathcal H=1	ext{ rectangles}}
asymp q^7
=
N^{7/2}.
}
	ag{11}
]

Give every vertex weight
[
b=N^{-1}.
]
Then the character-averaged fourth trace contributed by (11) is
[
asymp
N^{7/2}N^{-4}
=
oxed{N^{-1/2}},
	ag{12}
]
whereas an atom-scale theorem would ask for (O(N^{-1})).

Hence:

[
oxed{
	ext{the global character and the endpoint formula alone do not force the
target fourth trace.}
}
	ag{13}
]

The project works over the prime field (mathbf F_p), so this is **not** a
physical counterexample.  Its role is to identify exactly what a successful
proof must use in addition:

- prime-field/no-subfield expansion;
- the Cartesian cubic origin of the records;
- the exact fixed-level pair-score coupling;
- or an equivalent incidence theorem.

Any proof that is insensitive to these inputs is false in the subfield model.

---

## 7. Why the physical fixed-level class has extra rigidity

Write one record as
[
q=(U,V)
]
with positive and negative same-sign pairs.  Let
[
T(U)=P(u_1)+P(u_2),qquad
T(V)=P(v_1)+P(v_2).
]
On one exact scalar level,
[
oxed{T(U)-T(V)=D.}
	ag{14}
]

Also
[
X,Y
]
are fixed scalar multiples of the two pair square-sum potentials.

Therefore the subfield-grid model would require something morally like two
independent large pair-potential sets while (14) keeps their cubic pair
scores locked together.  The repository's binary cubic two-sum theorem and
the ((T,Phi)) pair-code fibre bounds are precisely the structures absent
from the abstract grid.

This does not yet prove the global holonomy bound, but it sharply identifies
the physical input that must enter.

---

## 8. Weighted completion formulation

Let
[
b_qleeta,qquad
sum_q b_q=mule1.
]
After the full character average, the global fourth trace is bounded by
[
oxed{
sum_{mathcal H(a,b;c,d)=1}
b_a b_b b_c b_d.
}
	ag{15}
]

If one could prove a rooted completion theorem saying that, after three
physical records (a,b,c) are fixed, the total weight of physical
completions (d) satisfying (9) is
[
ll M^{o(1)}eta,
]
then (15) would immediately give
[
ll M^{o(1)}etamu^3
]
and hence the desired (n^{-2+o(1)}) scale.

The subfield model proves that such a statement cannot follow from (9)
alone.  It must use the fixed-level cubic pair provenance.

---

## 9. C06 verdict and successor

**PROVED / SAFE**

- the multiplicative character is one global coordinate across
  ((z,eta));
- the exact global endpoint kernel is (5);
- the exact global fourth-trace survivor equation is (R_XR_Y=1);
- the old translation extremizer is paid at the target scale when the common
  character is retained.

**RULED OUT**

- scalarizing the ((z,eta)) colors before using the common character;
- extending fixed-(eta) (K_{2,13}) by formal direct sum;
- proving the global target from the two-coordinate cross-ratio equation and
  atom cap alone, without prime-field/physical provenance.

**NEXT**

Stress the rooted completion problem in the **actual fixed-(D) cubic pair
state**.  Expand (X,Y) through the positive/negative pair variables and
test whether a fixed triple plus (mathcal H=1) has subpower completions.
If false, construct the largest exact-integer family and measure its
completion exponent.  If true, feed the lemma directly to C01/C04.

No global `STATUS.md` or `HANDOFF.md` edit is made.
